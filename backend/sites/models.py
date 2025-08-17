# sites/models.py
from django.db import models
from django.utils.text import slugify
from authentication.models import CustomUser
import secrets

class Organization(models.Model):
    name = models.CharField(max_length=200)
    slug = models.SlugField(unique=True, blank=True)
    owner = models.OneToOneField(
        CustomUser, 
        on_delete=models.CASCADE, 
        related_name='owned_organization'
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)
            # Ensure uniqueness
            counter = 1
            original_slug = self.slug
            while Organization.objects.filter(slug=self.slug).exists():
                self.slug = f"{original_slug}-{counter}"
                counter += 1
        super().save(*args, **kwargs)
    
    def __str__(self):
        return self.name

class OrganizationMembership(models.Model):
    ROLE_CHOICES = [
        ('admin', 'Admin'),
        ('manager', 'Manager'),
        ('user', 'User'),
    ]
    
    organization = models.ForeignKey(
        Organization, 
        on_delete=models.CASCADE, 
        related_name='memberships'
    )
    user = models.ForeignKey(
        CustomUser, 
        on_delete=models.CASCADE, 
        related_name='organization_memberships'
    )
    role = models.CharField(max_length=10, choices=ROLE_CHOICES)
    joined_at = models.DateTimeField(auto_now_add=True)
    invited_by = models.ForeignKey(
        CustomUser, 
        on_delete=models.CASCADE, 
        related_name='invited_members'
    )
    
    class Meta:
        unique_together = ('organization', 'user')
    
    def __str__(self):
        return f"{self.user.full_name} - {self.get_role_display()} at {self.organization.name}"

class Website(models.Model):
    organization = models.ForeignKey(
        Organization, 
        on_delete=models.CASCADE, 
        related_name='websites'
    )
    name = models.CharField(max_length=200)
    url = models.URLField()
    description = models.TextField(blank=True)
    
    # Verification
    is_verified = models.BooleanField(default=False)
    verification_token = models.CharField(max_length=64, blank=True)
    
    # WordPress Integration
    cms_platform = models.CharField(max_length=50, default='wordpress')
    cms_api_url = models.URLField(blank=True)
    _cms_api_key = models.TextField(blank=True)  # Will be encrypted
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    def save(self, *args, **kwargs):
        if not self.verification_token:
            self.verification_token = secrets.token_urlsafe(32)
        super().save(*args, **kwargs)
    
    def __str__(self):
        return f"{self.name} ({self.url})"

class WebsitePermission(models.Model):
    PERMISSION_LEVELS = [
        ('read', 'View Only'),
        ('write', 'View & Apply Fixes'),
        ('manage', 'Full Website Management'),
    ]
    
    website = models.ForeignKey(
        Website, 
        on_delete=models.CASCADE, 
        related_name='permissions'
    )
    user = models.ForeignKey(
        CustomUser, 
        on_delete=models.CASCADE, 
        related_name='website_permissions'
    )
    permission_level = models.CharField(max_length=10, choices=PERMISSION_LEVELS)
    granted_by = models.ForeignKey(
        CustomUser, 
        on_delete=models.CASCADE, 
        related_name='granted_permissions'
    )
    granted_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        unique_together = ('website', 'user')
    
    def __str__(self):
        return f"{self.user.full_name} - {self.get_permission_level_display()} on {self.website.name}"
