from rest_framework import serializers
from .models import GuardianLogEntry

class GuardianLogEntrySerializer(serializers.ModelSerializer):
    class Meta:
        model = GuardianLogEntry
        fields = ['id', 'log_type', 'message', 'created_at']

