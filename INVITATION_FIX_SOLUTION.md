# Invitation Acceptance Flow - Issues and Solutions

## Problem Analysis

The invitation acceptance flow was not working because of several issues:

### 1. **Backend Model Issues** ✅ FIXED
- **Problem**: The `UserInvitation` and `InvitationWebsitePermission` models were commented out in `backend/sites/models.py`
- **Impact**: The backend couldn't create or process invitations
- **Solution**: Uncommented the models and their imports

### 2. **Missing Email Template** ✅ FIXED
- **Problem**: The email service was trying to use a template that didn't exist
- **Impact**: Invitation emails would fail to send
- **Solution**: Created `backend/templates/emails/invitation_email.html`

### 3. **Database Migration Issues** ⚠️ NEEDS VERIFICATION
- **Problem**: The invitation models might not be properly migrated
- **Impact**: Database tables might not exist
- **Solution**: Need to run migrations

## Complete Solution Steps

### Step 1: Run Database Migrations
```bash
cd backend
python manage.py makemigrations
python manage.py migrate
```

### Step 2: Verify Models Are Working
```bash
python manage.py shell
```
```python
from sites.models import UserInvitation, InvitationWebsitePermission, OrganizationMembership, WebsitePermission
# These should import without errors
```

### Step 3: Test the Invitation Flow

#### 3.1 Create an Invitation (as Admin)
1. Login as an organization admin
2. Go to Organization page
3. Create an invitation with website permissions
4. Check that the invitation is created in the database

#### 3.2 Test Invitation Acceptance
1. Click the invitation link from email
2. Login/Register with a different account
3. Accept the invitation
4. Verify that:
   - Organization membership is created
   - Website permissions are granted
   - User can see the organization's websites

### Step 4: Debug Common Issues

#### Issue: "Invalid token" error
**Cause**: Token not found in database
**Solution**: 
- Check if invitation was created properly
- Verify token format in URL matches database

#### Issue: "Invitation expired" error
**Cause**: Invitation has passed expiry date
**Solution**:
- Create a new invitation
- Check `expires_at` field in database

#### Issue: "This invitation is not addressed to your account"
**Cause**: Email invitation but logged-in user email doesn't match
**Solution**:
- Use the correct email account
- Or create a universal invitation instead

#### Issue: No websites visible after accepting
**Cause**: Website permissions not granted properly
**Solution**:
- Check `WebsitePermission` table
- Verify invitation had websites assigned

## Database Schema Verification

After running migrations, verify these tables exist:

```sql
-- Check if tables exist
SELECT name FROM sqlite_master WHERE type='table' AND name IN (
    'sites_userinvitation',
    'sites_invitationwebsitepermission',
    'sites_organizationmembership',
    'sites_websitepermission'
);
```

## Testing the Complete Flow

### 1. Create Test Data
```python
# In Django shell
from authentication.models import CustomUser
from sites.models import Organization, Website, UserInvitation

# Create test users
admin_user = CustomUser.objects.create_user(
    email='admin@test.com',
    password='testpass123',
    full_name='Admin User'
)

# Create organization
org = Organization.objects.create(
    name='Test Organization',
    owner=admin_user
)

# Create website
website = Website.objects.create(
    organization=org,
    name='Test Website',
    url='https://example.com'
)
```

### 2. Create Invitation
```python
# Create invitation
invitation = UserInvitation.objects.create(
    organization=org,
    invitation_type='universal',
    title='Test Invitation',
    invited_by=admin_user,
    invitation_token='test-token-123',
    default_role='user',
    expires_at=timezone.now() + timedelta(days=7),
    uses_remaining=1
)
```

### 3. Test Acceptance
1. Visit: `http://localhost:5173/accept-invitation/test-token-123`
2. Login with different account
3. Accept invitation
4. Verify membership and permissions

## Frontend Integration Points

### 1. Invitation Page Route
- **URL**: `/accept-invitation/:token`
- **Component**: `AcceptInvitationPage`
- **Function**: Displays invitation details and handles acceptance

### 2. Authentication Flow
- **Login/Register**: Include `redirect` parameter to return to invitation
- **Success**: Redirect to dashboard after acceptance

### 3. Dashboard Updates
- **Organization**: Show organization name and details
- **Websites**: Display websites user has access to
- **Members**: Show user in organization members list

## Monitoring and Debugging

### 1. Backend Logs
Check Django logs for:
- Invitation creation errors
- Email sending failures
- Permission assignment issues

### 2. Database Queries
Monitor these tables:
- `sites_userinvitation`
- `sites_invitationwebsitepermission`
- `sites_organizationmembership`
- `sites_websitepermission`

### 3. Frontend Console
Check for:
- API call errors
- Authentication issues
- Routing problems

## Expected Behavior After Fix

1. **Invitation Creation**: Admin can create invitations with website permissions
2. **Email Sending**: Invitation emails are sent with proper links
3. **Invitation Display**: Users can view invitation details without authentication
4. **Acceptance Flow**: Users can login/register and accept invitations
5. **Permission Granting**: Users get proper organization membership and website access
6. **Dashboard Access**: Users can see organization and permitted websites

## Troubleshooting Checklist

- [ ] Models are uncommented and imported
- [ ] Migrations are applied
- [ ] Email template exists
- [ ] Frontend route is correct (`/accept-invitation/:token`)
- [ ] Backend URLs are properly configured
- [ ] Authentication flow includes redirect parameter
- [ ] Database tables exist and are populated
- [ ] Email configuration is set up
- [ ] CORS is configured for frontend domain

## Next Steps

1. Run the migration commands
2. Test the complete invitation flow
3. Verify data is being saved to database
4. Check that users can access organization and websites
5. Monitor for any remaining issues
