from django.db import models
from sentinel.models import Website # Import from sentinel app

from django.contrib.contenttypes.fields import GenericForeignKey
from django.contrib.contenttypes.models import ContentType

class GuardianLogEntry(models.Model):
    """
    The central logging model for all alerts and info messages
    shown on the user's dashboard.
    """
    LOG_TYPE_CHOICES = [
        ('INFO', 'Information'),
        ('ALERT', 'Alert'),
    ]
    website = models.ForeignKey(Website, on_delete=models.CASCADE, related_name='guardian_logs')
    log_type = models.CharField(max_length=10, choices=LOG_TYPE_CHOICES)
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    # Generic Foreign Key to link an alert to a specific object (e.g., an ExternalScriptLog)
    content_type = models.ForeignKey(ContentType, on_delete=models.CASCADE, null=True, blank=True)
    object_id = models.PositiveIntegerField(null=True, blank=True)
    related_object = GenericForeignKey('content_type', 'object_id')

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"[{self.log_type}] {self.website.name} - {self.created_at.strftime('%Y-%m-%d')}"