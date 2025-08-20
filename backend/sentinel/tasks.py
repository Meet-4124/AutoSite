import re
from celery import shared_task
from django.conf import settings
from playwright.sync_api import sync_playwright
from sites.models import Website
from sentinel.models import FactCheck
from dashboard.models import GuardianLogEntry
from sentinel.gemini import gemini_fact_check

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
