#authentication/models.py
from django.contrib.auth.models import AbstractUser
from django.db import models
from django.utils import timezone
import secrets

class CustomUser(AbstractUser):
    email = models.EmailField(unique=True)
    full_name = models.CharField(max_length=100)
    
    # OAuth fields
    oauth_provider = models.CharField(max_length=20, blank=True, null=True)
    oauth_id = models.CharField(max_length=100, blank=True, null=True)
    
    # Verification
    is_verified = models.BooleanField(default=False)
    
    # Profile
    profile_picture = models.URLField(blank=True)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    last_active_at = models.DateTimeField(auto_now=True)
    
    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = ['username', 'full_name']
    
    def __str__(self):
        return self.email

class EmailVerificationCode(models.Model):
    user = models.ForeignKey(CustomUser, on_delete=models.CASCADE, related_name='verification_codes')
    code = models.CharField(max_length=6)
    created_at = models.DateTimeField(auto_now_add=True)
    expires_at = models.DateTimeField()
    is_used = models.BooleanField(default=False)
    
    def is_expired(self):
        return timezone.now() > self.expires_at
    
    @classmethod
    def generate_code(cls):
        return f"{secrets.randbelow(1000000):06d}"
    
    def __str__(self):
        return f"Code for {self.user.email}: {self.code}"
