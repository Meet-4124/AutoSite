# authentication/admin.py
from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import CustomUser, EmailVerificationCode

@admin.register(CustomUser)
class CustomUserAdmin(UserAdmin):
    list_display = ('email', 'full_name', 'is_verified', 'is_active', 'created_at')
    list_filter = ('is_verified', 'is_active', 'oauth_provider', 'created_at')
    search_fields = ('email', 'full_name')
    ordering = ('-created_at',)
    
    fieldsets = UserAdmin.fieldsets + (
        ('Additional Info', {
            'fields': ('full_name', 'profile_picture', 'oauth_provider', 'oauth_id', 'is_verified')
        }),
        ('Timestamps', {
            'fields': ('created_at', 'last_active_at'),
            'classes': ('collapse',)
        }),
    )
    
    readonly_fields = ('created_at', 'last_active_at')

@admin.register(EmailVerificationCode)
class EmailVerificationCodeAdmin(admin.ModelAdmin):
    list_display = ('user', 'code', 'created_at', 'expires_at', 'is_used')
    list_filter = ('is_used', 'created_at')
    search_fields = ('user__email', 'code')
    readonly_fields = ('created_at',)
