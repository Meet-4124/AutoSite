# AutoSite API Endpoints Documentation

## Base URL
```
http://localhost:8000/api/
```

## Authentication
- JWT tokens are used for authentication
- Include `Authorization: Bearer <access_token>` in request headers
- Time fields use ISO-8601 strings

## 1. Authentication Endpoints (`/api/auth/`)

### 1.1 Admin Registration
**POST** `/api/auth/register/admin/`
- **Description**: Register a new admin user with organization
- **Auth**: None required
- **Request Body**:
  ```json
  {
    "email": "admin@example.com",
    "password": "securepassword123",
    "full_name": "John Doe",
    "organization_name": "My Organization"
  }
  ```
- **Response** (201):
  ```json
  {
    "success": true,
    "message": "Admin account created successfully. Please check your email for verification code.",
    "user": {
      "id": 1,
      "email": "admin@example.com",
      "full_name": "John Doe",
      "is_verified": false
    },
    "organization": {
      "id": 1,
      "name": "My Organization",
      "slug": "my-organization"
    }
  }
  ```

### 1.2 User Registration
**POST** `/api/auth/register/user/`
- **Description**: Register a new regular user (usually via invitation)
- **Auth**: None required
- **Request Body**:
  ```json
  {
    "email": "user@example.com",
    "password": "securepassword123",
    "full_name": "Jane Smith",
    "invitation_token": "optional_token_here"
  }
  ```
- **Response** (201):
  ```json
  {
    "success": true,
    "message": "Account created successfully. Please check your email for verification code.",
    "user": {
      "id": 2,
      "email": "user@example.com",
      "full_name": "Jane Smith",
      "is_verified": false
    }
  }
  ```

### 1.3 Login
**POST** `/api/auth/login/`
- **Description**: Login user and return JWT tokens
- **Auth**: None required
- **Request Body**:
  ```json
  {
    "email": "user@example.com",
    "password": "securepassword123"
  }
  ```
- **Response** (200):
  ```json
  {
    "success": true,
    "message": "Login successful.",
    "tokens": {
      "access": "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9...",
      "refresh": "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9..."
    },
    "user": {
      "id": 1,
      "email": "user@example.com",
      "full_name": "John Doe",
      "is_verified": true,
      "organization_role": "admin"
    }
  }
  ```

### 1.4 Logout
**POST** `/api/auth/logout/`
- **Description**: Logout user by blacklisting refresh token
- **Auth**: Required
- **Request Body**:
  ```json
  {
    "refresh": "refresh_token_here"
  }
  ```
- **Response** (200):
  ```json
  {
    "success": true,
    "message": "Logout successful."
  }
  ```

### 1.5 Email Verification
**POST** `/api/auth/verify-email/`
- **Description**: Verify user's email with verification code
- **Auth**: None required
- **Request Body**:
  ```json
  {
    "email": "user@example.com",
    "code": "123456"
  }
  ```
- **Response** (200):
  ```json
  {
    "success": true,
    "message": "Email verified successfully! You can now login.",
    "user": {
      "id": 1,
      "email": "user@example.com",
      "full_name": "John Doe",
      "is_verified": true
    }
  }
  ```

### 1.6 Resend Verification
**POST** `/api/auth/resend-verification/`
- **Description**: Resend verification code to user's email
- **Auth**: None required
- **Request Body**:
  ```json
  {
    "email": "user@example.com"
  }
  ```
- **Response** (200):
  ```json
  {
    "success": true,
    "message": "Verification code sent to your email address."
  }
  ```

### 1.7 Google OAuth Admin
**POST** `/api/auth/google/admin/`
- **Description**: Handle Google OAuth for admin registration/login
- **Auth**: None required
- **Request Body**:
  ```json
  {
    "token": "google_id_token",
    "organization_name": "My Organization"
  }
  ```
- **Response** (200):
  ```json
  {
    "success": true,
    "message": "Google OAuth successful.",
    "is_new_user": true,
    "tokens": {
      "access": "access_token",
      "refresh": "refresh_token"
    },
    "user": {
      "id": 1,
      "email": "user@gmail.com",
      "full_name": "John Doe",
      "is_verified": true
    },
    "organization": {
      "id": 1,
      "name": "My Organization",
      "slug": "my-organization"
    }
  }
  ```

### 1.8 Google OAuth User
**POST** `/api/auth/google/user/`
- **Description**: Handle Google OAuth for user registration/login
- **Auth**: None required
- **Request Body**:
  ```json
  {
    "token": "google_id_token",
    "invitation_token": "optional_token"
  }
  ```
- **Response** (200):
  ```json
  {
    "success": true,
    "message": "Google OAuth successful.",
    "is_new_user": true,
    "tokens": {
      "access": "access_token",
      "refresh": "refresh_token"
    },
    "user": {
      "id": 1,
      "email": "user@gmail.com",
      "full_name": "John Doe",
      "is_verified": true
    }
  }
  ```

### 1.9 Google OAuth Config
**GET** `/api/auth/google/config/`
- **Description**: Get Google OAuth configuration for frontend
- **Auth**: None required
- **Response** (200):
  ```json
  {
    "client_id": "google_client_id_here",
    "redirect_uri": "http://localhost:8000/api/auth/google/callback/"
  }
  ```

### 1.10 User Profile
**GET** `/api/auth/profile/`
- **Description**: Get current user's profile
- **Auth**: Required
- **Response** (200):
  ```json
  {
    "success": true,
    "user": {
      "id": 1,
      "email": "user@example.com",
      "full_name": "John Doe",
      "is_verified": true,
      "organization_role": "admin"
    }
  }
  ```

### 1.11 Token Refresh
**POST** `/api/auth/token/refresh/`
- **Description**: Refresh JWT access token
- **Auth**: None required
- **Request Body**:
  ```json
  {
    "refresh": "refresh_token_here"
  }
  ```
- **Response** (200):
  ```json
  {
    "access": "new_access_token_here"
  }
  ```

## 2. Sites & Organization Endpoints (`/api/sites/`)

### 2.1 Organization Detail
**GET** `/api/sites/organization/`
- **Description**: Retrieve organization details
- **Auth**: Required (Org Admin)
- **Response** (200):
  ```json
  {
    "id": 1,
    "name": "My Organization",
    "slug": "my-organization",
    "owner": "admin@example.com",
    "created_at": "2024-01-01T00:00:00Z",
    "updated_at": "2024-01-01T00:00:00Z"
  }
  ```

**PUT** `/api/sites/organization/`
- **Description**: Update organization details
- **Auth**: Required (Org Admin)
- **Request Body**:
  ```json
  {
    "name": "Updated Organization Name"
  }
  ```
- **Response** (200): Same as GET response

### 2.2 Organization Members
**GET** `/api/sites/organization/members/`
- **Description**: List members of the organization
- **Auth**: Required
- **Response** (200):
  ```json
  [
    {
      "id": 1,
      "user": {
        "id": 1,
        "email": "user@example.com",
        "full_name": "John Doe",
        "is_verified": true
      },
      "role": "admin",
      "joined_at": "2024-01-01T00:00:00Z",
      "invited_by": "admin@example.com"
    }
  ]
  ```

### 2.3 Create Invitation
**POST** `/api/sites/organization/invitations/`
- **Description**: Create email or universal invitation
- **Auth**: Required (Org Admin)
- **Request Body**:
  ```json
  {
    "invitation_type": "email",
    "email": "invitee@example.com",
    "title": "Join our organization",
    "default_role": "member",
    "expires_in_days": 7,
    "uses": 1,
    "websites": [
      {
        "website_id": 1,
        "permission_level": "read"
      }
    ]
  }
  ```
- **Response** (201):
  ```json
  {
    "id": 1,
    "invitation_type": "email",
    "email": "invitee@example.com",
    "title": "Join our organization",
    "invited_by": "admin@example.com",
    "invitation_token": "generated_token",
    "default_role": "member",
    "expires_at": "2024-01-08T00:00:00Z",
    "uses_remaining": 1,
    "websites": [
      {
        "website_id": 1,
        "permission_level": "read"
      }
    ]
  }
  ```

### 2.4 List Invitations
**GET** `/api/sites/organization/invitations/list/`
- **Description**: List active invitations for the organization
- **Auth**: Required (Org Member)
- **Response** (200):
  ```json
  [
    {
      "id": 1,
      "invitation_type": "email",
      "email": "invitee@example.com",
      "title": "Join our organization",
      "invited_by": "admin@example.com",
      "invitation_token": "token",
      "default_role": "member",
      "expires_at": "2024-01-08T00:00:00Z",
      "uses_remaining": 1,
      "websites": [...]
    }
  ]
  ```

### 2.5 Accept Invitation (Public)
**GET** `/api/sites/invitations/accept/{token}/`
- **Description**: Get invitation details (no authentication required)
- **Auth**: None required
- **Response** (200):
  ```json
  {
    "id": 1,
    "invitation_type": "email",
    "email": "invitee@example.com",
    "title": "Join our organization",
    "invited_by": "admin@example.com",
    "invitation_token": "token",
    "default_role": "member",
    "expires_at": "2024-01-08T00:00:00Z",
    "uses_remaining": 1,
    "websites": [...]
  }
  ```

### 2.6 Accept Invitation Claim
**POST** `/api/sites/invitations/accept/{token}/claim/`
- **Description**: Claim an invitation and join organization
- **Auth**: Required
- **Response** (200):
  ```json
  {
    "success": true,
    "message": "Invitation accepted. Access has been granted.",
    "membership": {
      "id": 1,
      "user": {...},
      "role": "member",
      "joined_at": "2024-01-01T00:00:00Z",
      "invited_by": "admin@example.com"
    },
    "granted_permissions": [
      {
        "website_id": 1,
        "permission_level": "read"
      }
    ],
    "websites": [...]
  }
  ```

## 3. Website Management Endpoints (`/api/sites/`)

### 3.1 List/Create Websites
**GET** `/api/sites/websites/`
- **Description**: List websites user has access to
- **Auth**: Required
- **Response** (200):
  ```json
  [
    {
      "id": 1,
      "name": "My Website",
      "url": "https://example.com",
      "description": "Website description",
      "is_verified": false,
      "verification_token": "token",
      "cms_platform": "wordpress",
      "cms_api_url": "https://example.com/wp-json",
      "created_at": "2024-01-01T00:00:00Z",
      "updated_at": "2024-01-01T00:00:00Z"
    }
  ]
  ```

**POST** `/api/sites/websites/`
- **Description**: Create a new website
- **Auth**: Required (Org Admin/Manager)
- **Request Body**:
  ```json
  {
    "name": "My Website",
    "url": "https://example.com",
    "description": "Website description",
    "cms_api_url": "https://example.com/wp-json"
  }
  ```
- **Response** (201): Same as GET response

### 3.2 My Websites
**GET** `/api/sites/websites/mine/`
- **Description**: List websites the authenticated user is allowed to access
- **Auth**: Required
- **Response** (200): Same as GET /websites/

### 3.3 Website Detail
**GET** `/api/sites/websites/{website_id}/`
- **Description**: Get website details
- **Auth**: Required (Org Member)
- **Response** (200): Same as GET /websites/

**PUT** `/api/sites/websites/{website_id}/`
- **Description**: Update website details
- **Auth**: Required (Org Member)
- **Request Body**:
  ```json
  {
    "name": "Updated Website Name",
    "url": "https://updated-example.com",
    "description": "Updated description",
    "cms_api_url": "https://updated-example.com/wp-json"
  }
  ```
- **Response** (200): Same as GET response

**DELETE** `/api/sites/websites/{website_id}/`
- **Description**: Delete website
- **Auth**: Required (Org Member)
- **Response** (204): No content

### 3.4 Verify Website
**POST** `/api/sites/websites/{website_id}/verify/`
- **Description**: Verify a website using its verification token
- **Auth**: Required (Org Admin/Manager)
- **Request Body**:
  ```json
  {
    "token": "verification_token"
  }
  ```
- **Response** (200): Same as GET website response

### 3.5 Website Performance
**GET** `/api/sites/websites/{website_id}/performance/`
- **Description**: Get website performance logs
- **Auth**: Required (Org Member)
- **Query Parameters**:
  - `days` (optional): Number of days to look back (default: 30)
- **Response** (200):
  ```json
  [
    {
      "id": 1,
      "run_at": "2024-01-01T00:00:00Z",
      "load_time": 1.5,
      "status_code": 200,
      "error_message": null
    }
  ]
  ```

## 4. Dashboard Endpoints (`/api/dashboard/`)

### 4.1 Dashboard Overview
**GET** `/api/dashboard/overview/`
- **Description**: Get basic dashboard stats for admin/manager
- **Auth**: Required (Org Admin/Manager)
- **Response** (200):
  ```json
  {
    "total_websites": 5,
    "unverified_websites": 2,
    "total_members": 10,
    "recent_activities": [
      {
        "id": 1,
        "log_type": "website_added",
        "message": "New website added: example.com",
        "timestamp": "2024-01-01T00:00:00Z"
      }
    ]
  }
  ```

## 5. Sentinel (AI Fact-Checking) Endpoints (`/api/sentinel/`)

### 5.1 Website Fact Checks
**GET** `/api/sentinel/websites/{website_id}/fact-checks/`
- **Description**: List fact checks for a website
- **Auth**: Required (Org Member)
- **Response** (200):
  ```json
  [
    {
      "id": 1,
      "website": 1,
      "url": "https://example.com/page",
      "content": "Page content...",
      "fact_check_result": "verified",
      "confidence_score": 0.95,
      "created_at": "2024-01-01T00:00:00Z"
    }
  ]
  ```

### 5.2 Run Fact Check
**POST** `/api/sentinel/websites/{website_id}/run_fact_check/`
- **Description**: Initiate fact-checking for a website
- **Auth**: Required (Org Member)
- **Response** (202):
  ```json
  {
    "status": "Fact-checking initiated"
  }
  ```

## Error Responses

All endpoints may return the following error responses:

### 400 Bad Request
```json
{
  "success": false,
  "message": "Please correct the errors below.",
  "errors": {
    "field_name": ["Error message"]
  }
}
```

### 401 Unauthorized
```json
{
  "detail": "Authentication credentials were not provided."
}
```

### 403 Forbidden
```json
{
  "detail": "Permission denied."
}
```

### 404 Not Found
```json
{
  "detail": "Not found."
}
```

### 500 Internal Server Error
```json
{
  "success": false,
  "message": "An error occurred.",
  "errors": {
    "detail": "Error details"
  }
}
```

## Authentication Flow

1. **Register** → Receive verification email
2. **Verify Email** → Account becomes active
3. **Login** → Receive JWT tokens
4. **Use Access Token** → Include in Authorization header
5. **Refresh Token** → When access token expires
6. **Logout** → Blacklist refresh token

## Permission Levels

- **Admin**: Full access to organization and all websites
- **Manager**: Access to organization and all websites
- **Member**: Access to organization and permitted websites only
- **Read**: Can view website data
- **Write**: Can view and update website data
- **Manage**: Can view, update, and delete website data