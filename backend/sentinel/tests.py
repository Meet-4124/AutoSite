from django.test import TestCase
from django.contrib.auth import get_user_model
from rest_framework.test import APITestCase
from rest_framework import status
from django.urls import reverse
from .models import (
    FactCheck, MonitoredPage, ExternalScriptLog, WebsiteWordCountLog,
    AppUser, BrokenLinkLog, MissingImageLog, MissingAltTextLog
)
from sites.models import Website, Organization
from authentication.models import CustomUser

User = get_user_model()

class SentinelModelsTest(TestCase):
    def setUp(self):
        self.organization = Organization.objects.create(name="Test Org")
        self.user = CustomUser.objects.create_user(
            username="testuser",
            email="test@example.com",
            password="testpass123"
        )
        self.website = Website.objects.create(
            name="Test Website",
            url="https://example.com",
            organization=self.organization,
            owner=self.user
        )

    def test_fact_check_creation(self):
        fact_check = FactCheck.objects.create(
            website=self.website,
            claim="Test claim",
            verdict="true",
            explanation="Test explanation"
        )
        self.assertEqual(fact_check.website, self.website)
        self.assertEqual(fact_check.verdict, "true")

    def test_monitored_page_creation(self):
        monitored_page = MonitoredPage.objects.create(
            website=self.website,
            page_url="https://example.com/page1"
        )
        self.assertEqual(monitored_page.website, self.website)
        self.assertEqual(monitored_page.page_url, "https://example.com/page1")

    def test_external_script_log_creation(self):
        script_log = ExternalScriptLog.objects.create(
            website=self.website,
            script_url="https://cdn.example.com/script.js",
            status="new_detected",
            change_type="added"
        )
        self.assertEqual(script_log.website, self.website)
        self.assertEqual(script_log.status, "new_detected")

    def test_website_word_count_log_creation(self):
        word_log = WebsiteWordCountLog.objects.create(
            website=self.website,
            page_url="https://example.com",
            current_word_count=100,
            previous_word_count=80,
            change_percentage=25.0
        )
        self.assertEqual(word_log.website, self.website)
        self.assertEqual(word_log.change_percentage, 25.0)

    def test_app_user_creation(self):
        app_user = AppUser.objects.create(
            user=self.user,
            organisation=self.organization
        )
        app_user.apps_associated_with.add(self.website)
        self.assertEqual(app_user.user, self.user)
        self.assertEqual(app_user.organisation, self.organization)

    def test_integrity_logs_creation(self):
        # Test broken link log
        broken_link = BrokenLinkLog.objects.create(
            website=self.website,
            page_url="https://example.com/page1",
            link_url="https://broken-link.com",
            status_code=404,
            link_text="Broken Link"
        )
        self.assertEqual(broken_link.website, self.website)
        self.assertEqual(broken_link.status_code, 404)

        # Test missing image log
        missing_image = MissingImageLog.objects.create(
            website=self.website,
            page_url="https://example.com/page1",
            image_src="https://example.com/image.jpg",
            alt_text=""
        )
        self.assertEqual(missing_image.website, self.website)

        # Test missing alt text log
        missing_alt = MissingAltTextLog.objects.create(
            website=self.website,
            page_url="https://example.com/page1",
            image_src="https://example.com/image.jpg",
            reason="missing_alt"
        )
        self.assertEqual(missing_alt.website, self.website)
        self.assertEqual(missing_alt.reason, "missing_alt")


class SentinelAPITest(APITestCase):
    def setUp(self):
        self.organization = Organization.objects.create(name="Test Org")
        self.user = CustomUser.objects.create_user(
            username="testuser",
            email="test@example.com",
            password="testpass123"
        )
        self.website = Website.objects.create(
            name="Test Website",
            url="https://example.com",
            organization=self.organization,
            owner=self.user
        )
        self.client.force_authenticate(user=self.user)

    def test_website_fact_checks_list(self):
        FactCheck.objects.create(
            website=self.website,
            claim="Test claim",
            verdict="true",
            explanation="Test explanation"
        )
        
        url = reverse('sentinel:fact-checks', kwargs={'website_id': self.website.id})
        response = self.client.get(url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)

    def test_monitored_page_dashboard(self):
        MonitoredPage.objects.create(
            website=self.website,
            page_url="https://example.com",
            sentinel_data={'word_count': 100},
            integrity_data={'broken_links': [], 'missing_images': []}
        )
        
        url = reverse('sentinel:monitored-page-dashboard', kwargs={'website_id': self.website.id})
        response = self.client.get(url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('word_count', response.data)

    def test_external_script_log_list(self):
        ExternalScriptLog.objects.create(
            website=self.website,
            script_url="https://cdn.example.com/script.js",
            status="new_detected",
            change_type="added"
        )
        
        url = reverse('sentinel:external-scripts', kwargs={'website_id': self.website.id})
        response = self.client.get(url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)

    def test_website_word_count_log_list(self):
        WebsiteWordCountLog.objects.create(
            website=self.website,
            page_url="https://example.com",
            current_word_count=100,
            previous_word_count=80,
            change_percentage=25.0
        )
        
        url = reverse('sentinel:word-counts', kwargs={'website_id': self.website.id})
        response = self.client.get(url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)

    def test_start_website_crawl(self):
        url = reverse('sentinel:start-crawl', kwargs={'website_id': self.website.id})
        response = self.client.post(url)
        self.assertEqual(response.status_code, status.HTTP_202_ACCEPTED)
        self.assertIn('status', response.data)

    def test_website_list(self):
        url = reverse('sentinel:website-list')
        response = self.client.get(url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)


class SentinelPermissionsTest(APITestCase):
    def setUp(self):
        self.organization1 = Organization.objects.create(name="Org 1")
        self.organization2 = Organization.objects.create(name="Org 2")
        self.user1 = CustomUser.objects.create_user(
            username="user1",
            email="user1@example.com",
            password="testpass123"
        )
        self.user2 = CustomUser.objects.create_user(
            username="user2",
            email="user2@example.com",
            password="testpass123"
        )
        self.website1 = Website.objects.create(
            name="Website 1",
            url="https://website1.com",
            organization=self.organization1,
            owner=self.user1
        )
        self.website2 = Website.objects.create(
            name="Website 2",
            url="https://website2.com",
            organization=self.organization2,
            owner=self.user2
        )

    def test_user_cannot_access_other_organization_website(self):
        self.client.force_authenticate(user=self.user1)
        url = reverse('sentinel:fact-checks', kwargs={'website_id': self.website2.id})
        response = self.client.get(url)
        self.assertEqual(response.status_code, status.HTTP_404_NOT_FOUND)

    def test_unauthenticated_user_cannot_access_endpoints(self):
        url = reverse('sentinel:fact-checks', kwargs={'website_id': self.website1.id})
        response = self.client.get(url)
        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)
