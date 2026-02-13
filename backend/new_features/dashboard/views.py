from rest_framework.generics import ListAPIView
from rest_framework.permissions import IsAuthenticated
from .models import GuardianLogEntry
from .serializers import GuardianLogEntrySerializer

class GuardianLogListView(ListAPIView):
    serializer_class = GuardianLogEntrySerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        website_id = self.kwargs['website_id']
        return GuardianLogEntry.objects.filter(website__id=website_id, website__user=self.request.user)

