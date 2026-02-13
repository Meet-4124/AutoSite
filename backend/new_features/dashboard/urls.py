from django.urls import path
from . import views

urlpatterns = [
    path('sites/<int:website_id>/logs/', views.GuardianLogListView.as_view(), name='guardian-log-list'),
]