# Integration Test Examples

## New Features Integrated

### 1. Enhanced Dashboard Guardian Logs
- **Model**: `GuardianLogEntry` with GenericForeignKey support
- **Endpoint**: `GET /api/dashboard/websites/{website_id}/logs/`
- **Features**: 
  - Generic foreign key linking to related objects
  - Enhanced log types and filtering

### 2. Enhanced Sentinel Monitoring
- **New Models**: 
  - `MonitoredPage` - Track specific pages
  - `ExternalScriptLog` - Monitor external scripts
  - `WebsiteWordCountLog` - Track word count changes
- **New Endpoints**:
  - `GET /api/sentinel/websites/` - List websites
  - `GET /api/sentinel/websites/{website_id}/external-scripts/` - List external scripts
  - `PUT /api/sentinel/external-scripts/{id}/` - Update script status
  - `GET /api/sentinel/websites/{website_id}/word-counts/` - Get word count logs
  - `POST /api/sentinel/websites/{website_id}/crawl/` - Start website crawl

## Example cURL Calls

### Authentication (Get Token)
```bash
curl -X POST http://localhost:8000/api/auth/login/ \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123"
  }'
```

### 1. Get Dashboard Guardian Logs
```bash
curl -X GET http://localhost:8000/api/dashboard/websites/1/logs/ \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### 2. List Websites (Sentinel)
```bash
curl -X GET http://localhost:8000/api/sentinel/websites/ \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### 3. Get External Scripts for Website
```bash
curl -X GET http://localhost:8000/api/sentinel/websites/1/external-scripts/ \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### 4. Update External Script Status
```bash
curl -X PUT http://localhost:8000/api/sentinel/external-scripts/1/ \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "status": "approved"
  }'
```

### 5. Get Word Count Logs
```bash
curl -X GET http://localhost:8000/api/sentinel/websites/1/word-counts/ \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### 6. Start Website Crawl
```bash
curl -X POST http://localhost:8000/api/sentinel/websites/1/crawl/ \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### 7. Debug Website Scan (Synchronous)
```bash
curl -X GET http://localhost:8000/api/sentinel/websites/1/debug-scan/ \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### 8. Run Fact Check
```bash
curl -X POST http://localhost:8000/api/sentinel/websites/1/run_fact_check/ \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## Expected Responses

### Guardian Logs Response
```json
[
  {
    "id": 1,
    "log_type": "ALERT",
    "message": "New external script detected: https://example.com/script.js",
    "created_at": "2024-01-15T10:30:00Z"
  }
]
```

### External Scripts Response
```json
[
  {
    "id": 1,
    "website_name": "Example Site",
    "script_url": "https://example.com/script.js",
    "status": "new_detected",
    "first_detected_at": "2024-01-15T10:30:00Z"
  }
]
```

### Word Count Logs Response
```json
[
  {
    "id": 1,
    "total_word_count": 1500,
    "pages_crawled": 1,
    "page_word_counts": {
      "https://example.com": 1500
    },
    "calculated_at": "2024-01-15T10:30:00Z"
  }
]
```

## Run Commands

### 1. Create Migrations
```bash
cd backend
python manage.py makemigrations dashboard
python manage.py makemigrations sentinel
```

### 2. Apply Migrations
```bash
python manage.py migrate
```

### 3. Run Development Server
```bash
python manage.py runserver
```

### 4. Run Celery Worker (for background tasks)
```bash
celery -A main worker --loglevel=info
```

### 5. Run Tests
```bash
python manage.py test dashboard
python manage.py test sentinel
```

## Database Schema Changes

### Dashboard App
- `GuardianLogEntry` model updated with:
  - `content_type` (ForeignKey to ContentType)
  - `object_id` (PositiveIntegerField)
  - `related_object` (GenericForeignKey)
  - Removed `related_object_id` field

### Sentinel App
- New models added:
  - `MonitoredPage` - Track monitored pages
  - `ExternalScriptLog` - Track external scripts with status
  - `WebsiteWordCountLog` - Track word count snapshots

## Permissions

All new endpoints use existing permission classes:
- `IsAuthenticated` - User must be logged in
- `IsOrgMember` - User must be member of the organization (for sentinel endpoints)

## CORS Configuration

No changes needed - existing CORS settings apply to new endpoints.
