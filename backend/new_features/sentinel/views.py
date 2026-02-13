# In your sentinel/views.py file

from rest_framework.generics import ListAPIView, RetrieveAPIView
from rest_framework.permissions import IsAuthenticated
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework import status
from django.db.models import Q
import asyncio
import threading
from .models import Website, MonitoredPage, ExternalScriptLog, WebsiteWordCountLog
from .serializers import  MonitoredPageDashboardSerializer
from .tasks import run_full_website_scan
from dashboard.models import GuardianLogEntry
from rest_framework import generics
from sentinel.serializers import FactCheckSerializer
from sentinel.models import FactCheck


class WebsiteFactChecks(generics.ListAPIView):
    serializer_class   = FactCheckSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        w = generics.get_object_or_404(Website, id=self.kwargs["website_id"])
        self.check_object_permissions(self.request, w)
        return w.fact_checks.all()

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def handle_alert_action(request, log_id):
    """
    Handles user actions ('approve' or 'ignore') on a GuardianLogEntry alert.
    """
    action = request.data.get('action')
    try:
        alert = GuardianLogEntry.objects.get(id=log_id)
        if alert.website.owner != request.user and request.user not in alert.website.user_list.all():
            return Response({'error': 'Permission denied.'}, status=status.HTTP_403_FORBIDDEN)

        monitored_page = MonitoredPage.objects.get(website=alert.website, page_url=alert.website.url)
        
        latest_scan_log = WebsiteWordCountLog.objects.filter(website=alert.website).order_by('-detected_at').first()

        if action == 'approve':
            if alert.alert_type == 'WORD_COUNT':
                monitored_page.sentinel_data['word_count'] = latest_scan_log.current_word_count
                monitored_page.save()
                if alert.related_object:
                    alert.related_object.status = 'accepted'
                    alert.related_object.save()

            elif alert.alert_type == 'EXTERNAL_SCRIPT':
                script_log = alert.related_object
                script_log.status = 'approved'
                script_log.save()
                current_scripts = set(monitored_page.sentinel_data.get('external_scripts', []))
                if script_log.change_type == 'added':
                    current_scripts.add(script_log.script_url)
                elif script_log.change_type == 'removed' and script_log.script_url in current_scripts:
                    current_scripts.remove(script_log.script_url)
                monitored_page.sentinel_data['external_scripts'] = list(current_scripts)
                monitored_page.save()

            elif alert.alert_type == 'INLINE_SCRIPT':
                if latest_scan_log and latest_scan_log.inline_script_hashes:
                   monitored_page.sentinel_data['inline_script_hashes'] = list(latest_scan_log.inline_script_hashes.get('hashes',[]))
                   monitored_page.save()

            alert.delete()
            return Response({'status': 'Change approved and baseline updated.'}, status=status.HTTP_200_OK)

        elif action == 'ignore':
            if alert.related_object:
                script_log = alert.related_object
                script_log.status = 'ignored'
                script_log.save()
            alert.delete()
            return Response({'status': 'Alert ignored.'}, status=status.HTTP_200_OK)

        else:
            return Response({'error': 'Invalid action.'}, status=status.HTTP_400_BAD_REQUEST)

    except GuardianLogEntry.DoesNotExist:
        return Response({'error': 'Alert log not found.'}, status=status.HTTP_404_NOT_FOUND)
    except MonitoredPage.DoesNotExist:
        return Response({'error': 'Monitored page not found.'}, status=status.HTTP_404_NOT_FOUND)
    except WebsiteWordCountLog.DoesNotExist:
        if action == 'approve' and alert.alert_type == 'INLINE_SCRIPT':
             pass
        alert.delete()
        return Response({'status': 'Change action handled.'}, status=status.HTTP_200_OK)

class MonitoredPageDashboardView(RetrieveAPIView):
    """
    API endpoint that provides all the necessary data for the main dashboard view,
    including sentinel data and integrity counts/lists.
    """
    serializer_class = MonitoredPageDashboardSerializer
    permission_classes = [IsAuthenticated]
    
    def get_object(self):
        website_id = self.kwargs['website_id']
        website = Website.objects.get(
            Q(id=website_id),
            Q(owner=self.request.user) | Q(user_list=self.request.user)
        )
        # This will now fetch the page, OR create an empty one if it's the first visit.
        # The 'created' variable is ignored here, we just need the object.
        monitored_page, created = MonitoredPage.objects.get_or_create(
            website=website, 
            page_url=website.url
        )
        return monitored_page

    def get_queryset(self):
        # Helper to ensure we are only dealing with the user's websites
        return Website.objects.filter(owner=self.request.user)


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def start_website_crawl(request, website_id):
    """
    API endpoint that initiates a website scan in the background using Celery.
    """
    try:
        # Check if the user owns the website or is on its user_list
        if not Website.objects.filter(Q(id=website_id), Q(owner=request.user) | Q(user_list=request.user)).exists():
            return Response({'error': 'Permission denied.'}, status=status.HTTP_403_FORBIDDEN)
        
        # Send the task to Celery
        run_full_website_scan.delay(website_id)
        
        return Response({'status': 'Crawl successfully initiated in the background.'}, status=status.HTTP_202_ACCEPTED)
    except Exception as e:
        return Response({'error': f'Failed to start crawl: {str(e)}'}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)