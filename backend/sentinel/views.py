from rest_framework import generics, permissions, viewsets, status
from rest_framework.decorators import action, api_view, permission_classes
from rest_framework.response import Response
from rest_framework.generics import ListAPIView, UpdateAPIView, RetrieveAPIView
from sentinel.serializers import FactCheckSerializer, WebsiteSerializer, ExternalScriptLogSerializer, WebsiteWordCountLogSerializer, MonitoredPageDashboardSerializer
from sites.models import Website
from sentinel.models import FactCheck, ExternalScriptLog, WebsiteWordCountLog, MonitoredPage
from .tasks import fact_check_page, run_full_website_scan
from sites.views import IsOrgMember   # already defined
from dashboard.models import GuardianLogEntry
import asyncio
import threading
import concurrent.futures

class WebsiteFactChecks(generics.ListAPIView):
    serializer_class   = FactCheckSerializer
    permission_classes = [permissions.IsAuthenticated, IsOrgMember]

    def get_queryset(self):
        w = generics.get_object_or_404(Website, id=self.kwargs["website_id"])
        self.check_object_permissions(self.request, w)
        return w.fact_checks.all()

class FactCheckViewSet(viewsets.ViewSet):
    permission_classes = [permissions.IsAuthenticated, IsOrgMember]

    @action(detail=True, methods=['post'])
    def run_fact_check(self, request, pk=None):
        website = generics.get_object_or_404(Website, id=pk)
        self.check_object_permissions(request, website)
        fact_check_page.delay(website.id)
        return Response({'status': 'Fact-checking initiated'}, status=status.HTTP_202_ACCEPTED)

# New views for enhanced sentinel functionality
class WebsiteListView(ListAPIView):
    serializer_class = WebsiteSerializer
    permission_classes = [permissions.IsAuthenticated, IsOrgMember]

    def get_queryset(self):
        return Website.objects.filter(organization__owner=self.request.user)

class ExternalScriptLogListView(ListAPIView):
    serializer_class = ExternalScriptLogSerializer
    permission_classes = [permissions.IsAuthenticated, IsOrgMember]
    
    def get_queryset(self):
        website_id = self.kwargs['website_id']
        return ExternalScriptLog.objects.filter(
            website__id=website_id, 
            website__organization__owner=self.request.user, 
            status='new_detected'
        ).order_by('-detected_at')

class ExternalScriptLogUpdateView(UpdateAPIView):
    serializer_class = ExternalScriptLogSerializer
    permission_classes = [permissions.IsAuthenticated, IsOrgMember]
    lookup_field = 'pk'
    
    def get_queryset(self):
        return ExternalScriptLog.objects.filter(website__organization__owner=self.request.user)

class WebsiteWordCountLogView(ListAPIView):
    serializer_class = WebsiteWordCountLogSerializer
    permission_classes = [permissions.IsAuthenticated, IsOrgMember]
    
    def get_queryset(self):
        website_id = self.kwargs['website_id']
        return WebsiteWordCountLog.objects.filter(
            website__id=website_id, 
            website__organization__owner=self.request.user
        )[:1]

# --- NEW: Enhanced views from new_features ---

@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated, IsOrgMember])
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
    permission_classes = [permissions.IsAuthenticated, IsOrgMember]
    
    def get_object(self):
        website_id = self.kwargs['website_id']
        website = generics.get_object_or_404(Website, id=website_id)
        self.check_object_permissions(self.request, website)
        
        # Get or create the monitored page for this website
        monitored_page, created = MonitoredPage.objects.get_or_create(
            website=website,
            page_url=website.url,
            defaults={
                'sentinel_data': {},
                'integrity_data': {},
                'vitals_data': {}
            }
        )
        return monitored_page

# Background task wrapper - Fixed to properly handle async context
def run_scan_in_thread(website_id):
    """
    This synchronous wrapper properly handles the asyncio event loop 
    to run your async scan function correctly.
    """
    try:
        # Create a new event loop for this thread
        loop = asyncio.new_event_loop()
        asyncio.set_event_loop(loop)
        
        try:
            # Run the async function
            loop.run_until_complete(run_full_website_scan(website_id))
        finally:
            # Clean up the loop
            loop.close()
    except Exception as e:
        print(f"Error in scan thread: {e}")

@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated, IsOrgMember])
def start_website_crawl(request, website_id):
    """
    This is your API view. It uses the wrapper function as the
    target for the background thread.
    """
    try:
        if not Website.objects.filter(id=website_id, organization__owner=request.user).exists():
            return Response({'error': 'Permission denied.'}, status=status.HTTP_403_FORBIDDEN)
        
        # Use the synchronous wrapper as the thread's target
        thread = threading.Thread(target=run_scan_in_thread, args=(website_id,))
        thread.daemon = True  # Make thread daemon so it doesn't block shutdown
        thread.start()
        
        return Response({
            'status': 'Crawl successfully initiated in the background.',
            'website_id': website_id,
            'message': 'Check logs for detailed output'
        }, status=status.HTTP_202_ACCEPTED)
    except Exception as e:
        return Response({
            'error': f'Failed to start crawl: {str(e)}'
        }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated, IsOrgMember])
def test_scan_debug(request, website_id):
    """
    Debug endpoint to test the scanning functionality.
    """
    try:
        website = generics.get_object_or_404(Website, id=website_id)
        self.check_object_permissions(request, website)
        
        return Response({
            'website_id': website_id,
            'website_name': website.name,
            'status': 'Debug endpoint accessible'
        }, status=status.HTTP_200_OK)
    except Exception as e:
        return Response({
            'error': f'Debug test failed: {str(e)}'
        }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
