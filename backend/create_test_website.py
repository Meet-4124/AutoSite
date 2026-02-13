#!/usr/bin/env python
"""
Script to create a test website if none exist.
Run this if you need to create a website for testing the invitation API.
"""
import os
import sys
import django

# Add the backend directory to Python path
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

# Set up Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'main.settings')
django.setup()

from sites.models import Website, Organization
from authentication.models import CustomUser

def create_test_website():
    print("=== Creating Test Website ===\n")
    
    # Check if any websites exist
    if Website.objects.exists():
        print("Websites already exist in database.")
        return
    
    # Check if any organizations exist
    if not Organization.objects.exists():
        print("No organizations found. You need to create an organization first.")
        print("Please register an admin user first to create an organization.")
        return
    
    # Get the first organization
    org = Organization.objects.first()
    print(f"Using organization: {org.name}")
    
    # Create a test website
    website = Website.objects.create(
        organization=org,
        name="Test Website",
        url="https://example.com",
        description="A test website for development purposes",
        cms_platform="wordpress"
    )
    
    print(f"Created test website:")
    print(f"ID: {website.id}")
    print(f"Name: {website.name}")
    print(f"URL: {website.url}")
    print(f"Organization: {website.organization.name}")
    print(f"Verification Token: {website.verification_token}")
    
    # Create a second test website
    website2 = Website.objects.create(
        organization=org,
        name="Test Website 2",
        url="https://example2.com",
        description="Another test website for development purposes",
        cms_platform="wordpress"
    )
    
    print(f"\nCreated second test website:")
    print(f"ID: {website2.id}")
    print(f"Name: {website2.name}")
    print(f"URL: {website2.url}")
    print(f"Organization: {website2.organization.name}")
    print(f"Verification Token: {website2.verification_token}")
    
    print(f"\nNow you can use website IDs {website.id} and {website2.id} in your API calls!")

if __name__ == "__main__":
    create_test_website()
