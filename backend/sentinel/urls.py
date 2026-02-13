from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    WebsiteFactChecks, FactCheckViewSet, WebsiteListView, 
    ExternalScriptLogListView, ExternalScriptLogUpdateView, 
    WebsiteWordCountLogView, start_website_crawl, test_scan_debug,
    MonitoredPageDashboardView, handle_alert_action
)

router = DefaultRouter()
router.register(r'websites', FactCheckViewSet, basename='factcheck')

urlpatterns = [
    # Existing endpoints
    path('websites/<int:website_id>/fact-checks/', WebsiteFactChecks.as_view()),
    path('websites/', WebsiteListView.as_view(), name='website-list'),
    path('websites/<int:website_id>/external-scripts/', ExternalScriptLogListView.as_view(), name='external-scripts'),
    path('external-scripts/<int:pk>/', ExternalScriptLogUpdateView.as_view(), name='external-script-update'),
    path('websites/<int:website_id>/word-counts/', WebsiteWordCountLogView.as_view(), name='word-counts'),
    path('websites/<int:website_id>/crawl/', start_website_crawl, name='start-crawl'),
    path('websites/<int:website_id>/debug-scan/', test_scan_debug, name='debug-scan'),
    
    # New enhanced endpoints from new_features
    path('dashboard/<int:website_id>/', MonitoredPageDashboardView.as_view(), name='monitored-page-dashboard'),
    path('alert/<int:log_id>/handle/', handle_alert_action, name='handle_alert_action'),
    
    # Router URLs
    path('', include(router.urls)),
]
