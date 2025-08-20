from rest_framework import serializers
from sentinel.models import FactCheck

class FactCheckSerializer(serializers.ModelSerializer):
    class Meta:
        model  = FactCheck
        fields = ["id","claim","verdict","explanation","page_path","run_at"]
