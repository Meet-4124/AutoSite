from django.db import models
from sites.models import Website,Organization
from authentication.models import CustomUser as User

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

class AppUser(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    organisation = models.ForeignKey(Organization, on_delete=models.CASCADE, related_name='app_users')
    apps_associated_with = models.ManyToManyField(Website, related_name='associated_app_users', blank=True)
    def __str__(self):
        return self.user.username

class MonitoredPage(models.Model):
    page_url = models.URLField(max_length=1024)
    website = models.ForeignKey(Website, on_delete=models.CASCADE, related_name='monitored_pages')
    credentials = models.JSONField(null=True, blank=True, default=dict)
    sentinel_data = models.JSONField(null=True, blank=True, default=dict)
    integrity_data = models.JSONField(null=True, blank=True, default=dict)
    vitals_data = models.JSONField(null=True, blank=True, default=dict)
    last_scanned_at = models.DateTimeField(auto_now=True)
    created_at = models.DateTimeField(auto_now_add=True)
    class Meta:
        unique_together = ('website', 'page_url')
    def __str__(self):
        return self.page_url

# --- BACKUP/AUDIT MODELS ---

class ExternalScriptLog(models.Model):
    STATUS_CHOICES = [
        ('new_detected', 'New Detected'),
        ('approved', 'Approved'),
        ('ignored', 'Ignored'),
    ]
    website = models.ForeignKey(Website, on_delete=models.CASCADE, related_name='external_scripts_log')
    script_url = models.URLField(max_length=1024)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='new_detected')
    change_type = models.CharField(max_length=10, choices=[('added', 'Added'), ('removed', 'Removed')])
    detected_at = models.DateTimeField(auto_now_add=True)

class WebsiteWordCountLog(models.Model):
    website = models.ForeignKey(Website, on_delete=models.CASCADE, related_name='word_count_logs')
    page_url = models.URLField(max_length=1024)
    previous_word_count = models.IntegerField(default=0)
    current_word_count = models.IntegerField(default=0)
    change_percentage = models.FloatField(default=0.0)
    detected_at = models.DateTimeField(auto_now_add=True)
    status = models.CharField(max_length=20, choices=[('detected', 'Detected'), ('accepted', 'Accepted'), ('ignored', 'Ignored')], default='detected')


class BrokenLinkLog(models.Model):
    """(Backup/Log) Stores a historical record of a broken link."""
    website = models.ForeignKey(Website, on_delete=models.CASCADE, related_name='broken_link_logs')
    page_url = models.URLField(max_length=1024) # The page where the link was found
    link_url = models.URLField(max_length=1024) # The broken link itself
    status_code = models.IntegerField(null=True, blank=True)
    link_text = models.CharField(max_length=255)
    detected_at = models.DateTimeField(auto_now_add=True)

class MissingImageLog(models.Model):
    """(Backup/Log) Stores a historical record of a missing image."""
    website = models.ForeignKey(Website, on_delete=models.CASCADE, related_name='missing_image_logs')
    page_url = models.URLField(max_length=1024)
    image_src = models.URLField(max_length=1024)
    alt_text = models.CharField(max_length=255, blank=True)
    detected_at = models.DateTimeField(auto_now_add=True)

class MissingAltTextLog(models.Model):
    """(Backup/Log) Stores a historical record of an image missing alt text."""
    website = models.ForeignKey(Website, on_delete=models.CASCADE, related_name='missing_alt_text_logs')
    page_url = models.URLField(max_length=1024)
    image_src = models.URLField(max_length=1024)
    reason = models.CharField(max_length=50)
    detected_at = models.DateTimeField(auto_now_add=True)