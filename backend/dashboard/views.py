# dashboard/views.py
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.generics import ListAPIView
from rest_framework.response import Response
from sites.models import Organization, OrganizationMembership, Website
from dashboard.models import GuardianLogEntry
from .serializers import DashboardSerializer, GuardianLogEntrySerializer
from rest_framework import status

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def dashboard_overview(request):
    """Return basic dashboard stats for admin/manager."""
    # Determine organization
    try:
        org = request.user.owned_organization
    except Organization.DoesNotExist:
        # For managers, find the membership
        membership = OrganizationMembership.objects.filter(user=request.user).first()
        if not membership:
            return Response({'detail': 'Not part of any organization.'},
                            status=status.HTTP_403_FORBIDDEN)
        org = membership.organization
    
    # Permissions: must be admin or manager
    if not (org.owner == request.user or
            OrganizationMembership.objects.filter(
                organization=org, user=request.user,
                role__in=['admin', 'manager']
            ).exists()):
        return Response({'detail': 'Permission denied.'},
                        status=status.HTTP_403_FORBIDDEN)

    # Stats
    total_websites = Website.objects.filter(organization=org).count()
    unverified_websites = Website.objects.filter(
        organization=org, is_verified=False
    ).count()
    total_members = OrganizationMembership.objects.filter(organization=org).count()

    # Recent activities
    logs = GuardianLogEntry.objects.filter(website__organization=org).order_by('-created_at')[:10]
    recent_activities = [
        {
            'id': log.id,
            'log_type': log.log_type,
            'message': log.message,
            'timestamp': log.created_at
        }
        for log in logs
    ]

    data = {
        'total_websites': total_websites,
        'unverified_websites': unverified_websites,
        'total_members': total_members,
        'recent_activities': recent_activities
    }

    serializer = DashboardSerializer(data)
    return Response(serializer.data)

class GuardianLogListView(ListAPIView):
    serializer_class = GuardianLogEntrySerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        website_id = self.kwargs['website_id']
        return GuardianLogEntry.objects.filter(website__id=website_id, website__organization__owner=self.request.user)
