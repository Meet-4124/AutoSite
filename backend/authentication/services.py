# authentication/services.py
from django.core.mail import send_mail
from django.utils import timezone
from django.conf import settings
from google.auth.transport import requests as google_requests
from google.oauth2 import id_token
from datetime import timedelta
from .models import CustomUser, EmailVerificationCode
from sites.models import Organization, OrganizationMembership
import logging

logger = logging.getLogger(__name__)

class AuthenticationService:
    
    @staticmethod
    def create_admin_user(validated_data):
        """Create a new admin user with organization"""
        try:
            # Create user
            user = CustomUser.objects.create_user(
                username=validated_data['email'],  # Use email as username
                email=validated_data['email'],
                password=validated_data['password'],
                full_name=validated_data['full_name'],
                is_verified=False  # Will be verified via email
            )
            
            # Create organization
            organization = Organization.objects.create(
                name=validated_data['organization_name'],
                owner=user
            )
            
            # Create admin membership
            OrganizationMembership.objects.create(
                organization=organization,
                user=user,
                role='admin',
                invited_by=user  # Self-invited
            )
            
            # Send verification email
            AuthenticationService.send_verification_email(user)
            
            return user, organization
            
        except Exception as e:
            logger.error(f"Error creating admin user: {str(e)}")
            # Clean up if something goes wrong
            if 'user' in locals():
                user.delete()
            raise e
    
    @staticmethod
    def create_regular_user(validated_data):
        """Create a new regular user (via invitation)"""
        user = CustomUser.objects.create_user(
            username=validated_data['email'],
            email=validated_data['email'],
            password=validated_data['password'],
            full_name=validated_data['full_name'],
            is_verified=False
        )
        
        # Send verification email
        AuthenticationService.send_verification_email(user)
        
        return user
    
    @staticmethod
    def send_verification_email(user):
        """Send verification code to user's email"""
        # Invalidate any existing unused codes
        EmailVerificationCode.objects.filter(
            user=user,
            is_used=False
        ).update(is_used=True)
        
        # Generate new code
        code = EmailVerificationCode.generate_code()
        expires_at = timezone.now() + timedelta(minutes=15)  # 15 minutes expiry
        
        EmailVerificationCode.objects.create(
            user=user,
            code=code,
            expires_at=expires_at
        )
        
        # Send email
        subject = 'AutoSiteAI - Verify Your Email Address'
        message = f'''
        Hi {user.full_name},
        
        Welcome to AutoSiteAI! Please use the following code to verify your email address:
        
        Verification Code: {code}
        
        This code will expire in 15 minutes.
        
        If you didn't create an account with AutoSiteAI, please ignore this email.
        
        Best regards,
        The AutoSiteAI Team
        '''
        print(f'verification code : {code}')
        try:
            send_mail(
                subject,
                message,
                settings.DEFAULT_FROM_EMAIL,
                [user.email],
                fail_silently=False,
            )
            logger.info(f"Verification email sent to {user.email}")
        except Exception as e:
            logger.error(f"Failed to send verification email to {user.email}: {str(e)}")
            
            # For development, log the verification code to console
            if settings.EMAIL_BACKEND == 'django.core.mail.backends.console.EmailBackend':
                print(f"\n{'='*50}")
                print(f"EMAIL VERIFICATION CODE FOR {user.email}: {code}")
                print(f"Code expires at: {expires_at}")
                print(f"{'='*50}\n")
                logger.info(f"Verification code logged to console for {user.email}: {code}")
            else:
                # In production, re-raise the error
                raise e
    
    @staticmethod
    def verify_email(user, verification_code):
        """Verify user's email with the provided code"""
        # Mark the code as used
        verification_code.is_used = True
        verification_code.save()
        
        # Mark user as verified
        user.is_verified = True
        user.save()
        
        logger.info(f"Email verified for user: {user.email}")
        return True

    @staticmethod
    def verify_google_token(token):
        """Verify Google OAuth token and return user info"""
        try:
            # Verify the token
            idinfo = id_token.verify_oauth2_token(
                token,
                google_requests.Request(),
                settings.GOOGLE_OAUTH_CLIENT_ID
            )
            
            # Verify the issuer
            if idinfo['iss'] not in ['accounts.google.com', 'https://accounts.google.com']:
                raise ValueError('Wrong issuer.')
            
            # Extract user information
            user_info = {
                'google_id': idinfo['sub'],
                'email': idinfo['email'],
                'full_name': idinfo.get('name', ''),
                'profile_picture': idinfo.get('picture', ''),
                'email_verified': idinfo.get('email_verified', False)
            }
            
            return user_info
            
        except ValueError as e:
            logger.error(f"Invalid Google token: {str(e)}")
            return None
    
    @staticmethod
    def handle_google_oauth_admin(user_info, organization_name):
        """Handle Google OAuth for admin registration"""
        try:
            # Check if user already exists
            user = CustomUser.objects.filter(email=user_info['email']).first()
            
            if user:
                # Update OAuth info if user exists
                user.oauth_provider = 'google'
                user.oauth_id = user_info['google_id']
                if not user.profile_picture and user_info['profile_picture']:
                    user.profile_picture = user_info['profile_picture']
                
                # Mark as verified if Google email is verified
                if user_info['email_verified'] and not user.is_verified:
                    user.is_verified = True
                
                user.save()
                
                # Check if user already has an organization
                if hasattr(user, 'owned_organization'):
                    organization = user.owned_organization
                else:
                    # Create organization for existing user
                    organization = Organization.objects.create(
                        name=organization_name,
                        owner=user
                    )
                    
                    OrganizationMembership.objects.create(
                        organization=organization,
                        user=user,
                        role='admin',
                        invited_by=user
                    )
                
                return user, organization, False  # False = not newly created
            
            else:
                # Create new user
                user = CustomUser.objects.create_user(
                    username=user_info['email'],
                    email=user_info['email'],
                    full_name=user_info['full_name'],
                    oauth_provider='google',
                    oauth_id=user_info['google_id'],
                    profile_picture=user_info['profile_picture'],
                    is_verified=user_info['email_verified']  # Trust Google verification
                )
                
                # Create organization
                organization = Organization.objects.create(
                    name=organization_name,
                    owner=user
                )
                
                # Create admin membership
                OrganizationMembership.objects.create(
                    organization=organization,
                    user=user,
                    role='admin',
                    invited_by=user
                )
                
                return user, organization, True  # True = newly created
                
        except Exception as e:
            logger.error(f"Error handling Google OAuth admin: {str(e)}")
            raise e
    
    @staticmethod
    def handle_google_oauth_user(user_info, invitation_token=None):
        """Handle Google OAuth for regular user registration/login"""
        try:
            # Check if user already exists
            user = CustomUser.objects.filter(email=user_info['email']).first()
            
            if user:
                # Update OAuth info if user exists
                user.oauth_provider = 'google'
                user.oauth_id = user_info['google_id']
                if not user.profile_picture and user_info['profile_picture']:
                    user.profile_picture = user_info['profile_picture']
                
                # Mark as verified if Google email is verified
                if user_info['email_verified'] and not user.is_verified:
                    user.is_verified = True
                
                user.save()
                
                return user, False  # False = not newly created
            
            else:
                # Create new user
                user = CustomUser.objects.create_user(
                    username=user_info['email'],
                    email=user_info['email'],
                    full_name=user_info['full_name'],
                    oauth_provider='google',
                    oauth_id=user_info['google_id'],
                    profile_picture=user_info['profile_picture'],
                    is_verified=user_info['email_verified']
                )
                
                # TODO: Handle invitation token if provided
                # if invitation_token:
                #     process_invitation_acceptance(user, invitation_token)
                
                return user, True  # True = newly created
                
        except Exception as e:
            logger.error(f"Error handling Google OAuth user: {str(e)}")
            raise e
