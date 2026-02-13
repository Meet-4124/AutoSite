#!/usr/bin/env python
"""
Simple script to test if Celery can start properly.
Run this to check if there are any import or configuration issues.
"""
import os
import sys
import django

# Add the backend directory to Python path
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

# Set up Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'main.settings')
django.setup()

def test_celery_imports():
    """Test if all Celery-related imports work"""
    print("=== Testing Celery Imports ===\n")
    
    try:
        from main.celery import celery_app
        print("✓ Successfully imported celery_app")
        
        # Test if tasks can be discovered
        print("✓ Celery app created successfully")
        print(f"  - App name: {celery_app.main}")
        print(f"  - Broker URL: {celery_app.conf.broker_url}")
        print(f"  - Result Backend: {celery_app.conf.result_backend}")
        
        # Test if tasks are discovered
        tasks = list(celery_app.tasks.keys())
        print(f"  - Discovered tasks: {len(tasks)}")
        for task_name in tasks:
            if not task_name.startswith('celery.'):
                print(f"    - {task_name}")
        
        return True
        
    except Exception as e:
        print(f"✗ Error importing Celery: {str(e)}")
        import traceback
        traceback.print_exc()
        return False

def test_task_imports():
    """Test if task files can be imported"""
    print("\n=== Testing Task Imports ===\n")
    
    try:
        from sites.tasks import run_lighthouse_audit
        print("✓ Successfully imported run_lighthouse_audit task")
        return True
    except Exception as e:
        print(f"✗ Error importing tasks: {str(e)}")
        import traceback
        traceback.print_exc()
        return False

if __name__ == "__main__":
    print("Testing Celery configuration...\n")
    
    success = True
    success &= test_celery_imports()
    success &= test_task_imports()
    
    if success:
        print("\n✓ All tests passed! Celery should work properly.")
        print("\nYou can now run:")
        print("  celery -A main worker -l info")
    else:
        print("\n✗ Some tests failed. Please fix the issues above.")
