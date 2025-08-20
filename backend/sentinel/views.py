from rest_framework import generics, permissions
from sentinel.serializers import FactCheckSerializer
from sites.models import Website
from sentinel.models import FactCheck
from sites.views import IsOrgMember   # already defined

class WebsiteFactChecks(generics.ListAPIView):
    serializer_class   = FactCheckSerializer
    permission_classes = [permissions.IsAuthenticated, IsOrgMember]

    def get_queryset(self):
        w = generics.get_object_or_404(Website, id=self.kwargs["website_id"])
        self.check_object_permissions(self.request, w)
        return w.fact_checks.all()
