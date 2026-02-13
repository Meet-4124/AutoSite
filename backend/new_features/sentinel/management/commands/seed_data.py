from django.core.management.base import BaseCommand
from django.contrib.auth.models import User
from sentinel.models import Website, MonitoredPage

class Command(BaseCommand):
    help = 'Seeds the database with initial test data'

    def handle(self, *args, **kwargs):
        self.stdout.write('Deleting old data...')
        User.objects.filter(is_superuser=False).delete()
        Website.objects.all().delete()

        self.stdout.write('Creating new data...')
        
        # Create a test user
        username = 'testuser'
        password = 'testpassword123'
        if not User.objects.filter(username=username).exists():
            user = User.objects.create_user(username=username, password=password, email='test@example.com')
            self.stdout.write(self.style.SUCCESS(f'Successfully created user: {username} with password: {password}'))
        else:
            user = User.objects.get(username=username)

        # Create a website and page to monitor
        # Using a site that is unlikely to change often for stable testing
        site_url = 'https://info.cern.ch' # The first website
        website, created = Website.objects.get_or_create(
            user=user,
            name='CERN Website',
            url=site_url
        )
        if created:
            self.stdout.write(self.style.SUCCESS(f'Created test website: {website.name}'))

        MonitoredPage.objects.get_or_create(
            website=website,
            url=f"{site_url}/"
        )
        self.stdout.write(self.style.SUCCESS(f'Added homepage of {website.name} for monitoring.'))
