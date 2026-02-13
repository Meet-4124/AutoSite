# # dashboard/serializers.py
from rest_framework import serializers
from sites.serializers import WebsiteSerializer
from authentication.serializers import UserProfileSerializer
from sites.models import OrganizationMembership
from sites.models import Website
from dashboard.models import GuardianLogEntry

class DashboardSerializer(serializers.Serializer):
    total_websites = serializers.IntegerField()
    unverified_websites = serializers.IntegerField()
    total_members = serializers.IntegerField()
    recent_activities = serializers.ListField(child=serializers.DictField())

class GuardianLogEntrySerializer(serializers.ModelSerializer):
    class Meta:
        model = GuardianLogEntry
        fields = ['id', 'log_type', 'message', 'created_at']
