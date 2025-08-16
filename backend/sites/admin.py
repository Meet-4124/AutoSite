from django.contrib import admin
from .models import Organization, OrganizationMembership, Website, WebsitePermission
# Register your models here.

admin.site.register(Organization)
admin.site.register(OrganizationMembership)
admin.site.register(Website)
admin.site.register(WebsitePermission)
