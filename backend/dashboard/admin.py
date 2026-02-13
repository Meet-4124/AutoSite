# backend/dashboard/admin.py
from django.contrib import admin
from .models import GuardianLogEntry

@admin.register(GuardianLogEntry)
class GuardianLogEntryAdmin(admin.ModelAdmin):
    list_display = ('website', 'log_type', 'message', 'created_at')
    list_filter = ('log_type', 'created_at', 'website__organization')
    search_fields = ('message', 'website__name', 'website__organization__name')
    readonly_fields = ('created_at',)
    ordering = ('-created_at',)
    list_per_page = 50
    
    def get_queryset(self, request):
        return super().get_queryset(request).select_related('website', 'website__organization')