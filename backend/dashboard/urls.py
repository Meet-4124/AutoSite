# dashboard/urls.py
from django.urls import path
from .views import dashboard_overview, GuardianLogListView

app_name = 'dashboard'

urlpatterns = [
    path('overview/', dashboard_overview, name='overview'),
    path('websites/<int:website_id>/logs/', GuardianLogListView.as_view(), name='guardian-logs'),
]
