# Integration Checklist ✅

## ✅ COMPLETED TASKS

### 1. Models Integration
- [x] **Dashboard Models**: Enhanced `GuardianLogEntry` with GenericForeignKey
  - [x] Added `content_type` and `object_id` fields
  - [x] Added `related_object` GenericForeignKey
  - [x] Removed old `related_object_id` field
  - [x] Updated imports for ContentType

- [x] **Sentinel Models**: Added new monitoring models
  - [x] `MonitoredPage` - Track specific pages
  - [x] `ExternalScriptLog` - Monitor external scripts with status
  - [x] `WebsiteWordCountLog` - Track word count snapshots
  - [x] Proper relationships to existing Website model

### 2. Serializers Integration
- [x] **Dashboard Serializers**: Added `GuardianLogEntrySerializer`
- [x] **Sentinel Serializers**: Added new serializers
  - [x] `WebsiteSerializer`
  - [x] `ExternalScriptLogSerializer`
  - [x] `WebsiteWordCountLogSerializer`

### 3. Views Integration
- [x] **Dashboard Views**: Added `GuardianLogListView`
- [x] **Sentinel Views**: Added new views
  - [x] `WebsiteListView`
  - [x] `ExternalScriptLogListView`
  - [x] `ExternalScriptLogUpdateView`
  - [x] `WebsiteWordCountLogView`
  - [x] `start_website_crawl` function
  - [x] Background task wrapper for async scanning

### 4. URLs Integration
- [x] **Dashboard URLs**: Added guardian logs endpoint
- [x] **Sentinel URLs**: Added all new endpoints
  - [x] Website listing
  - [x] External scripts management
  - [x] Word count logs
  - [x] Website crawling

### 5. Admin Integration
- [x] **Dashboard Admin**: Enhanced GuardianLogEntry admin
- [x] **Sentinel Admin**: Added admin for new models
  - [x] `MonitoredPageAdmin`
  - [x] `ExternalScriptLogAdmin`
  - [x] `WebsiteWordCountLogAdmin`

### 6. Tasks Integration
- [x] **Sentinel Tasks**: Enhanced with full website scanning
  - [x] `run_full_website_scan` async function
  - [x] Script detection and monitoring
  - [x] Word count analysis
  - [x] Alert generation
  - [x] Preserved existing fact-checking functionality

### 7. Settings & Configuration
- [x] No new apps needed (integrated into existing apps)
- [x] Existing CORS settings apply
- [x] Existing permission classes used
- [x] No additional dependencies required

## 🔄 NEXT STEPS (Manual Execution Required)

### 1. Database Migrations
```bash
cd backend
python manage.py makemigrations dashboard
python manage.py makemigrations sentinel
python manage.py migrate
```

### 2. Testing
```bash
# Test the new endpoints
python manage.py test dashboard
python manage.py test sentinel

# Manual testing with cURL (see integration_test_examples.md)
```

### 3. Dependencies Check
- [ ] Verify `playwright` is installed for web scraping
- [ ] Verify `asgiref` is installed for async support
- [ ] Verify `pandas` is installed for data processing

### 4. Environment Variables
- [ ] Ensure `GOOGLE_GEMINI_API_KEY` is set for fact-checking
- [ ] Verify Celery configuration if using background tasks

## 🚨 POTENTIAL ISSUES TO WATCH

### 1. Database Migration Conflicts
- **Risk**: Existing GuardianLogEntry data might conflict with new schema
- **Mitigation**: Backup database before migration
- **Solution**: If conflicts occur, create data migration script

### 2. Import Issues (FIXED)
- **Issue**: `FactCheck` model not imported in tasks.py
- **Fix**: Added `FactCheck` to imports in sentinel/tasks.py
- **Status**: ✅ Resolved

### 3. External Script Detection (FIXED)
- **Issue**: External scripts not being properly detected and stored
- **Fix**: Enhanced debugging and fixed script detection logic
- **Status**: ✅ Resolved

### 4. Async Dependencies
- **Risk**: `playwright` and async functionality might not work in all environments
- **Mitigation**: Test in target environment
- **Solution**: Add fallback synchronous methods if needed

### 5. Permission Conflicts
- **Risk**: New endpoints might have permission issues
- **Mitigation**: Test with different user roles
- **Solution**: Adjust permission classes if needed

### 6. Performance Impact
- **Risk**: New scanning functionality might be resource-intensive
- **Mitigation**: Monitor server resources during testing
- **Solution**: Add rate limiting or queue management if needed

## 📋 VERIFICATION CHECKLIST

### Before Deployment
- [ ] All migrations run successfully
- [ ] All tests pass
- [ ] New endpoints respond correctly
- [ ] Admin interface shows new models
- [ ] Background tasks work properly
- [ ] No breaking changes to existing functionality

### After Deployment
- [ ] Monitor error logs for new functionality
- [ ] Verify GuardianLogEntry data integrity
- [ ] Test website scanning with real URLs
- [ ] Check that alerts are generated correctly
- [ ] Verify fact-checking still works

## 🔧 ROLLBACK PLAN

If issues arise:
1. **Database Rollback**: Use `python manage.py migrate dashboard 0001` (or appropriate version)
2. **Code Rollback**: Revert to previous git commit
3. **Data Recovery**: Restore from backup if needed

## 📚 DOCUMENTATION

- [x] Integration test examples created
- [x] cURL examples provided
- [x] API documentation updated
- [x] Checklist created

## 🎯 SUCCESS CRITERIA

Integration is successful when:
- [ ] All new endpoints return expected responses
- [ ] Website scanning detects changes correctly
- [ ] Guardian logs link to related objects properly
- [ ] Admin interface is functional for all new models
- [ ] No regression in existing functionality
- [ ] Background tasks execute without errors
