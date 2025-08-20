# dashboard/urls.py
from django.urls import path
from .views import dashboard_overview

app_name = 'dashboard'

urlpatterns = [
    path('overview/', dashboard_overview, name='overview'),
]
