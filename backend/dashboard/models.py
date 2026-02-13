# dashboard/models.py
from django.db import models
from sites.models import Website
from django.contrib.contenttypes.fields import GenericForeignKey
from django.contrib.contenttypes.models import ContentType

class GuardianLogEntry(models.Model):
    LOG_TYPE_CHOICES = [
        ('INFO', 'Info'),
        ('OK', 'Ok'),
        ('ACTION_REQUIRED', 'Action Required'),
        ('ALERT', 'Alert'),
    ]

    website = models.ForeignKey(
        Website,
        on_delete=models.CASCADE,
        related_name='guardian_logs'
    )
    log_type = models.CharField(max_length=20, choices=LOG_TYPE_CHOICES)
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    # Generic Foreign Key to link an alert to a specific object (e.g., an ExternalScriptLog)
    content_type = models.ForeignKey(ContentType, on_delete=models.CASCADE, null=True, blank=True)
    object_id = models.PositiveIntegerField(null=True, blank=True)
    related_object = GenericForeignKey('content_type', 'object_id')

    class Meta:
        ordering = ['-created_at']
        verbose_name = 'Guardian Log Entry'
        verbose_name_plural = 'Guardian Log Entries'

    def __str__(self):
        return f"[{self.get_log_type_display()}] {self.website.name}: {self.message[:50]}"
