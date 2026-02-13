# sites/urls.py
from django.urls import path
from . import views

app_name = 'sites'

urlpatterns = [
    #orgnaisation
    path('organization/', views.organization_detail, name='organization_detail'),
    path('organization/members/', views.organization_members, name='organization_members'),
    path('organization/invitations/', views.create_invitation, name='create_invitation'),
    path('organization/invitations/list/', views.list_invitations, name='list_invitations'),
    path('invitations/accept/<str:token>/', views.accept_invitation, name='accept_invitation'),
    path('invitations/accept/<str:token>/claim/', views.accept_invitation_claim, name='accept_invitation_claim'),
    
    # Website CRUD
    path('websites/', 
         views.WebsiteListCreateView.as_view(), 
         name='website_list_create'),
    path('websites/mine/',
         views.MyWebsitesView.as_view(),
         name='my_websites'),
    path('websites/<int:website_id>/', 
         views.WebsiteRetrieveUpdateDestroyView.as_view(), 
         name='website_detail'),
    path('websites/<int:website_id>/verify/', 
         views.verify_website, 
         name='website_verify'),
     path(
        'websites/<int:website_id>/performance/',
        views.WebsitePerformanceView.as_view(),
        name='website_performance',
    ),
    path('debug/permissions/', views.debug_user_permissions, name='debug_user_permissions'),
]
