# backend/sites/admin.py
from django.contrib import admin
from .models import (
    Organization, 
    OrganizationMembership, 
    Website, 
    WebsitePermission, 
    UserInvitation, 
    InvitationWebsitePermission,
    PerformanceLog
)

@admin.register(Organization)
class OrganizationAdmin(admin.ModelAdmin):
    list_display = ('name', 'slug', 'owner', 'created_at', 'updated_at')
    list_filter = ('created_at', 'updated_at')
    search_fields = ('name', 'slug', 'owner__email')
    readonly_fields = ('slug', 'created_at', 'updated_at')
    prepopulated_fields = {'slug': ('name',)}

@admin.register(OrganizationMembership)
class OrganizationMembershipAdmin(admin.ModelAdmin):
    list_display = ('user', 'organization', 'role', 'joined_at', 'invited_by')
    list_filter = ('role', 'joined_at', 'organization')
    search_fields = ('user__email', 'user__full_name', 'organization__name')
    readonly_fields = ('joined_at',)

@admin.register(Website)
class WebsiteAdmin(admin.ModelAdmin):
    list_display = ('name', 'url', 'organization', 'is_verified', 'cms_platform', 'created_at')
    list_filter = ('is_verified', 'cms_platform', 'created_at', 'organization')
    search_fields = ('name', 'url', 'organization__name')
    readonly_fields = ('verification_token', 'created_at', 'updated_at')
    list_editable = ('is_verified',)

@admin.register(WebsitePermission)
class WebsitePermissionAdmin(admin.ModelAdmin):
    list_display = ('user', 'website', 'permission_level', 'granted_by', 'granted_at')
    list_filter = ('permission_level', 'granted_at', 'website__organization')
    search_fields = ('user__email', 'website__name', 'website__organization__name')
    readonly_fields = ('granted_at',)

@admin.register(UserInvitation)
class UserInvitationAdmin(admin.ModelAdmin):
    list_display = ('invitation_type', 'email', 'title', 'organization', 'invited_by', 'default_role', 'expires_at', 'uses_remaining')
    list_filter = ('invitation_type', 'default_role', 'created_at', 'expires_at', 'organization')
    search_fields = ('email', 'title', 'organization__name', 'invited_by__email')
    readonly_fields = ('invitation_token', 'created_at')
    list_editable = ('uses_remaining',)

@admin.register(InvitationWebsitePermission)
class InvitationWebsitePermissionAdmin(admin.ModelAdmin):
    list_display = ('invitation', 'website', 'permission_level')
    list_filter = ('permission_level', 'website__organization')
    search_fields = ('invitation__email', 'invitation__title', 'website__name')

admin.site.register(PerformanceLog)
