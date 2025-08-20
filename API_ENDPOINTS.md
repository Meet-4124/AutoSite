## AutoSite API Reference

This document lists all API endpoints, methods, required auth, request/response data, and pagination, so the frontend can be developed independently.

- Base backend URL: `http://localhost:8000`
- All API paths in this doc are relative to the base
- Content-Type: `application/json`
- Time fields use ISO-8601 strings

## Auth & Conventions

- Auth scheme: Bearer JWT in the `Authorization` header
  - Example: `Authorization: Bearer <access_token>`
- Obtain tokens via login or Google OAuth; refresh via `/api/auth/token/refresh/`
- Pagination: List endpoints use DRF PageNumberPagination with page size 20
  - Query param: `page` (1-based)
  - Response envelope:
```json
{
  "count": 123,
  "next": "http://localhost:8000/api/.../?page=3",
  "previous": "http://localhost:8000/api/.../?page=1",
  "results": [ /* items */ ]
}
```

---

## Authentication

### POST /api/auth/register/admin/
- Auth: none
- Body:
```json
{ "email": "admin@example.com", "password": "string (>=8)", "full_name": "string", "organization_name": "string" }
```
- 201 Response:
```json
{
  "success": true,
  "message": "Admin account created successfully. Please check your email for verification code.",
  "user": { "id": 1, "email": "admin@example.com", "full_name": "...", "is_verified": false },
  "organization": { "id": 10, "name": "Org Name", "slug": "org-name" }
}
```

### POST /api/auth/register/user/
- Auth: none
- Body:
```json
{ "email": "user@example.com", "password": "string (>=8)", "full_name": "string", "invitation_token": "string (optional)" }
```
- 201 Response:
```json
{
  "success": true,
  "message": "Account created successfully. Please check your email for verification code.",
  "user": { "id": 2, "email": "user@example.com", "full_name": "...", "is_verified": false }
}
```

### POST /api/auth/login/
- Auth: none
- Body:
```json
{ "email": "user@example.com", "password": "string" }
```
- 200 Response:
```json
{
  "success": true,
  "message": "Login successful.",
  "tokens": { "access": "<jwt>", "refresh": "<jwt>" },
  "user": {
    "id": 2,
    "email": "user@example.com",
    "full_name": "...",
    "profile_picture": "",
    "is_verified": true,
    "created_at": "...",
    "last_active_at": "...",
    "organization_role": "admin|manager|user|null",
    "organization_name": "Org Name|null"
  }
}
```

### POST /api/auth/token/refresh/
- Auth: none
- Body:
```json
{ "refresh": "<jwt>" }
```
- 200 Response:
```json
{ "access": "<new_access>", "refresh": "<new_refresh (when rotation enabled)>" }
```

### GET /api/auth/google/config/
- Auth: none
- 200 Response:
```json
{ "client_id": "...", "redirect_uri": "http://localhost:8000/api/auth/google/callback/" }
```

### POST /api/auth/google/admin/
- Auth: none
- Body:
```json
{ "token": "<google_id_token>", "organization_name": "string" }
```
- 200 Response:
```json
{
  "success": true,
  "message": "Google OAuth successful.",
  "is_new_user": true,
  "tokens": { "access": "<jwt>", "refresh": "<jwt>" },
  "user": { /* same shape as login.user */ },
  "organization": { "id": 10, "name": "Org Name", "slug": "org-name" }
}
```

### POST /api/auth/google/user/
- Auth: none
- Body:
```json
{ "token": "<google_id_token>", "invitation_token": "string (optional)" }
```
- 200 Response:
```json
{
  "success": true,
  "message": "Google OAuth successful.",
  "is_new_user": false,
  "tokens": { "access": "<jwt>", "refresh": "<jwt>" },
  "user": { /* same shape as login.user */ }
}
```

### GET /api/auth/profile/
- Auth: Bearer
- 200 Response:
```json
{ "success": true, "user": { /* same shape as login.user */ } }
```

### POST /api/auth/verify-email/
- Auth: none
- Body:
```json
{ "email": "user@example.com", "code": "123456" }
```
- 200 Response:
```json
{
  "success": true,
  "message": "Email verified successfully! You can now login.",
  "user": { "id": 2, "email": "...", "full_name": "...", "is_verified": true }
}
```

### POST /api/auth/resend-verification/
- Auth: none
- Body:
```json
{ "email": "user@example.com" }
```
- 200 Response:
```json
{ "success": true, "message": "Verification code sent to your email address." }
```

### POST /api/auth/logout/
- Auth: Bearer
- Body:
```json
{ "refresh": "<jwt> (optional but recommended)" }
```
- 200 Response:
```json
{ "success": true, "message": "Logout successful." }
```

Errors (Auth): on failure, responses often use
```json
{ "success": false, "message": "...", "errors": { "field": ["..."] } }
```

---

## Organization & Invitations (Sites)

### GET /api/sites/organization/
- Auth: Bearer (Admin/owner only)
- 200 Response (Organization):
```json
{ "id": 10, "name": "Org Name", "slug": "org-name", "owner": "admin@example.com", "created_at": "...", "updated_at": "..." }
```

### PUT /api/sites/organization/
- Auth: Bearer (Admin/owner only)
- Body:
```json
{ "name": "New Org Name" }
```
- 200 Response: Organization (same shape as above)

### GET /api/sites/organization/members/
- Auth: Bearer (Admin/owner only)
- 200 Response (list of memberships):
```json
[
  {
    "id": 1,
    "user": { /* same shape as login.user */ },
    "role": "admin|manager|user",
    "joined_at": "...",
    "invited_by": "admin@example.com"
  }
]
```

### POST /api/sites/organization/invitations/
- Auth: Bearer (Admin/owner only)
- Body (create invitation):
```json
{
  "invitation_type": "email|universal",
  "email": "user@example.com",          // required if invitation_type=email
  "title": "Join our org",              // required if invitation_type=universal
  "default_role": "admin|manager|user",
  "expires_in_days": 1,
  "uses": -1,                             // -1 means unlimited for universal links
  "websites": [
    { "website_id": 101, "permission_level": "read|write|manage" }
  ]
}
```
- 201 Response (invitation):
```json
{
  "id": 5,
  "invitation_type": "email",
  "email": "user@example.com",
  "title": "",
  "invited_by": "admin@example.com",
  "invitation_token": "<token>",
  "default_role": "user",
  "expires_at": "...",
  "uses_remaining": 1,
  "websites": [ { "website_id": 101, "permission_level": "read" } ]
}
```

### GET /api/sites/organization/invitations/list/
- Auth: Bearer (Org member or owner)
- 200 Response: list of invitations (same shape as above)

### GET /api/sites/invitations/accept/{token}/
- Auth: none
- 200 Response: invitation (same shape as above) or 404 if invalid/expired

---

## Websites (Sites)

### GET /api/sites/websites/
- Auth: Bearer (Admin/owner only)
- 200 Response: paginated websites
```json
{
  "count": 1,
  "next": null,
  "previous": null,
  "results": [
    {
      "id": 101,
      "name": "My Site",
      "url": "https://example.com",
      "description": "",
      "is_verified": false,
      "verification_token": "<token>",
      "cms_platform": "wordpress",
      "cms_api_url": "",
      "created_at": "...",
      "updated_at": "..."
    }
  ]
}
```

### POST /api/sites/websites/
- Auth: Bearer (Admin/owner only)
- Body:
```json
{ "name": "My Site", "url": "https://example.com", "description": "optional", "cms_api_url": "optional" }
```
- 201 Response: website (full shape as above)

### GET /api/sites/websites/{website_id}/
- Auth: Bearer (Org member or owner)
- 200 Response: website (full shape as above)

### PUT /api/sites/websites/{website_id}/
### PATCH /api/sites/websites/{website_id}/
- Auth: Bearer (Org member or owner)
- Body (any subset):
```json
{ "name": "...", "url": "...", "description": "...", "cms_api_url": "..." }
```
- 200 Response: website (full shape as above)

### DELETE /api/sites/websites/{website_id}/
- Auth: Bearer (Org member or owner)
- 204 No Content

### POST /api/sites/websites/{website_id}/verify/
- Auth: Bearer (Owner or role admin/manager on that website's org)
- Body:
```json
{ "token": "<verification_token>" }
```
- 200 Response: website (full shape as above, with `is_verified: true` on success)

### GET /api/sites/websites/{website_id}/performance/?days=30
- Auth: Bearer (Org member or owner)
- Query params: `days` (integer, default 30)
- 200 Response: paginated performance logs. Item shape:
```json
{ "id": 1, "url": "https://example.com/page", "run_at": "...", "lcp_ms": 1200, "inp_ms": 180, "cls": 0.05, "overall_score": 89 }
```

---

## Sentinel (Fact Checks)

### GET /api/sentinel/websites/{website_id}/fact-checks/
- Auth: Bearer (Org member or owner)
- 200 Response: paginated fact checks. Item shape:
```json
{ "id": 1, "claim": "...", "verdict": "true|false|uncertain", "explanation": "...", "page_path": "/about", "run_at": "..." }
```

---

## Dashboard

### GET /api/dashboard/overview/
- Auth: Bearer (Admin/owner or Manager)
- 200 Response:
```json
{
  "total_websites": 3,
  "unverified_websites": 1,
  "total_members": 7,
  "recent_activities": [
    { "id": 12, "log_type": "ACTION_REQUIRED", "message": "...", "timestamp": "..." }
  ]
}
```

---

## Error formats

- General DRF errors: `{"detail": "..."}` with appropriate HTTP status
- Auth endpoints frequently use: `{"success": false, "message": "...", "errors": {}}`

---

## Field reference (models exposed via API)

- User (via `user` objects): `id, email, full_name, profile_picture, is_verified, created_at, last_active_at, organization_role, organization_name`
- Organization: `id, name, slug, owner (email), created_at, updated_at`
- Membership: `id, user (User), role, joined_at, invited_by (email)`
- Website: `id, name, url, description, is_verified, verification_token, cms_platform, cms_api_url, created_at, updated_at`
- Invitation: `id, invitation_type, email, title, invited_by, invitation_token, default_role, expires_at, uses_remaining, websites[{website_id, permission_level}]`
- PerformanceLog: `id, url, run_at, lcp_ms, inp_ms, cls, overall_score`
- FactCheck: `id, claim, verdict(true|false|uncertain), explanation, page_path, run_at`

Notes:
- Some endpoints require organization ownership vs membership with specific roles (see each endpoint).
- Token refresh may return a new `refresh` when rotation is enabled.



## Frontend Form Field Guide

This section summarizes the exact form fields (with constraints) that the frontend should collect for each write action, plus the key data returned for rendering.

### Authentication

- Register Admin — POST `/api/auth/register/admin/`
  - Form fields:
    - email: Email, required, unique
    - password: String, required, min length 8
    - full_name: String, required, max length 100
    - organization_name: String, required, max length 200, unique
  - Returns: success, message, user{id,email,full_name,is_verified}, organization{id,name,slug}

- Register User — POST `/api/auth/register/user/`
  - Form fields:
    - email: Email, required, unique
    - password: String, required, min length 8 (Django password validators apply)
    - full_name: String, required, max length 100
    - invitation_token: String, optional
  - Returns: success, message, user{id,email,full_name,is_verified}

- Login — POST `/api/auth/login/`
  - Form fields:
    - email: Email, required
    - password: String, required
  - Notes: User must be verified; otherwise an error is returned
  - Returns: success, message, tokens{access,refresh}, user{...profile fields}

- Verify Email — POST `/api/auth/verify-email/`
  - Form fields:
    - email: Email, required
    - code: String, required, length 6
  - Returns: success, message, user{id,email,full_name,is_verified}

- Resend Verification — POST `/api/auth/resend-verification/`
  - Form fields:
    - email: Email, required; must exist and not already be verified
  - Returns: success, message

- Logout — POST `/api/auth/logout/`
  - Form fields:
    - refresh: String (JWT), optional but recommended (will be blacklisted)
  - Returns: success, message

- Google OAuth Config — GET `/api/auth/google/config/`
  - No form fields
  - Returns: client_id, redirect_uri

- Google Admin OAuth — POST `/api/auth/google/admin/`
  - Form fields:
    - token: String (Google ID token), required
    - organization_name: String, required
  - Returns: success, message, is_new_user, tokens{access,refresh}, user{...}, organization{id,name,slug}

- Google User OAuth — POST `/api/auth/google/user/`
  - Form fields:
    - token: String (Google ID token), required
    - invitation_token: String, optional
  - Returns: success, message, is_new_user, tokens{access,refresh}, user{...}

### Organization & Invitations

- Get Organization — GET `/api/sites/organization/`
  - No form fields
  - Returns: organization{id,name,slug,owner,created_at,updated_at}

- Update Organization — PUT `/api/sites/organization/`
  - Form fields:
    - name: String, optional (partial update supported)
  - Returns: organization{...}

- List Members — GET `/api/sites/organization/members/`
  - No form fields
  - Returns: [ membership{id, user{...}, role, joined_at, invited_by} ]

- Create Invitation — POST `/api/sites/organization/invitations/`
  - Form fields:
    - invitation_type: Enum, required, one of: email | universal
    - email: Email, required if invitation_type=email
    - title: String, required if invitation_type=universal
    - default_role: Enum, required, one of: admin | manager | user
    - expires_in_days: Integer, required, 1..30
    - uses: Integer, required, -1 for unlimited or >=0
    - websites: List of objects, required, non-empty. Each object:
      - website_id: Integer, required (must belong to the org)
      - permission_level: Enum, required, one of: read | write | manage
  - Returns: invitation{id,invitation_type,email,title,invited_by,invitation_token,default_role,expires_at,uses_remaining,websites[{website_id,permission_level}]}

- List Invitations — GET `/api/sites/organization/invitations/list/`
  - No form fields
  - Returns: [ invitation{...} ]

- Accept Invitation — GET `/api/sites/invitations/accept/{token}/`
  - No form fields (token in URL)
  - Returns: invitation{...} (or 404/400 if invalid/expired)

### Websites

- List Websites — GET `/api/sites/websites/`
  - No form fields
  - Returns: paginated websites; each website{id,name,url,description,is_verified,verification_token,cms_platform,cms_api_url,created_at,updated_at}

- Create Website — POST `/api/sites/websites/`
  - Form fields:
    - name: String, required
    - url: String (URL), required
    - description: String, optional
    - cms_api_url: String (URL), optional
  - Returns: website{...}

- Retrieve Website — GET `/api/sites/websites/{website_id}/`
  - No form fields
  - Returns: website{...}

- Update Website — PUT/PATCH `/api/sites/websites/{website_id}/`
  - Form fields (all optional):
    - name: String
    - url: String (URL)
    - description: String
    - cms_api_url: String (URL)
  - Returns: website{...}

- Delete Website — DELETE `/api/sites/websites/{website_id}/`
  - No form fields
  - Returns: 204 No Content

- Verify Website — POST `/api/sites/websites/{website_id}/verify/`
  - Form fields:
    - token: String, required (must match website.verification_token)
  - Returns: website{...} (with is_verified=true on success)

- Website Performance — GET `/api/sites/websites/{website_id}/performance/?days=30`
  - Query params:
    - days: Integer, optional, default 30
  - Returns: paginated performance logs; each {id,url,run_at,lcp_ms,inp_ms,cls,overall_score}

### Sentinel

- Website Fact Checks — GET `/api/sentinel/websites/{website_id}/fact-checks/`
  - No form fields
  - Returns: paginated fact checks; each {id,claim,verdict,explanation,page_path,run_at}

### Dashboard

- Overview — GET `/api/dashboard/overview/`
  - No form fields
  - Returns: {total_websites,unverified_websites,total_members,recent_activities[{id,log_type,message,timestamp}]}
