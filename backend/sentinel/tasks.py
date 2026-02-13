import requests
import pandas as pd
from urllib.parse import urljoin, urlparse
from .models import Website, MonitoredPage, ExternalScriptLog, WebsiteWordCountLog, FactCheck, BrokenLinkLog, MissingImageLog, MissingAltTextLog
from dashboard.models import GuardianLogEntry
from django.utils import timezone
import hashlib
import re
import threading
from asgiref.sync import sync_to_async
from playwright.async_api import async_playwright, TimeoutError as PlaywrightTimeoutError
from celery import shared_task
from .gemini import gemini_fact_check

# --- Configuration ---
WORD_COUNT_CHANGE_THRESHOLD = 25.0  # Percentage change to trigger a word count alert
MAX_PAGES_TO_CRAWL = 25  # Limit to prevent excessively long scans

# --- Helper Functions ---

def normalize_script_url(url: str) -> str:
    """
    Removes query parameters and fragments from a URL to handle dynamic scripts,
    preventing false positives from session IDs or tracking tokens.
    Example: 'https://example.com/script.js?session=123' -> 'https://example.com/script.js'
    """
    try:
        parsed = urlparse(url)
        # Rebuild the URL with only the scheme, netloc, and path
        return parsed._replace(query="", params="", fragment="").geturl()
    except (ValueError, TypeError):
        # Return the original URL if parsing fails for any reason
        return url

@sync_to_async
def get_website_and_related_data(website_id: int):
    """
    Helper function to fetch a Website and its related data asynchronously.
    """
    try:
        website = Website.objects.get(id=website_id)
        # Get all known external script URLs from the database
        all_known_urls = set(website.external_scripts.values_list('script_url', flat=True))
        last_word_log = WebsiteWordCountLog.objects.filter(website=website).order_by('-detected_at').first()
        
        print(f"Retrieved website: {website.name} ({website.url})")
        print(f"Known external scripts in DB: {len(all_known_urls)}")
        if all_known_urls:
            print(f"Known scripts: {list(all_known_urls)[:3]}...")  # Show first 3
        
        return website, all_known_urls, last_word_log
    except Website.DoesNotExist:
        print(f"Website with ID {website_id} not found")
        return None, set(), None

@sync_to_async
def get_or_create_monitored_page(website, page_url):
    """Get or create a monitored page for the website."""
    monitored_page, created = MonitoredPage.objects.get_or_create(
        website=website,
        page_url=page_url,
        defaults={
            'sentinel_data': {},
            'integrity_data': {},
            'vitals_data': {}
        }
    )
    return monitored_page, created

@sync_to_async
def create_alert(website, message, related_object=None):
    """Generic helper to create an ALERT log entry."""
    GuardianLogEntry.objects.create(
        website=website,
        log_type='ALERT',
        message=message,
        related_object=related_object
    )

@sync_to_async
def create_info_log(website, message):
    """Generic helper to create an INFO log entry."""
    GuardianLogEntry.objects.create(
        website=website,
        log_type='INFO',
        message=message
    )

@sync_to_async
def save_word_count_log(website, current_word_count, page_url, previous_word_count=0):
    """Saves the enhanced word count log with change tracking."""
    change_percentage = 0.0
    if previous_word_count > 0:
        change_percentage = abs(current_word_count - previous_word_count) / previous_word_count * 100
    
    WebsiteWordCountLog.objects.create(
        website=website,
        page_url=page_url,
        previous_word_count=previous_word_count,
        current_word_count=current_word_count,
        change_percentage=change_percentage,
        detected_at=timezone.now()
    )
    
    # Get or create monitored page
    MonitoredPage.objects.get_or_create(
        website=website, 
        page_url=page_url,
        defaults={
            'sentinel_data': {},
            'integrity_data': {},
            'vitals_data': {}
        }
    )

@sync_to_async
def save_integrity_logs(website, page_url, broken_links, missing_images, missing_alt_texts):
    """Saves integrity check logs for broken links, missing images, and missing alt text."""
    # Save broken link logs
    for link_data in broken_links:
        BrokenLinkLog.objects.create(
            website=website,
            page_url=page_url,
            link_url=link_data.get('url', ''),
            status_code=link_data.get('status_code'),
            link_text=link_data.get('text', ''),
            detected_at=timezone.now()
        )
    
    # Save missing image logs
    for image_data in missing_images:
        MissingImageLog.objects.create(
            website=website,
            page_url=page_url,
            image_src=image_data.get('src', ''),
            alt_text=image_data.get('alt', ''),
            detected_at=timezone.now()
        )
    
    # Save missing alt text logs
    for alt_data in missing_alt_texts:
        MissingAltTextLog.objects.create(
            website=website,
            page_url=page_url,
            image_src=alt_data.get('src', ''),
            reason=alt_data.get('reason', 'missing_alt'),
            detected_at=timezone.now()
        )

@sync_to_async
def delete_removed_script_log(website, script_url):
    """Deletes the log for a script that has been removed from the site."""
    ExternalScriptLog.objects.filter(website=website, script_url=script_url).delete()

@sync_to_async
def create_external_script_log(website, script_url, change_type):
    """Creates a new external script log entry."""
    return ExternalScriptLog.objects.create(
        website=website,
        script_url=script_url,
        status='new_detected',
        change_type=change_type,
        detected_at=timezone.now()
    )

@sync_to_async
def update_monitored_page_data(monitored_page, sentinel_data, integrity_data):
    """Updates the monitored page with new data."""
    monitored_page.sentinel_data.update(sentinel_data)
    monitored_page.integrity_data.update(integrity_data)
    monitored_page.save()

def get_words(text: str):
    """Clean and split text into lowercase words."""
    text = re.sub(r'\s+', ' ', text)
    words = re.findall(r"\b[\w.#+-]+\b", text)
    return [word.lower() for word in words if word.strip()]

# --- Main Scan Function ---

async def run_full_website_scan(website_id: int):
    """
    Enhanced website scanning with integrity checks for broken links, missing images, and alt text.
    """
    print(f"--- Starting Enhanced Scan for Website ID: {website_id} ---")
    
    # Get website and related data
    website, all_known_urls, last_word_log = await get_website_and_related_data(website_id)
    if not website:
        print(f"Website {website_id} not found. Exiting.")
        return

    # Get or create monitored page
    monitored_page, created = await get_or_create_monitored_page(website, website.url)

    scan_successful = False
    has_detected_changes = False

    try:
        # Launch browser
        async with async_playwright() as p:
            browser = await p.chromium.launch(headless=True)
            context = await browser.new_context(user_agent='GuardianBot/1.0')
            page = await context.new_page()
            
            print(f"Navigating to: {website.url}")
            await page.goto(website.url, wait_until="domcontentloaded", timeout=30000)
            await page.wait_for_timeout(3000)  # Wait for dynamic content
            
            # Get page content
            text = await page.inner_text("body")
            current_word_count = len(get_words(text))
            
            # Get current external scripts
            current_scripts = set()
            script_elements = await page.query_selector_all('script[src]')
            for script in script_elements:
                src = await script.get_attribute('src')
                if src:
                    normalized_src = normalize_script_url(src)
                    current_scripts.add(normalized_src)
            
            # Get current inline script hashes
            inline_scripts = await page.query_selector_all('script:not([src])')
            current_inline_hashes = set()
            for script in inline_scripts:
                content = await script.inner_text()
                if content.strip():
                    script_hash = hashlib.sha256(content.encode()).hexdigest()
                    current_inline_hashes.add(script_hash)
            
            # Integrity checks
            broken_links = []
            missing_images = []
            missing_alt_texts = []
            missing_links = []
            
            # Check for broken links
            links = await page.query_selector_all('a[href]')
            for link in links:
                href = await link.get_attribute('href')
                if href and href.startswith('http'):
                    try:
                        response = requests.head(href, timeout=5)
                        if response.status_code >= 400:
                            link_text = await link.inner_text()
                            broken_links.append({
                                'url': href,
                                'status_code': response.status_code,
                                'text': link_text[:255] if link_text else ''
                            })
                    except:
                        link_text = await link.inner_text()
                        broken_links.append({
                            'url': href,
                            'status_code': None,
                            'text': link_text[:255] if link_text else ''
                        })
                elif  href.startswith('#'):
                    missing_links.append({
                        'url': href,
                        'status_code': None,
                        'text': link_text[:255] if link_text else ''
                    })
            # Check for missing images and alt text
            images = await page.query_selector_all('img')
            for img in images:
                src = await img.get_attribute('src')
                alt = await img.get_attribute('alt')
                
                if src and src.startswith('http'):
                    try:
                        response = requests.head(src, timeout=5)
                        if response.status_code >= 400:
                            missing_images.append({
                                'src': src,
                                'alt': alt or ''
                            })
                    except:
                        missing_images.append({
                            'src': src,
                            'alt': alt or ''
                        })
                
                if not alt or alt.strip() == '':
                    missing_alt_texts.append({
                        'src': src or '',
                        'reason': 'missing_alt'
                    })
            
            await browser.close()
            scan_successful = True

            # Update monitored page data
            sentinel_data = {
                'word_count': current_word_count,
                'external_scripts': list(current_scripts),
                'inline_script_hashes': list(current_inline_hashes)
            }
            
            integrity_data = {
                'broken_links': broken_links,
                'missing_images': missing_images,
                'missing_alt_texts': missing_alt_texts,
                'missing_links': missing_links
            }
            
            await update_monitored_page_data(monitored_page, sentinel_data, integrity_data)
            
            # Save integrity logs
            await save_integrity_logs(website, website.url, broken_links, missing_images, missing_alt_texts)
            
            print(f"Integrity check results:")
            print(f"  - Broken links: {len(broken_links)}")
            print(f"  - Missing images: {len(missing_images)}")
            print(f"  - Missing alt text: {len(missing_alt_texts)}")
            
    except Exception as e:
        print(f"Scan failed with error: {e}")
        await create_alert(website, f"Website scan failed: {str(e)}")
        return

    # External script analysis
    if last_word_log:
        previous_scripts = set(website.external_scripts.filter(status='approved').values_list('script_url', flat=True))
        
        # Find new scripts
        new_scripts = current_scripts - previous_scripts
        for script_url in new_scripts:
            script_log = await create_external_script_log(website, script_url, 'added')
            await create_alert(website, f"New external script detected: {script_url}", script_log)
        has_detected_changes = True
        
        # Find removed scripts
        removed_scripts = previous_scripts - current_scripts
        for script_url in removed_scripts:
            script_log = await create_external_script_log(website, script_url, 'removed')
            await create_alert(website, f"External script removed: {script_url}", script_log)
        has_detected_changes = True
    
    # Word count analysis
    previous_word_count = 0
    if last_word_log:
        previous_word_count = last_word_log.current_word_count

        change_percentage = 0
        if previous_word_count > 0:
            change_percentage = abs(current_word_count - previous_word_count) / previous_word_count * 100
        elif current_word_count > 0:
            change_percentage = 100.0
        
        print(f"Calculated percentage change: {change_percentage:.2f}%")
        print("--------------------------\n")

        if change_percentage > WORD_COUNT_CHANGE_THRESHOLD:
            has_detected_changes = True
            await create_alert(website, f"Drastic word count change on {website.url}. Changed by {change_percentage:.1f}%. Previous: {previous_word_count}, Current: {current_word_count}.")

    # Save new word count log
    await save_word_count_log(website, current_word_count, website.url, previous_word_count)
    print(f"Found {current_word_count} words. Word count analysis complete.")

    # Log success message if no changes were found
    if not has_detected_changes and scan_successful:
        await create_info_log(website, "Website is alright. No possible fraud detected in scripts or word count.")
        print("No significant changes detected.")

    print(f"--- Enhanced Scan Finished for: {website.url} ---")

# --- Original Fact Check Task ---

@shared_task(bind=True, autoretry_for=(Exception,), retry_backoff=True, max_retries=2)
def fact_check_page(self, website_id: int, page_path="/"):
    """Super simple fact checker that actually works."""
    
    site = Website.objects.get(id=website_id)
    url = f"{site.url.rstrip('/')}{page_path}"
    
    print(f"[DEBUG] Starting fact check for: {url}")
    
    # Simple page scraping
    from playwright.sync_api import sync_playwright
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
