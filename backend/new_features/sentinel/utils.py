import datetime
from django.conf import settings

def daily_calls_remaining() -> bool:
    from sentinel.models import FactCheck
    today = datetime.date.today()
    used = FactCheck.objects.filter(run_at__date=today).count()
    return used < getattr(settings, 'GEMINI_DAILY_BUDGET', 200)
