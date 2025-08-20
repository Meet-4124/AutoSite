from django.urls import path
from sentinel import views
urlpatterns = [
    path("websites/<int:website_id>/fact-checks/",
         views.WebsiteFactChecks.as_view(),
         name="sentinel_fact_checks"),
]
