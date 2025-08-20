import os
from celery import Celery

# Set the default Django settings module for the 'celery' program.
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'main.settings')

# Create the Celery app
celery_app = Celery('main', backend='redis://localhost:6379/0', broker='redis://localhost:6379/0')

# Using a string here means the worker doesn't have to serialize
# the configuration object to child processes.
celery_app.config_from_object('django.conf:settings', namespace='CELERY')

# Explicitly set broker URL to ensure Redis is used
# Uncomment this section if you want to use Redis instead of in-memory
# celery_app.conf.update(
#     broker_url='redis://localhost:6379/0',
#     result_backend='redis://localhost:6379/0',
#     task_serializer='json',
#     accept_content=['json'],
#     result_serializer='json',
#     timezone='UTC',
#     enable_utc=True,
#     broker_transport_options={
#         'visibility_timeout': 3600,
#     },
# )

# Alternative Redis configuration with explicit transport
# Uncomment this if the above Redis config doesn't work
celery_app.conf.update(
    broker_transport='redis',
    broker_host='localhost',
    broker_port=6379,
    broker_db=0,
    result_backend='redis://localhost:6379/0',
    task_serializer='json',
    accept_content=['json'],
    result_serializer='json',
    timezone='UTC',
    enable_utc=True,
)

# For development, use in-memory broker if Redis is not available
# Uncomment the lines below to use in-memory broker instead of Redis
# celery_app.conf.update(
#     broker_url='memory://',
#     result_backend='rpc://',
#     task_always_eager=True,  # Execute tasks synchronously in development
#     task_eager_propagates=True,
# )

# Load task modules from all registered Django apps.
celery_app.autodiscover_tasks()

@celery_app.task(bind=True, ignore_result=True)
def debug_task(self):
    print(f'Request: {self.request!r}')
