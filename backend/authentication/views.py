# authentication/views.py
from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework_simplejwt.tokens import RefreshToken
from django.contrib.auth import login
from django.conf import settings
from django.utils import timezone
from .models import CustomUser
from .serializers import (
    AdminRegistrationSerializer,
    UserRegistrationSerializer,
    LoginSerializer,
    EmailVerificationSerializer,
    ResendVerificationSerializer,
    UserProfileSerializer,
    GoogleOAuthAdminSerializer,
    GoogleOAuthUserSerializer
)
from .services import AuthenticationService
import logging

logger = logging.getLogger(__name__)

@api_view(['POST'])
@permission_classes([AllowAny])
def admin_register(request):
    """Register a new admin user with organization"""
    serializer = AdminRegistrationSerializer(data=request.data)
    
    if serializer.is_valid():
        try:
            user, organization = AuthenticationService.create_admin_user(
                serializer.validated_data
            )
            
            return Response({
                'success': True,
                'message': 'Admin account created successfully. Please check your email for verification code.',
                'user': {
                    'id': user.id,
                    'email': user.email,
                    'full_name': user.full_name,
                    'is_verified': user.is_verified
                },
                'organization': {
                    'id': organization.id,
                    'name': organization.name,
                    'slug': organization.slug
                }
            }, status=status.HTTP_201_CREATED)
            
        except Exception as e:
            logger.error(f"Admin registration error: {str(e)}")
            return Response({
                'success': False,
                'message': 'Failed to create account. Please try again.',
                'errors': {'detail': str(e)}
            }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
    
    return Response({
        'success': False,
        'message': 'Please correct the errors below.',
        'errors': serializer.errors
    }, status=status.HTTP_400_BAD_REQUEST)

@api_view(['POST'])
@permission_classes([AllowAny])
def user_register(request):
    """Register a new regular user (usually via invitation)"""
    serializer = UserRegistrationSerializer(data=request.data)
    
    if serializer.is_valid():
        try:
            user = AuthenticationService.create_regular_user(
                serializer.validated_data
            )
            
            # TODO: Handle invitation token logic here
            # invitation_token = serializer.validated_data.get('invitation_token')
            # if invitation_token:
            #     process_invitation_acceptance(user, invitation_token)
            
            return Response({
                'success': True,
                'message': 'Account created successfully. Please check your email for verification code.',
                'user': {
                    'id': user.id,
                    'email': user.email,
                    'full_name': user.full_name,
                    'is_verified': user.is_verified
                }
            }, status=status.HTTP_201_CREATED)
            
        except Exception as e:
            logger.error(f"User registration error: {str(e)}")
            return Response({
                'success': False,
                'message': 'Failed to create account. Please try again.',
                'errors': {'detail': str(e)}
            }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
    
    return Response({
        'success': False,
        'message': 'Please correct the errors below.',
        'errors': serializer.errors
    }, status=status.HTTP_400_BAD_REQUEST)

@api_view(['POST'])
@permission_classes([AllowAny])
def login_view(request):
    """Login user and return JWT tokens"""
    serializer = LoginSerializer(data=request.data)
    
    if serializer.is_valid():
        user = serializer.validated_data['user']
        
        # Update last active timestamp
        user.last_active_at = timezone.now()
        user.save()
        
        # Generate JWT tokens
        refresh = RefreshToken.for_user(user)
        access_token = refresh.access_token
        
        return Response({
            'success': True,
            'message': 'Login successful.',
            'tokens': {
                'access': str(access_token),
                'refresh': str(refresh)
            },
            'user': UserProfileSerializer(user).data
        }, status=status.HTTP_200_OK)
    
    return Response({
        'success': False,
        'message': 'Invalid credentials.',
        'errors': serializer.errors
    }, status=status.HTTP_400_BAD_REQUEST)

@api_view(['POST'])
@permission_classes([AllowAny])
def verify_email(request):
    """Verify user's email with verification code"""
    serializer = EmailVerificationSerializer(data=request.data)
    
    if serializer.is_valid():
        user = serializer.validated_data['user']
        verification_code = serializer.validated_data['verification_code']
        
        try:
            AuthenticationService.verify_email(user, verification_code)
            
            return Response({
                'success': True,
                'message': 'Email verified successfully! You can now login.',
                'user': {
                    'id': user.id,
                    'email': user.email,
                    'full_name': user.full_name,
                    'is_verified': user.is_verified
                }
            }, status=status.HTTP_200_OK)
            
        except Exception as e:
            logger.error(f"Email verification error: {str(e)}")
            return Response({
                'success': False,
                'message': 'Failed to verify email. Please try again.',
                'errors': {'detail': str(e)}
            }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
    
    return Response({
        'success': False,
        'message': 'Invalid verification code.',
        'errors': serializer.errors
    }, status=status.HTTP_400_BAD_REQUEST)

@api_view(['POST'])
@permission_classes([AllowAny])
def resend_verification(request):
    """Resend verification code to user's email"""
    serializer = ResendVerificationSerializer(data=request.data)
    
    if serializer.is_valid():
        try:
            user = CustomUser.objects.get(email=serializer.validated_data['email'])
            AuthenticationService.send_verification_email(user)
            
            return Response({
                'success': True,
                'message': 'Verification code sent to your email address.'
            }, status=status.HTTP_200_OK)
            
        except Exception as e:
            logger.error(f"Resend verification error: {str(e)}")
            return Response({
                'success': False,
                'message': 'Failed to send verification code. Please try again.',
                'errors': {'detail': str(e)}
            }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
    
    return Response({
        'success': False,
        'message': 'Please provide a valid email address.',
        'errors': serializer.errors
    }, status=status.HTTP_400_BAD_REQUEST)

@api_view(['POST'])
@permission_classes([AllowAny])
def google_oauth_admin(request):
    """Handle Google OAuth for admin registration/login"""
    serializer = GoogleOAuthAdminSerializer(data=request.data)
    
    if serializer.is_valid():
        try:
            # Verify Google token
            user_info = AuthenticationService.verify_google_token(
                serializer.validated_data['token']
            )
            
            if not user_info:
                return Response({
                    'success': False,
                    'message': 'Invalid Google token.',
                    'errors': {'token': ['Invalid or expired token']}
                }, status=status.HTTP_400_BAD_REQUEST)
            
            # Handle OAuth admin flow
            user, organization, is_new_user = AuthenticationService.handle_google_oauth_admin(
                user_info,
                serializer.validated_data['organization_name']
            )
            
            # Generate JWT tokens
            refresh = RefreshToken.for_user(user)
            access_token = refresh.access_token
            
            # Update last active timestamp
            from django.utils import timezone
            user.last_active_at = timezone.now()
            user.save()
            
            return Response({
                'success': True,
                'message': 'Google OAuth successful.',
                'is_new_user': is_new_user,
                'tokens': {
                    'access': str(access_token),
                    'refresh': str(refresh)
                },
                'user': UserProfileSerializer(user).data,
                'organization': {
                    'id': organization.id,
                    'name': organization.name,
                    'slug': organization.slug
                }
            }, status=status.HTTP_200_OK)
            
        except Exception as e:
            logger.error(f"Google OAuth admin error: {str(e)}")
            return Response({
                'success': False,
                'message': 'Google OAuth failed. Please try again.',
                'errors': {'detail': str(e)}
            }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
    
    return Response({
        'success': False,
        'message': 'Please correct the errors below.',
        'errors': serializer.errors
    }, status=status.HTTP_400_BAD_REQUEST)

@api_view(['POST'])
@permission_classes([AllowAny])
def google_oauth_user(request):
    """Handle Google OAuth for user registration/login"""
    serializer = GoogleOAuthUserSerializer(data=request.data)
    
    if serializer.is_valid():
        try:
            # Verify Google token
            user_info = AuthenticationService.verify_google_token(
                serializer.validated_data['token']
            )
            
            if not user_info:
                return Response({
                    'success': False,
                    'message': 'Invalid Google token.',
                    'errors': {'token': ['Invalid or expired token']}
                }, status=status.HTTP_400_BAD_REQUEST)
            
            # Handle OAuth user flow
            user, is_new_user = AuthenticationService.handle_google_oauth_user(
                user_info,
                serializer.validated_data.get('invitation_token')
            )
            
            # Generate JWT tokens
            refresh = RefreshToken.for_user(user)
            access_token = refresh.access_token
            
            # Update last active timestamp
            from django.utils import timezone
            user.last_active_at = timezone.now()
            user.save()
            
            return Response({
                'success': True,
                'message': 'Google OAuth successful.',
                'is_new_user': is_new_user,
                'tokens': {
                    'access': str(access_token),
                    'refresh': str(refresh)
                },
                'user': UserProfileSerializer(user).data
            }, status=status.HTTP_200_OK)
            
        except Exception as e:
            logger.error(f"Google OAuth user error: {str(e)}")
            return Response({
                'success': False,
                'message': 'Google OAuth failed. Please try again.',
                'errors': {'detail': str(e)}
            }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
    
    return Response({
        'success': False,
        'message': 'Please correct the errors below.',
        'errors': serializer.errors
    }, status=status.HTTP_400_BAD_REQUEST)

@api_view(['GET'])
@permission_classes([AllowAny])
def google_oauth_config(request):
    """Get Google OAuth configuration for frontend"""
    return Response({
        'client_id': settings.GOOGLE_OAUTH_CLIENT_ID,
        'redirect_uri': request.build_absolute_uri('/api/auth/google/callback/')
    })

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def profile(request):
    """Get current user's profile"""
    serializer = UserProfileSerializer(request.user)
    return Response({
        'success': True,
        'user': serializer.data
    }, status=status.HTTP_200_OK)

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def logout_view(request):
    """Logout user by blacklisting refresh token"""
    try:
        refresh_token = request.data.get('refresh')
        if refresh_token:
            token = RefreshToken(refresh_token)
            token.blacklist()
        
        return Response({
            'success': True,
            'message': 'Logout successful.'
        }, status=status.HTTP_200_OK)
        
    except Exception as e:
        return Response({
            'success': False,
            'message': 'Logout failed.',
            'errors': {'detail': str(e)}
        }, status=status.HTTP_400_BAD_REQUEST)
