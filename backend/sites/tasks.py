import requests, logging
from datetime import timedelta
from celery import shared_task
from django.conf import settings
from django.utils import timezone
from .models import Website, PerformanceLog, OrganizationMembership
from dashboard.models import GuardianLogEntry      # already exists

logger = logging.getLogger(__name__)

PSI_ENDPOINT = (
    "https://www.googleapis.com/pagespeedonline/v5/runPagespeed"
    "?url={url}&strategy=mobile"
    "&category=performance&category=accessibility&category=seo"
    "&key={api_key}"
)

def _extract_metrics(lh_json: dict) -> dict:
    audits = lh_json["audits"]

    def num(name, default=0):
        """Safely pull numericValue even if the audit is missing."""
        return audits.get(name, {}).get("numericValue", default)

    metrics = {
        # will be 0 if the audit is missing
        "lcp_ms": int(num("largest-contentful-paint")),
        "inp_ms": int(num("interaction-to-next-paint")),
        "cls"   : float(num("cumulative-layout-shift", 0.0)),
        "overall_score": int(lh_json["categories"]["performance"]["score"] * 100),
    }
    return metrics

@shared_task(bind=True, autoretry_for=(Exception,), retry_backoff=True, max_retries=3)
def run_pagespeed_insights(self, website_id, page_path="/"):
    """
    Fetch Lighthouse data via Google PageSpeed Insights API
    and store it in PerformanceLog.
    """
    site = Website.objects.get(id=website_id)
    target = f"{site.url.rstrip('/')}{page_path}"
    api_url = PSI_ENDPOINT.format(url=target, api_key=settings.GOOGLE_PSI_API_KEY)

    logger.info("PSI request for %s", target)
    rsp = requests.get(api_url, timeout=120)
    rsp.raise_for_status()
    data = rsp.json()

    lh = data["lighthouseResult"]
    metrics = _extract_metrics(lh)

    perf = PerformanceLog.objects.create(
        website       = site,
        url           = target,
        run_at        = timezone.now(),
        **metrics,
        report_json   = data,          # keep the full PSI payload
    )

    # Optional alerting
    if metrics["overall_score"] < 50 or metrics["lcp_ms"] > 4000:
        GuardianLogEntry.objects.create(
            website  = site,
            log_type = "ALERT",
            message  = (
                f"PSI score {metrics['overall_score']}. "
                f"LCP {metrics['lcp_ms']} ms, INP {metrics['inp_ms']} ms"
            ),
        )
    return perf.id
