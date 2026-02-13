from django.contrib import admin
from .models import FactCheck,ExternalScriptLog,WebsiteWordCountLog,AppUser,MonitoredPage,MissingAltTextLog,MissingImageLog

# Register your models here.
admin.site.register(FactCheck)
admin.site.register(ExternalScriptLog)
admin.site.register(WebsiteWordCountLog)    
admin.site.register(AppUser)
admin.site.register(MonitoredPage)  
admin.site.register(MissingAltTextLog)
admin.site.register(MissingImageLog)