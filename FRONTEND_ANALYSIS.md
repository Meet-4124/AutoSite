# AutoSite Frontend Analysis & Integration Guide

## Overview
AutoSite is a React-based web application for website monitoring, security, and integrity management. The frontend is built with modern React (v19), Vite, Tailwind CSS, and uses a sophisticated glass-morphism design system.

## Technology Stack

### Core Technologies
- **React**: v19.1.1 (Latest)
- **Vite**: v6.3.5 (Build tool)
- **React Router**: v7.8.1 (Routing)
- **Tailwind CSS**: v4.1.12 (Styling)
- **Framer Motion**: v12.23.12 (Animations)

### UI Components
- **Radix UI**: Dialog, Slot components
- **Lucide React**: Icon library
- **Class Variance Authority**: Component variants
- **Tailwind Merge**: Utility merging

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── ui/                    # Reusable UI components
│   │   │   ├── button.jsx
│   │   │   └── card.jsx
│   │   ├── Footer.jsx
│   │   ├── ProtectedRoute.jsx     # Authentication wrapper
│   │   └── testingauth.jsx
│   ├── data/
│   │   ├── cmsData.js            # CMS integration data
│   │   ├── dummyData.js          # Mock data for development
│   │   └── sentinelData.js       # AI fact-checking data
│   ├── layouts/
│   │   └── DashboardLayout.jsx   # Main dashboard layout
│   ├── pages/
│   │   ├── Auth/                 # Authentication pages
│   │   │   ├── LoginPage.jsx
│   │   │   ├── Registration.jsx
│   │   │   ├── EmailVerification.jsx
│   │   │   └── ForgotPassword.jsx
│   │   ├── Dashboard/            # Dashboard pages
│   │   │   ├── DashboardOverview.jsx
│   │   │   ├── IntegrityPage.jsx
│   │   │   ├── SentinelPage.jsx
│   │   │   ├── CMSPage.jsx
│   │   │   └── ProfilePage.jsx
│   │   └── Landing/              # Landing page components
│   ├── App.jsx                   # Main app component
│   └── main.jsx                  # Entry point
├── package.json
├── vite.config.js
└── tailwind.config.js
```

## Application Architecture

### 1. Routing Structure
The app uses React Router with the following route hierarchy:

```
/                           # Landing page
/login                      # Authentication
/register                   # Registration
/verify-email              # Email verification
/forgot-password           # Password reset
/dashboard                  # Protected dashboard
├── /                      # Dashboard overview
├── /integrity             # Website integrity monitoring
├── /sentinel              # AI fact-checking
├── /cms                   # Content management
├── /profile               # User profile
├── /websites              # Website management (coming soon)
├── /performance           # Performance analytics (coming soon)
├── /security              # Security overview (coming soon)
├── /team                  # Team management (coming soon)
└── /settings              # Account settings (coming soon)
```

### 2. Authentication Flow
- **Protected Routes**: Uses `ProtectedRoute` component to wrap dashboard routes
- **Token Management**: JWT tokens stored in localStorage
- **Auto-redirect**: Unauthenticated users redirected to login
- **Token Refresh**: Handles expired access tokens

### 3. State Management
Currently uses React's built-in state management:
- `useState` for local component state
- `useEffect` for side effects
- localStorage for persistent data (tokens, user info)

## Design System

### Glass Morphism Theme
The application uses a sophisticated glass-morphism design with:
- Backdrop blur effects
- Semi-transparent backgrounds
- Gradient overlays
- Subtle borders and shadows
- Dark/light theme support

### Color Palette
- **Primary**: Blue gradient (blue-500 to indigo-600)
- **Success**: Green-400
- **Warning**: Yellow-400/Orange-400
- **Error**: Red-400
- **Neutral**: Slate-400/500/600/700

### Component Patterns
- **Cards**: Glass-morphism containers with rounded corners
- **Buttons**: Gradient backgrounds with hover effects
- **Icons**: Lucide React icons with consistent sizing
- **Animations**: Framer Motion for smooth transitions

## Current API Integration

### Authentication Endpoints
The frontend is already configured to work with these backend endpoints:

```javascript
// Login
POST http://localhost:8000/api/auth/login/
{
  "email": "user@example.com",
  "password": "password"
}

// Registration
POST http://localhost:8000/api/auth/register/admin/
{
  "email": "admin@example.com",
  "password": "password",
  "full_name": "John Doe",
  "organization_name": "My Organization"
}

// Email Verification
POST http://localhost:8000/api/auth/verify-email/
{
  "email": "user@example.com",
  "code": "123456"
}

// Logout
POST http://localhost:8000/api/auth/logout/
{
  "refresh": "refresh_token"
}
```

### Expected Response Format
```javascript
{
  "success": true,
  "message": "Operation successful",
  "tokens": {
    "access": "access_token",
    "refresh": "refresh_token"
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

## Dashboard Features

### 1. Dashboard Overview
- **Your Sites**: List of monitored websites with status
- **Security Status**: Active threats and security metrics
- **Web Vitals**: Performance scores (LCP, INP, CLS)
- **Guardian Log**: Recent activity feed

### 2. Integrity Monitoring
- **Monitored Features**: Broken links, missing alt tags, JS errors, etc.
- **Issues Statistics**: Total issues, critical issues breakdown
- **Integrity Trends**: Performance over time
- **Scan Logs**: Detailed scan results

### 3. Sentinel (AI Fact-Checking)
- AI-powered content monitoring
- Fact-checking results
- Confidence scores
- Content analysis

### 4. CMS Integration
- Content management system integration
- WordPress, Shopify, Ghost support
- API connectivity

## Data Structure Requirements

### Website Object
```javascript
{
  id: 1,
  name: "My Website",
  url: "https://example.com",
  description: "Website description",
  is_verified: false,
  verification_token: "token",
  cms_platform: "wordpress",
  cms_api_url: "https://example.com/wp-json",
  created_at: "2024-01-01T00:00:00Z",
  updated_at: "2024-01-01T00:00:00Z"
}
```

### Performance Data
```javascript
{
  lcp_ms: 1150,
  inp_ms: 95,
  cls: 0.08,
  overall_score: 89,
  last_updated: "2024-01-01T00:00:00Z",
  trend: "improving" // "improving", "stable", "declining"
}
```

### Security Data
```javascript
{
  active_threats: 1,
  total_scans_today: 8,
  last_scan_date: "2024-01-01T00:00:00Z",
  overall_status: "mostly_secure",
  status_message: "1 potential threat detected. All other sites secure."
}
```

## Integration Points

### 1. Authentication Integration
- ✅ Login/Registration forms ready
- ✅ Token storage and management
- ✅ Protected route implementation
- ✅ Logout functionality

### 2. Dashboard Data Integration
- 🔄 Replace dummy data with API calls
- 🔄 Implement real-time updates
- 🔄 Add error handling for API failures

### 3. Website Management
- 🔄 Connect website CRUD operations
- 🔄 Implement website verification flow
- 🔄 Add real-time status updates

### 4. Performance Monitoring
- 🔄 Connect performance metrics APIs
- 🔄 Implement real-time performance tracking
- 🔄 Add performance alerts

### 5. Security Monitoring
- 🔄 Connect security scan APIs
- 🔄 Implement threat detection alerts
- 🔄 Add security report generation

## Development Status

### ✅ Completed
- Landing page with all sections
- Authentication system (UI + logic)
- Dashboard layout and navigation
- Protected route implementation
- Glass-morphism design system
- Responsive design
- Dark/light theme support
- All dashboard pages (UI only)

### 🔄 In Progress
- API integration for dashboard data
- Real-time data updates
- Error handling and loading states

### 📋 Planned
- Real-time notifications
- Advanced filtering and search
- Export functionality
- Advanced analytics charts
- Team collaboration features

## Environment Configuration

### Development
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

### Environment Variables
```javascript
// vite.config.js
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
```

## Backend Integration Checklist

### Authentication
- [ ] Verify JWT token format matches frontend expectations
- [ ] Implement CORS for frontend domain
- [ ] Test login/registration flow
- [ ] Verify email verification process
- [ ] Test token refresh mechanism

### Dashboard Data
- [ ] Implement `/api/dashboard/overview/` endpoint
- [ ] Implement `/api/sites/websites/` endpoint
- [ ] Add performance metrics endpoints
- [ ] Add security status endpoints
- [ ] Implement activity logging

### Real-time Features
- [ ] Set up WebSocket connections for real-time updates
- [ ] Implement notification system
- [ ] Add live status updates

### Error Handling
- [ ] Implement consistent error response format
- [ ] Add proper HTTP status codes
- [ ] Include user-friendly error messages

## Next Steps for Integration

1. **Set up CORS** in Django backend to allow frontend requests
2. **Implement authentication endpoints** matching frontend expectations
3. **Create dashboard data endpoints** to replace dummy data
4. **Add error handling** for API failures
5. **Implement real-time updates** using WebSockets
6. **Test end-to-end flows** for all features
7. **Add loading states** and error boundaries
8. **Implement proper token refresh** mechanism

## Notes

- The frontend is production-ready in terms of UI/UX
- All components are responsive and accessible
- The design system is consistent and scalable
- Authentication flow is fully implemented
- Ready for backend integration
- Uses modern React patterns and best practices
