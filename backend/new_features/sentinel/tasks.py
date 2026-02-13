import re
import hashlib
from urllib.parse import urlparse, urljoin
from celery import shared_task
from playwright.sync_api import sync_playwright, TimeoutError as PlaywrightTimeoutError, Page
from .models import MonitoredPage, ExternalScriptLog, WebsiteWordCountLog,BrokenLinkLog,MissingAltTextLog,MissingImageLog,FactCheck

from sites.models import Website,PerformanceLog
from dashboard.models import GuardianLogEntry
from typing import Set, List, Dict
from .gemini import gemini_fact_check  # Assuming you have a function to call Gemini API for fact-checking

# --- Configuration ---
WORD_COUNT_CHANGE_THRESHOLD = 25.0
MAX_PAGES_TO_CRAWL = 25  # Limit to prevent excessively long scans


def get_words(text: str) -> List[str]:
    """Clean and split text into lowercase words."""
    text = re.sub(r'\s+', ' ', text)
    words = re.findall(r"\b[\w.#+-]+\b", text)
    return [word.lower() for word in words if word.strip()]


def normalize_script_url(url: str) -> str:
    """Removes query parameters from a URL."""
    try:
        parsed = urlparse(url)
        return parsed._replace(query="", params="", fragment="").geturl()
    except (ValueError, TypeError):
        return url


class WebsiteCrawler:
    def __init__(self, website: Website, monitored_page: MonitoredPage):
        self.website = website
        self.monitored_page = monitored_page
        self.domain = urlparse(website.url).netloc
        self.to_visit: Set[str] = {website.url}
        self.visited: Set[str] = set()
        self.seen_urls: Set[str] = {self._normalize_url(website.url)}  # Track all discovered URLs
        self.authenticated = False
        self.all_broken_links: List[Dict] = []
        self.all_missing_images: List[Dict] = []
        self.all_missing_alt_texts: List[Dict] = []
        self.all_placeholder_links: List[Dict] = []

    def _normalize_url(self, url: str) -> str:
        """Normalize URLs to avoid duplicates, e.g., remove trailing slash, fragments."""
        parsed = urlparse(urljoin(self.website.url, url))
        norm = parsed._replace(fragment="", query="", params="").geturl()
        if norm.endswith('/'):
            norm = norm.rstrip('/')
        return norm

    def extract_internal_links(self, page: Page):
        links = page.locator('a[href]').all()
        for link in links:
            href = link.get_attribute('href')
            if href:
                absolute_url = urljoin(page.url, href)
                normalized = self._normalize_url(absolute_url)
                if urlparse(normalized).netloc == self.domain:
                    # Only add if this URL hasn't been seen before
                    if normalized not in self.seen_urls:
                        self.seen_urls.add(normalized)
                        self.to_visit.add(normalized)

    def crawl(self):
        with sync_playwright() as p:
            browser = p.chromium.launch(headless=False,slow_mo=5000)
            context = browser.new_context(user_agent='GuardianBot/1.0')

            while self.to_visit and len(self.visited) < MAX_PAGES_TO_CRAWL:
                url = self.to_visit.pop()
                normalized_url = self._normalize_url(url)
                if normalized_url in self.visited:
                    continue

                self.visited.add(normalized_url)
                page = context.new_page()
                try:
                    print(f"-> Crawling: {url}")
                    response = page.goto(url, wait_until="domcontentloaded", timeout=20000)

                    if response and response.status >= 400:
                        self.log_message(f"Found broken page during crawl: {url} (Status: {response.status})", 'ALERT')
                        continue

                    if not self.authenticated and self.monitored_page.credentials and (self.monitored_page.credentials.get('username') or self.monitored_page.credentials.get('email')):
                        print("Attempting to authenticate...")
                        if self.try_form_login(page,context, self.monitored_page.credentials):
                            # After a successful login attempt, verify it worked
                            if "login" not in page.url and "signin" not in page.url:
                                print("Authentication successful.")
                                self.authenticated = True

                                # --- THIS IS THE NEW LOGIC ---
                                # If login redirected us, go back to the original page.
                                if page.url != url:
                                    print(f"Redirected after login. Navigating back to: {url}")
                                    page.goto(url, wait_until="domcontentloaded", timeout=30000)
                                # --- END NEW LOGIC ---

                            else:
                                print("Authentication may have failed, still on a login page.")
                        else:
                            print("Could not find or submit login form.")
                    self.extract_internal_links(page)
                    self.check_page_integrity(page, context)

                except Exception as e:
                    # self.log_message(f"Failed to crawl {url}: {e}", 'ALERT')
                    print(f"Error crawling {url}: {e}")
                finally:
                    page.close()

            browser.close()

    def extract_internal_links(self, page: Page):
        links = page.locator('a[href]').all()
        for link in links:
            href = link.get_attribute('href')
            if href:
                absolute_url = urljoin(page.url, href)
                normalized = urlparse(absolute_url)._replace(fragment="").geturl()
                if urlparse(normalized).netloc == self.domain and normalized not in self.visited:
                    self.to_visit.add(normalized)

    def check_page_integrity(self, page: Page, context):
        """Checks a page for broken links, placeholder links, and image issues."""
        links = page.locator('a').all()
        for link in links[:50]:
            href = link.get_attribute('href')
            link_text = (link.inner_text() or '')[:100]

            if not href:
                self.all_placeholder_links.append({'found_on': page.url, 'reason': 'Missing href attribute', 'text': link_text})
                continue

            href = href.strip()
            if href == "" or href.startswith('#'):
                self.all_placeholder_links.append({'found_on': page.url, 'reason': 'Placeholder href', 'text': link_text, 'href': href})
                continue

            if href.startswith('http'):
                try:
                    response = context.request.head(href, timeout=10000)  # FIX: use context.request
                    if response.status >= 400:
                        self.all_broken_links.append({'found_on': page.url, 'url': href, 'status': response.status, 'text': link_text})
                except Exception:
                    self.all_broken_links.append({'found_on': page.url, 'url': href, 'status': 0, 'text': link_text, 'error': 'Timeout'})

        images = page.locator('img').all()
        for img in images[:20]:
            src = img.get_attribute('src')
            alt = img.get_attribute('alt')
            if src:
                absolute_src = urljoin(page.url, src)
                is_broken = page.evaluate(
                    "(src) => new Promise(r => { const i = new Image(); i.onload=()=>r(false); i.onerror=()=>r(true); i.src=src; setTimeout(()=>r(true), 5000); })", absolute_src
                )
                if is_broken:
                    self.all_missing_images.append({'src': absolute_src, 'alt': alt or ''})
                if not alt or not alt.strip():
                    self.all_missing_alt_texts.append({'src': absolute_src, 'reason': 'Missing' if alt is None else 'Empty'})

    def try_form_login(self, page: Page,context, credentials: Dict) -> bool:
        # print("Reached ======================================================================")
        username = credentials.get('username') or credentials.get('email')
        password = credentials.get('password')
        # print(f"username : {username}, password: {password}")
        if not (username and password): return False

        username_selectors = ['input[name*="user" i]', 'input[name*="email" i]', 'input[type="email"]','input[name*="Email" i]']
        password_selectors = ['input[type="password"]', 'input[name*="Pass" i]']
        submit_selectors = ['button[type="submit"]', 'input[type="submit"]', 'button:has-text("log in")', 'button:has-text("Sign In")']
        # print("HIIII")
        for selector in username_selectors:
            # print(f"Checking username selector: {selector}")
            if page.locator(selector).count() > 0: page.fill(selector, username); break
        else: return False
        for selector in password_selectors:
            # print(f"Checking password selector: {selector}")
            if page.locator(selector).count() > 0: page.fill(selector, password); break
        else: return False
        for selector in submit_selectors:
            if page.locator(selector).count() > 0:
                context.clear_cookies()  # Clear cookies after login to avoid session issues                       
                page.click(selector)
                page.wait_for_url(self.website.url)
                # cookies = context.cookies()
                # print("Cookies:", cookies)

                # # Step 6: Save cookies for next run
                # context.storage_state(path="auth.json")                       
                print(self.website.url)
                return True
        return False


def create_alert(website, message, alert_type='GENERIC', related_object=None):
    GuardianLogEntry.objects.create(
        website=website,
        log_type='ALERT',
        message=message,
        alert_type=alert_type,
        related_object=related_object
    )


@shared_task(bind=True, autoretry_for=(Exception,), retry_backoff=True, max_retries=2)
def fact_check_page(self, website_id: int, page_path="/"):
    """Super simple fact checker that actually works."""
    
    site = Website.objects.get(id=website_id)
    url = f"{site.url.rstrip('/')}{page_path}"
    
    print(f"[DEBUG] Starting fact check for: {url}")
    
    # Simple page scraping
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()
        
        try:
            page.goto(url, timeout=30000)
            page.wait_for_timeout(3000)  # Wait 3 seconds for content
            text = page.inner_text("body")
            browser.close()
            
        except Exception as e:
            browser.close()
            print(f"[DEBUG] Scraping failed: {e}")
            return "scraping_failed"
    
    print(f"[DEBUG] Scraped {len(text)} characters")
    
    # Super simple sentence extraction - just look for numbers
    sentences = []
    lines = text.replace('\n', ' ').split('.')
    for line in lines:
        line = line.strip()
        # Look for lines with numbers that form proper sentences
        if (re.search(r'\d', line) and 
            20 < len(line) < 200 and 
            not line.startswith('AREA') and  # Skip table headers
            not re.match(r'^\d+%\s+\d+$', line.strip())):  # Skip pure data rows
            
            # Clean up the sentence
            clean_sentence = ' '.join(line.split())
            if len(clean_sentence.split()) > 5:  # At least 5 words
                sentences.append(clean_sentence + ".")
                if len(sentences) >= 3:
                    break
    
    print(f"[DEBUG] Found {len(sentences)} sentences with numbers:")
    for s in sentences:
        print(f"  - {s[:100]}...")
    
    if not sentences:
        return "no_sentences_found"
    
    # Check each sentence
    new_checks = 0
    for sentence in sentences:
        # Skip if already checked
        if FactCheck.objects.filter(website=site, claim=sentence).exists():
            continue
            
        try:
            print(f"[DEBUG] Sending to Gemini: {sentence[:50]}...")
            result = gemini_fact_check(sentence)
            
            FactCheck.objects.create(
                website=site,
                page_path=page_path,
                claim=sentence,
                verdict=result.get("verdict", "uncertain"),
                explanation=result.get("explanation", "No explanation"),
                gemini_id=result.get("gemini_id", "")
            )
            new_checks += 1
            
            # Create alert if false
            if result.get("verdict") == "false":
                GuardianLogEntry.objects.create(
                    website=site,
                    log_type="ALERT",
                    message=f"False claim detected: {sentence[:60]}..."
                )
                
        except Exception as e:
            print(f"[DEBUG] Gemini call failed: {e}")
            continue
    
    return f"{new_checks} claims checked"


@shared_task(bind=True)
def run_full_website_scan(self, website_id: int):
    print(f"--- Starting Full Scan for website ID: {website_id} ---")
    try:
        website = Website.objects.get(id=website_id)
        monitored_page, created = MonitoredPage.objects.get_or_create(website=website, page_url=website.url)
    except Website.DoesNotExist:
        print(f"Error: Website with ID {website_id} not found."); return

    crawler = WebsiteCrawler(website, monitored_page)
    crawler.crawl()

    previous_data = monitored_page.sentinel_data or {}
    previous_word_count = previous_data.get('word_count', 0)
    previous_external_scripts = set(previous_data.get('external_scripts', []))
    previous_inline_hashes = set(previous_data.get('inline_script_hashes', []))

    scan_successful = False
    try:
        with sync_playwright() as p:
            browser = p.chromium.launch(headless=True)
            page = browser.new_page()
            page.goto(website.url, wait_until="networkidle", timeout=60000)

            script_tags = page.locator('script').all()
            live_page_text = page.inner_text("body")

            live_external_scripts = set()
            live_inline_content = []
            for tag in script_tags:
                src = tag.get_attribute('src')
                if src: live_external_scripts.add(normalize_script_url(src))
                else: live_inline_content.append(tag.inner_text())

            browser.close()
            scan_successful = True
    except (PlaywrightTimeoutError, Exception) as e:
        print(f"Fatal Error during Sentinel scan: {e}")
        GuardianLogEntry.objects.create(website=website, log_type='ALERT', message=f"Scan failed for {website.url}.")
        return

    has_detected_changes = False
    added_scripts = live_external_scripts - previous_external_scripts
    removed_scripts = previous_external_scripts - live_external_scripts
    live_inline_hashes = {hashlib.sha256(script.encode()).hexdigest() for script in live_inline_content}
    live_word_count = len(get_words(live_page_text))
    print("==============================================================================")
    print(get_words(live_page_text))

    if (added_scripts or removed_scripts or (live_inline_hashes != previous_inline_hashes)) and not created:
        has_detected_changes = True
        if added_scripts:
            create_alert(website, f"New external script detected on {website.url}", alert_type='EXTERNAL_SCRIPT')
        if removed_scripts:
            create_alert(website, f"An external script was removed from {website.url}", alert_type='EXTERNAL_SCRIPT')

    if previous_word_count > 0:
        change_percentage = abs(live_word_count - previous_word_count) / previous_word_count * 100
        if change_percentage > WORD_COUNT_CHANGE_THRESHOLD and not created:
            has_detected_changes = True
            create_alert(website, f"Drastic word count change on {website.url}: {change_percentage:.1f}% (Prev: {previous_word_count}, Now: {live_word_count})", alert_type='WORD_COUNT')

    monitored_page.sentinel_data = {
        'word_count': live_word_count,
        'external_scripts': list(live_external_scripts),
        'inline_script_hashes': list(live_inline_hashes),
    }
    monitored_page.integrity_data = {
        'broken_links': crawler.all_broken_links,
        'missing_images': crawler.all_missing_images,
        'missing_alt_texts': crawler.all_missing_alt_texts,
        'placeholder_links': crawler.all_placeholder_links,  # <-- Persist properly
    }
    monitored_page.save()
    fact_check_page(website_id=website.id)
    if created:
        GuardianLogEntry.objects.create(website=website, log_type='INFO', message=f"Baseline established for {website.url}")
    elif not has_detected_changes and scan_successful:
        GuardianLogEntry.objects.create(website=website, log_type='INFO', message="Website is stable. No sentinel changes detected.")

    print(f"--- Scan Finished for: {website.url} ---")
