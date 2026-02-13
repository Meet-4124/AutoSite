from django.contrib import admin
from .models import (
    FactCheck, MonitoredPage, ExternalScriptLog, WebsiteWordCountLog,
    AppUser, BrokenLinkLog, MissingImageLog, MissingAltTextLog
)

@admin.register(FactCheck)
class FactCheckAdmin(admin.ModelAdmin):
    list_display = ['website', 'claim', 'verdict', 'run_at']
    list_filter = ['verdict', 'run_at']
    search_fields = ['claim', 'website__name']
    readonly_fields = ['run_at']

@admin.register(MonitoredPage)
class MonitoredPageAdmin(admin.ModelAdmin):
    list_display = ['website', 'page_url', 'last_scanned_at', 'created_at']
    list_filter = ['last_scanned_at', 'created_at']
    search_fields = ['website__name', 'page_url']
    readonly_fields = ['last_scanned_at', 'created_at']

@admin.register(ExternalScriptLog)
class ExternalScriptLogAdmin(admin.ModelAdmin):
    list_display = ['website', 'script_url', 'status', 'change_type', 'detected_at']
    list_filter = ['status', 'change_type', 'detected_at']
    search_fields = ['website__name', 'script_url']
    readonly_fields = ['detected_at']

@admin.register(WebsiteWordCountLog)
class WebsiteWordCountLogAdmin(admin.ModelAdmin):
    list_display = ['website', 'page_url', 'current_word_count', 'change_percentage', 'status', 'detected_at']
    list_filter = ['status', 'detected_at']
    search_fields = ['website__name', 'page_url']
    readonly_fields = ['detected_at']

@admin.register(AppUser)
class AppUserAdmin(admin.ModelAdmin):
    list_display = ['user', 'organisation']
    list_filter = ['organisation']
    search_fields = ['user__username', 'user__email', 'organisation__name']
    filter_horizontal = ['apps_associated_with']

@admin.register(BrokenLinkLog)
class BrokenLinkLogAdmin(admin.ModelAdmin):
    list_display = ['website', 'page_url', 'link_url', 'status_code', 'detected_at']
    list_filter = ['status_code', 'detected_at']
    search_fields = ['website__name', 'page_url', 'link_url']
    readonly_fields = ['detected_at']

@admin.register(MissingImageLog)
class MissingImageLogAdmin(admin.ModelAdmin):
    list_display = ['website', 'page_url', 'image_src', 'detected_at']
    list_filter = ['detected_at']
    search_fields = ['website__name', 'page_url', 'image_src']
    readonly_fields = ['detected_at']

@admin.register(MissingAltTextLog)
class MissingAltTextLogAdmin(admin.ModelAdmin):
    list_display = ['website', 'page_url', 'image_src', 'reason', 'detected_at']
    list_filter = ['reason', 'detected_at']
    search_fields = ['website__name', 'page_url', 'image_src']
    readonly_fields = ['detected_at']
