from django.db import models
from sites.models import Website

class FactCheck(models.Model):
    website     = models.ForeignKey(Website, on_delete=models.CASCADE,
                                    related_name="fact_checks")
    page_path   = models.CharField(max_length=400, blank=True)
    claim       = models.TextField()
    verdict     = models.CharField(max_length=10,
                    choices=[("true","True"),("false","False"),("uncertain","Uncertain")])
    explanation = models.TextField()
    gemini_id   = models.CharField(max_length=100, blank=True)
    run_at      = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ("website","claim")     # cache
        ordering = ["-run_at"]
