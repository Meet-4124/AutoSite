# authentication/serializers.py
from rest_framework import serializers
from django.contrib.auth import authenticate
from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError
from .models import CustomUser, EmailVerificationCode
from sites.models import Organization

class AdminRegistrationSerializer(serializers.Serializer):
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True, min_length=8)
    full_name = serializers.CharField(max_length=100)
    organization_name = serializers.CharField(max_length=200)
    
    def validate_email(self, value):
        if CustomUser.objects.filter(email=value).exists():
            raise serializers.ValidationError("A user with this email already exists.")
        return value
    
    # def validate_password(self, value):
    #     try:
    #         validate_password(value)
    #     except ValidationError as e:
    #         raise serializers.ValidationError(e.messages)
    #     return value
    
    def validate_organization_name(self, value):
        if Organization.objects.filter(name=value).exists():
            raise serializers.ValidationError("An organization with this name already exists.")
        return value

class UserRegistrationSerializer(serializers.Serializer):
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True, min_length=8)
    full_name = serializers.CharField(max_length=100)
    invitation_token = serializers.CharField(required=False, allow_blank=True)
    
    def validate_email(self, value):
        if CustomUser.objects.filter(email=value).exists():
            raise serializers.ValidationError("A user with this email already exists.")
        return value
    
    def validate_password(self, value):
        try:
            validate_password(value)
        except ValidationError as e:
            raise serializers.ValidationError(e.messages)
        return value

class LoginSerializer(serializers.Serializer):
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True)
    
    def validate(self, attrs):
        email = attrs.get('email')
        password = attrs.get('password')
        
        if email and password:
            user = authenticate(username=email, password=password)
            if not user:
                raise serializers.ValidationError("Invalid email or password.")
            if not user.is_active:
                raise serializers.ValidationError("User account is disabled.")
            if not user.is_verified:
                raise serializers.ValidationError("Please verify your email address first.")
            
            attrs['user'] = user
            return attrs
        else:
            raise serializers.ValidationError("Must include email and password.")

class EmailVerificationSerializer(serializers.Serializer):
    email = serializers.EmailField()
    code = serializers.CharField(max_length=6, min_length=6)
    
    def validate(self, attrs):
        email = attrs.get('email')
        code = attrs.get('code')
        
        try:
            user = CustomUser.objects.get(email=email)
        except CustomUser.DoesNotExist:
            raise serializers.ValidationError("User not found.")
        
        verification_code = EmailVerificationCode.objects.filter(
            user=user,
            code=code,
            is_used=False
        ).first()
        
        if not verification_code:
            raise serializers.ValidationError("Invalid verification code.")
        
        if verification_code.is_expired():
            raise serializers.ValidationError("Verification code has expired.")
        
        attrs['user'] = user
        attrs['verification_code'] = verification_code
        return attrs

class ResendVerificationSerializer(serializers.Serializer):
    email = serializers.EmailField()
    
    def validate_email(self, value):
        try:
            user = CustomUser.objects.get(email=value)
            if user.is_verified:
                raise serializers.ValidationError("Email is already verified.")
        except CustomUser.DoesNotExist:
            raise serializers.ValidationError("User not found.")
        return value

class UserProfileSerializer(serializers.ModelSerializer):
    organization_role = serializers.SerializerMethodField()
    organization_name = serializers.SerializerMethodField()
    
    class Meta:
        model = CustomUser
        fields = [
            'id', 'email', 'full_name', 'profile_picture', 
            'is_verified', 'created_at', 'last_active_at',
            'organization_role', 'organization_name'
        ]
        read_only_fields = ['email', 'is_verified', 'created_at', 'last_active_at']
    
    def get_organization_role(self, obj):
        if hasattr(obj, 'owned_organization'):
            return 'admin'
        membership = obj.organization_memberships.first()
        return membership.role if membership else None
    
    def get_organization_name(self, obj):
        if hasattr(obj, 'owned_organization'):
            return obj.owned_organization.name
        membership = obj.organization_memberships.first()
        return membership.organization.name if membership else None

class GoogleOAuthAdminSerializer(serializers.Serializer):
    token = serializers.CharField()
    organization_name = serializers.CharField(max_length=200)
    
    def validate_organization_name(self, value):
        # Check if organization name exists only if it's a completely new user
        # We'll handle this in the view logic
        return value

class GoogleOAuthUserSerializer(serializers.Serializer):
    token = serializers.CharField()
    invitation_token = serializers.CharField(required=False, allow_blank=True)