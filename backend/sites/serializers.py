# sites/serializers.py
from rest_framework import serializers
from .models import Organization, OrganizationMembership, Website
# Temporarily commented out until UserInvitation migrations are created
from .models import InvitationWebsitePermission, UserInvitation, PerformanceLog
from authentication.serializers import UserProfileSerializer

class OrganizationSerializer(serializers.ModelSerializer):
    owner = serializers.ReadOnlyField(source='owner.email')
    slug = serializers.ReadOnlyField()

    class Meta:
        model = Organization
        fields = ['id', 'name', 'slug', 'owner', 'created_at', 'updated_at']

class OrganizationUpdateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Organization
        fields = ['name']

class MembershipSerializer(serializers.ModelSerializer):
    user = UserProfileSerializer(read_only=True)
    invited_by = serializers.ReadOnlyField(source='invited_by.email')

    class Meta:
        model = OrganizationMembership
        fields = ['id', 'user', 'role', 'joined_at', 'invited_by']

class InviteMemberSerializer(serializers.Serializer):
    email = serializers.EmailField()
    role = serializers.ChoiceField(choices=OrganizationMembership.ROLE_CHOICES)

    def validate_email(self, value):
        from authentication.models import CustomUser
        if not CustomUser.objects.filter(email=value).exists():
            raise serializers.ValidationError("User email not found.")
        return value

class WebsiteSerializer(serializers.ModelSerializer):
    class Meta:
        model = Website
        fields = [
            'id', 'name', 'url', 'description',
            'is_verified', 'verification_token',
            'cms_platform', 'cms_api_url',
            'created_at', 'updated_at'
        ]
        read_only_fields = ['is_verified', 'verification_token', 'created_at', 'updated_at']

class WebsiteCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Website
        fields = ['name', 'url', 'description', 'cms_api_url']
        extra_kwargs = {
            'description': {'required': False},
            'cms_api_url': {'required': False},
        }
    
    def create(self, validated_data):
        org = self.context['request'].user.owned_organization
        return Website.objects.create(
            organization=org,
            cms_platform='wordpress',
            **validated_data
        )

class WebsiteUpdateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Website
        fields = ['name', 'url', 'description', 'cms_api_url']
        extra_kwargs = {
            'name': {'required': False},
            'url': {'required': False},
            'description': {'required': False},
            'cms_api_url': {'required': False},
        }

class WebsiteVerifySerializer(serializers.Serializer):
    token = serializers.CharField()

# Temporarily commented out until UserInvitation migrations are created
class InvitationWebsitePermissionSerializer(serializers.ModelSerializer):
    website_id = serializers.IntegerField(source='website.id')
    permission_level = serializers.CharField()

    class Meta:
        model = InvitationWebsitePermission
        fields = ['website_id', 'permission_level']

class UserInvitationSerializer(serializers.ModelSerializer):
    invited_by = serializers.ReadOnlyField(source='invited_by.email')
    invitation_token = serializers.ReadOnlyField()
    websites = InvitationWebsitePermissionSerializer(
        source='website_permissions', many=True
    )

    class Meta:
        model = UserInvitation
        fields = [
            'id','invitation_type','email','title','invited_by',
            'invitation_token','default_role','expires_at','uses_remaining','websites'
        ]
        read_only_fields = ['invited_by','invitation_token','uses_remaining']

class CreateInvitationSerializer(serializers.Serializer):
    invitation_type = serializers.ChoiceField(choices=UserInvitation.INVITATION_TYPES)
    email = serializers.EmailField(required=False, allow_blank=True)
    title = serializers.CharField(required=False, allow_blank=True)
    default_role = serializers.ChoiceField(choices=OrganizationMembership.ROLE_CHOICES)
    expires_in_days = serializers.IntegerField(min_value=1, max_value=30)
    uses = serializers.IntegerField(min_value=-1)  # -1 for unlimited
    websites = serializers.ListField(
        child=serializers.DictField(),  # {'website_id': int, 'permission_level': str}
        allow_empty=False
    )

    def validate(self, attrs):
        itype = attrs['invitation_type']
        if itype == 'email' and not attrs.get('email'):
            raise serializers.ValidationError('Email is required for email invitations.')
        if itype == 'universal' and not attrs.get('title'):
            raise serializers.ValidationError('Title is required for universal invitations.')
        
        # Validate websites structure
        websites = attrs.get('websites', [])
        for website in websites:
            if not isinstance(website, dict):
                raise serializers.ValidationError('Each website must be a dictionary.')
            if 'website_id' not in website:
                raise serializers.ValidationError('Each website must have a website_id field.')
            if 'permission_level' not in website:
                raise serializers.ValidationError('Each website must have a permission_level field.')
            if not isinstance(website['website_id'], int):
                raise serializers.ValidationError('website_id must be an integer.')
            if website['permission_level'] not in ['read', 'write', 'manage']:
                raise serializers.ValidationError('permission_level must be one of: read, write, manage.')
        
        return attrs

class PerformanceLogSerializer(serializers.ModelSerializer):
    class Meta:
        model  = PerformanceLog
        fields = ['id','url','run_at','lcp_ms','inp_ms','cls','overall_score']
