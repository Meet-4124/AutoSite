# sites/views.py
from rest_framework import status, generics, permissions
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
from django.utils import timezone
from datetime import timedelta
import secrets
from sites.services import send_invitation_email

from .models import Organization, OrganizationMembership, Website, WebsitePermission
from .models import InvitationWebsitePermission, UserInvitation
from .serializers import (
    OrganizationSerializer,
    OrganizationUpdateSerializer,
    MembershipSerializer,
    InviteMemberSerializer,
    WebsiteSerializer,
    WebsiteCreateSerializer,
    WebsiteUpdateSerializer,
    WebsiteVerifySerializer,
    UserInvitationSerializer, 
    InvitationWebsitePermissionSerializer,
    CreateInvitationSerializer,
    PerformanceLogSerializer
)

class IsOrgAdmin(permissions.BasePermission):
    def has_permission(self, request, view):
        org = getattr(request.user, 'owned_organization', None)
        return bool(org)

class IsOrgMember(permissions.BasePermission):
    def has_permission(self, request, view):
        # Check if user owns organization or is a member
        if hasattr(request.user, 'owned_organization'):
            return True
        return OrganizationMembership.objects.filter(user=request.user).exists()
    
    def has_object_permission(self, request, view, obj):
        # Allow if org owner
        if obj.organization.owner == request.user:
            return True
        # Must be a member of the org
        membership = OrganizationMembership.objects.filter(
            organization=obj.organization,
            user=request.user
        ).first()
        if not membership:
            return False
        # Admin/Manager have access to all org websites
        if membership.role in ['admin', 'manager']:
            return True
        # Regular users need explicit website permission
        return WebsitePermission.objects.filter(
            website=obj,
            user=request.user
        ).exists()

@api_view(['GET', 'PUT'])
@permission_classes([permissions.IsAuthenticated, IsOrgAdmin])
def organization_detail(request):
    """Retrieve or update the authenticated admin's organization."""
    org = request.user.owned_organization
    if request.method == 'GET':
        serializer = OrganizationSerializer(org)
        return Response(serializer.data)
    # PUT
    serializer = OrganizationUpdateSerializer(org, data=request.data, partial=True)
    if serializer.is_valid():
        serializer.save()
        return Response(OrganizationSerializer(org).data)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def organization_members(request):
    """List members of the admin's organization."""
    org = request.user.owned_organization
    queryset = OrganizationMembership.objects.filter(organization=org)
    serializer = MembershipSerializer(queryset, many=True)
    return Response(serializer.data)

@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated, IsOrgAdmin])
def invite_member(request):
    """Invite an existing user to the organization."""
    serializer = InviteMemberSerializer(data=request.data)
    if not serializer.is_valid():
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    from authentication.models import CustomUser
    email = serializer.validated_data['email']
    role = serializer.validated_data['role']
    user = CustomUser.objects.get(email=email)
    org = request.user.owned_organization

    # Prevent duplicate membership
    if OrganizationMembership.objects.filter(organization=org, user=user).exists():
        return Response(
            {'detail': 'User is already a member.'},
            status=status.HTTP_400_BAD_REQUEST
        )

    membership = OrganizationMembership.objects.create(
        organization=org,
        user=user,
        role=role,
        invited_by=request.user
    )
    return Response(MembershipSerializer(membership).data, status=status.HTTP_201_CREATED)

@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated, IsOrgAdmin])
def create_invitation(request):
    """Create email or universal invitation."""
    serializer = CreateInvitationSerializer(data=request.data)
    if not serializer.is_valid():
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    data = serializer.validated_data
    org = request.user.owned_organization

    # Validate that all websites exist and belong to the user's organization
    website_ids = [w['website_id'] for w in data['websites']]
    existing_websites = Website.objects.filter(
        id__in=website_ids,
        organization=org
    )
    
    if len(existing_websites) != len(website_ids):
        # Find which websites don't exist or don't belong to the org
        existing_ids = set(existing_websites.values_list('id', flat=True))
        missing_ids = set(website_ids) - existing_ids
        return Response({
            'detail': f'Websites with IDs {list(missing_ids)} do not exist or do not belong to your organization.'
        }, status=status.HTTP_400_BAD_REQUEST)

    # Build invitation object
    token = secrets.token_urlsafe(32)
    print(token)
    expires_at = timezone.now() + timedelta(days=data['expires_in_days'])
    
    try:
        inv = UserInvitation.objects.create(
            organization=org,
            invitation_type=data['invitation_type'],
            email=data.get('email',''),
            title=data.get('title',''),
            invited_by=request.user,
            invitation_token=token,
            default_role=data['default_role'],
            expires_at=expires_at,
            uses_remaining=data['uses']
        )
        if inv.invitation_type == 'email' and inv.email:
            send_invitation_email(inv)
        # Assign website permissions
        for w in data['websites']:
            InvitationWebsitePermission.objects.create(
                invitation=inv,
                website_id=w['website_id'],
                permission_level=w['permission_level']
            )

        # TODO: send invitation email if type=email
        if inv.invitation_type == 'email' and inv.email:
            try:
                send_invitation_email(inv)
            except Exception as email_error:
                print(f"Failed to send invitation email: {email_error}")

        return Response(UserInvitationSerializer(inv).data, status=status.HTTP_201_CREATED)
        
    except Exception as e:
        # If anything goes wrong, clean up the invitation if it was created
        if 'inv' in locals():
            inv.delete()
        return Response({
            'detail': f'Failed to create invitation: {str(e)}'
        }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated, IsOrgMember])
def list_invitations(request):
    """List active invitations for the org."""
    try:
        org = request.user.owned_organization
    except Organization.DoesNotExist:
        org = request.user.organization_memberships.first().organization

    invs = UserInvitation.objects.filter(organization=org)
    return Response(UserInvitationSerializer(invs, many=True).data)

@api_view(['GET'])
@permission_classes([AllowAny])
def accept_invitation(request, token):
    """Accept an invitation link (no authentication)."""
    try:
        inv = UserInvitation.objects.get(invitation_token=token)
    except UserInvitation.DoesNotExist:
        return Response({'detail':'Invalid token.'}, status=status.HTTP_404_NOT_FOUND)

    if inv.is_expired or (inv.uses_remaining==0):
        return Response({'detail':'Invitation expired.'}, status=status.HTTP_400_BAD_REQUEST)

    # Return invitation details to frontend for signup flow
    data = UserInvitationSerializer(inv).data
    return Response(data)

@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def accept_invitation_claim(request, token):
    """Claim an invitation: grant org membership and website permissions to the authenticated user."""
    from .models import UserInvitation, InvitationWebsitePermission
    try:
        inv = UserInvitation.objects.get(invitation_token=token)
    except UserInvitation.DoesNotExist:
        return Response({'detail': 'Invalid token.'}, status=status.HTTP_404_NOT_FOUND)

    # Validate expiry and usage
    if inv.is_expired or (inv.uses_remaining == 0):
        return Response({'detail': 'Invitation expired.'}, status=status.HTTP_400_BAD_REQUEST)

    # For email invitations, ensure the email matches the authenticated user
    if inv.invitation_type == 'email' and inv.email:
        if request.user.email.lower() != inv.email.lower():
            return Response({'detail': 'This invitation is not addressed to your account.'}, status=status.HTTP_403_FORBIDDEN)

    # Create or ensure organization membership
    membership, _ = OrganizationMembership.objects.get_or_create(
        organization=inv.organization,
        user=request.user,
        defaults={
            'role': inv.default_role,
            'invited_by': inv.invited_by,
        }
    )

    # Grant website permissions as specified on the invitation
    granted = []
    level_order = {'read': 1, 'write': 2, 'manage': 3}
    for iwp in InvitationWebsitePermission.objects.filter(invitation=inv).select_related('website'):
        wp, created = WebsitePermission.objects.get_or_create(
            website=iwp.website,
            user=request.user,
            defaults={
                'permission_level': iwp.permission_level,
                'granted_by': inv.invited_by,
            }
        )
        if not created:
            if level_order[iwp.permission_level] > level_order.get(wp.permission_level, 1):
                wp.permission_level = iwp.permission_level
                wp.save(update_fields=['permission_level'])
        granted.append({'website_id': iwp.website.id, 'permission_level': wp.permission_level})

    # Decrement uses if not unlimited
    if inv.uses_remaining > 0:
        inv.uses_remaining -= 1
        inv.save(update_fields=['uses_remaining'])

    from .serializers import WebsiteSerializer, MembershipSerializer
    # Determine accessible websites for this user now
    if (
        (
            hasattr(request.user, 'owned_organization') and 
            request.user.owned_organization == inv.organization
        )
        or OrganizationMembership.objects.filter(
            organization=inv.organization,
            user=request.user,
            role__in=['admin', 'manager']
        ).exists()
    ):
        websites_qs = inv.organization.websites.all()
    else:
        websites_qs = Website.objects.filter(permissions__user=request.user).distinct()

    return Response({
        'success': True,
        'message': 'Invitation accepted. Access has been granted.',
        'membership': MembershipSerializer(membership).data,
        'granted_permissions': granted,
        'websites': WebsiteSerializer(websites_qs, many=True).data,
        'debug_info': {
            'user_id': request.user.id,
            'user_email': request.user.email,
            'organization_id': inv.organization.id,
            'organization_name': inv.organization.name,
            'membership_role': membership.role,
            'total_websites_in_org': inv.organization.websites.count(),
            'websites_with_permissions': len(granted),
            'websites_returned': websites_qs.count()
        }
    })

class WebsiteListCreateView(generics.ListCreateAPIView):
    serializer_class = WebsiteSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        # Owners see all org websites; members see depending on role; regular users see permitted websites
        try:
            org = self.request.user.owned_organization
            return Website.objects.filter(organization=org)
        except Organization.DoesNotExist:
            membership = OrganizationMembership.objects.filter(user=self.request.user).first()
            if not membership:
                return Website.objects.none()
            if membership.role in ['admin', 'manager']:
                return Website.objects.filter(organization=membership.organization)
            # For regular users, show websites they have explicit permissions for
            return Website.objects.filter(permissions__user=self.request.user).distinct()
    
    def get_serializer_class(self):
        return WebsiteCreateSerializer if self.request.method == 'POST' else WebsiteSerializer
    
    def perform_create(self, serializer):
        # Check if user is admin or owner
        is_admin = False
        try:
            org = self.request.user.owned_organization
            is_admin = True  # Owner can create websites
        except Organization.DoesNotExist:
            membership = OrganizationMembership.objects.filter(user=self.request.user).first()
            if membership and membership.role == 'admin':
                is_admin = True
        
        if not is_admin:
            raise PermissionError('Only administrators can create websites')
        
        serializer.save()

class WebsiteRetrieveUpdateDestroyView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = WebsiteSerializer
    permission_classes = [permissions.IsAuthenticated, IsOrgMember]
    lookup_url_kwarg = 'website_id'
    queryset = Website.objects.all()
    
    def get_serializer_class(self):
        if self.request.method in ['PUT', 'PATCH']:
            return WebsiteUpdateSerializer
        return WebsiteSerializer
    
    def update(self, request, *args, **kwargs):
        """Override update to check admin permissions"""
        website = self.get_object()
        
        # Check if user is admin or owner
        is_admin = False
        try:
            if website.organization.owner == request.user:
                is_admin = True
            else:
                membership = OrganizationMembership.objects.filter(
                    organization=website.organization,
                    user=request.user,
                    role='admin'
                ).exists()
                is_admin = membership
        except:
            pass
        
        if not is_admin:
            return Response(
                {'detail': 'Only administrators can update websites'}, 
                status=status.HTTP_403_FORBIDDEN
            )
        
        return super().update(request, *args, **kwargs)
    
    def destroy(self, request, *args, **kwargs):
        """Override destroy to check admin permissions"""
        website = self.get_object()
        
        # Check if user is admin or owner
        is_admin = False
        try:
            if website.organization.owner == request.user:
                is_admin = True
            else:
                membership = OrganizationMembership.objects.filter(
                    organization=website.organization,
                    user=request.user,
                    role='admin'
                ).exists()
                is_admin = membership
        except:
            pass
        
        if not is_admin:
            return Response(
                {'detail': 'Only administrators can delete websites'}, 
                status=status.HTTP_403_FORBIDDEN
            )
        
        return super().destroy(request, *args, **kwargs)

@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def verify_website(request, website_id):
    """Verify a website using its verification token"""
    website = generics.get_object_or_404(Website, id=website_id)
    # Must belong to org owner or manager
    if not (website.organization.owner == request.user or
            OrganizationMembership.objects.filter(
                organization=website.organization,
                user=request.user,
                role__in=['admin','manager']
            ).exists()):
        return Response({'detail': 'Permission denied'}, status=status.HTTP_403_FORBIDDEN)

    serializer = WebsiteVerifySerializer(data=request.data)
    if not serializer.is_valid():
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    if serializer.validated_data['token'] != website.verification_token:
        return Response({'detail': 'Invalid verification token'}, status=status.HTTP_400_BAD_REQUEST)

    website.is_verified = True
    website.save(update_fields=['is_verified'])
    return Response(WebsiteSerializer(website).data)

class WebsitePerformanceView(generics.ListAPIView):
    serializer_class = PerformanceLogSerializer
    permission_classes = [permissions.IsAuthenticated, IsOrgMember]

    def get_queryset(self):
        website = generics.get_object_or_404(
            Website, id=self.kwargs['website_id']
        )
        self.check_object_permissions(self.request, website)
        days = int(self.request.query_params.get("days", 30))
        since = timezone.now() - timedelta(days=days)
        return website.perf_logs.filter(run_at__gte=since)

class MyWebsitesView(generics.ListAPIView):
    """List websites the authenticated user is allowed to access."""
    serializer_class = WebsiteSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        # Owner or admin/manager: all org websites; regular users: those with explicit permission
        try:
            org = self.request.user.owned_organization
            return Website.objects.filter(organization=org)
        except Organization.DoesNotExist:
            membership = OrganizationMembership.objects.filter(user=self.request.user).first()
            if not membership:
                return Website.objects.none()
            if membership.role in ['admin', 'manager']:
                return Website.objects.filter(organization=membership.organization)
            # For regular users, show websites they have explicit permissions for
            return Website.objects.filter(permissions__user=self.request.user).distinct()

@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def debug_user_permissions(request):
    """Debug endpoint to check user's organization membership and website permissions."""
    try:
        org = request.user.owned_organization
        org_type = "owner"
    except Organization.DoesNotExist:
        membership = OrganizationMembership.objects.filter(user=request.user).first()
        if membership:
            org = membership.organization
            org_type = f"member ({membership.role})"
        else:
            org = None
            org_type = "no organization"
    
    website_permissions = []
    if org:
        website_permissions = WebsitePermission.objects.filter(
            user=request.user
        ).select_related('website').values(
            'website__id', 'website__name', 'permission_level'
        )
    
    return Response({
        'user_id': request.user.id,
        'user_email': request.user.email,
        'organization': {
            'id': org.id if org else None,
            'name': org.name if org else None,
            'type': org_type
        },
        'website_permissions': list(website_permissions),
        'total_websites_in_org': org.websites.count() if org else 0,
        'websites_with_permissions': len(website_permissions)
    })