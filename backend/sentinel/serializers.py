from rest_framework import serializers
from sentinel.models import FactCheck, ExternalScriptLog, WebsiteWordCountLog, MonitoredPage
from sites.models import Website

class FactCheckSerializer(serializers.ModelSerializer):
    class Meta:
        model  = FactCheck
        fields = ["id","claim","verdict","explanation","page_path","run_at"]

class WebsiteSerializer(serializers.ModelSerializer):
    class Meta:
        model = Website
        fields = ['id', 'name', 'url']

class ExternalScriptLogSerializer(serializers.ModelSerializer):
    website_name = serializers.CharField(source='website.name', read_only=True)
    class Meta:
        model = ExternalScriptLog
        fields = ['id', 'website_name', 'script_url', 'status', 'detected_at']

class WebsiteWordCountLogSerializer(serializers.ModelSerializer):
    """Serializes the latest word count log for the dashboard summary."""
    class Meta:
        model = WebsiteWordCountLog
        # Note: This is a historical log model. The primary data is in MonitoredPage.
        fields = ['current_word_count', 'detected_at']

# --- NEW: Serializer for the main dashboard view ---
class MonitoredPageDashboardSerializer(serializers.ModelSerializer):
    """
    Serializes the comprehensive data from the MonitoredPage model for the main dashboard.
    It provides both the counts and the full data for integrity issues.
    """
    # These fields will calculate the counts on the fly from the integrity_data JSON field.
    broken_links_count = serializers.SerializerMethodField()
    missing_images_count = serializers.SerializerMethodField()
    missing_alt_texts_count = serializers.SerializerMethodField()
    word_count = serializers.SerializerMethodField()

    class Meta:
        model = MonitoredPage
        fields = [
            'id', 
            'page_url', 
            'last_scanned_at',
            'sentinel_data',      # Contains full lists of scripts, etc.
            'integrity_data',     # Contains full lists of broken links, etc.
            'word_count',
            'broken_links_count', 
            'missing_images_count', 
            'missing_alt_texts_count'
        ]

    def get_word_count(self, obj):
        # Safely get word_count from the sentinel_data dictionary
        return obj.sentinel_data.get('word_count', 0)

    def get_broken_links_count(self, obj):
        # Safely get the length of the broken_links list from integrity_data
        return len(obj.integrity_data.get('broken_links', []))

    def get_missing_images_count(self, obj):
        return len(obj.integrity_data.get('missing_images', []))

    def get_missing_alt_texts_count(self, obj):
        return len(obj.integrity_data.get('missing_alt_texts', []))
