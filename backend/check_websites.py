#!/usr/bin/env python
"""
Simple script to check what websites exist in the database.
Run this to see what website IDs you can use in your API call.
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

def check_websites():
    print("=== Website Database Check ===\n")
    
    # Check all websites
    websites = Website.objects.all()
    print(f"Total websites in database: {websites.count()}")
    
    if websites.exists():
        print("\nWebsite Details:")
        print("-" * 80)
        for website in websites:
            print(f"ID: {website.id}")
            print(f"Name: {website.name}")
            print(f"URL: {website.url}")
            print(f"Organization: {website.organization.name}")
            print(f"Verified: {website.is_verified}")
            print("-" * 80)
    else:
        print("\nNo websites found in database!")
        print("You need to create some websites first.")
    
    # Check organizations
    print(f"\nTotal organizations: {Organization.objects.count()}")
    for org in Organization.objects.all():
        print(f"- {org.name} (Owner: {org.owner.email})")
    
    # Check users
    print(f"\nTotal users: {CustomUser.objects.count()}")
    for user in CustomUser.objects.all():
        print(f"- {user.email} (Verified: {user.is_verified})")

if __name__ == "__main__":
    check_websites()
