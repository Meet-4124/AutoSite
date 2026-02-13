# sentinel/urls.py
from django.urls import path
from . import views

urlpatterns = [
    # The rest of your URLs
    path('crawl/<int:website_id>/', views.start_website_crawl, name='start_crawl'),
    path('alert/<int:log_id>/handle/', views.handle_alert_action, name='handle_alert_action'),
    path('dashboard/<int:website_id>/', views.MonitoredPageDashboardView.as_view(), name='monitored-page-dashboard'),
    path("websites/<int:website_id>/fact-checks/",
        views.WebsiteFactChecks.as_view(),
        name="sentinel_fact_checks"
    ),
]