# authentication/urls.py
from django.urls import path
from rest_framework_simplejwt.views import TokenRefreshView
from . import views

app_name = 'authentication'

urlpatterns = [
    # Registration
    path('register/admin/', views.admin_register, name='admin_register'),
    path('register/user/', views.user_register, name='user_register'),

    # Google OAuth
    path('google/admin/', views.google_oauth_admin, name='google_oauth_admin'),
    path('google/user/', views.google_oauth_user, name='google_oauth_user'),
    path('google/config/', views.google_oauth_config, name='google_oauth_config'),
    
    # Login/Logout
    path('login/', views.login_view, name='login'),
    path('logout/', views.logout_view, name='logout'),
    
    # Email verification
    path('verify-email/', views.verify_email, name='verify_email'),
    path('resend-verification/', views.resend_verification, name='resend_verification'),
    
    # Profile
    path('profile/', views.profile, name='profile'),
    
    # JWT Token refresh
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
]
