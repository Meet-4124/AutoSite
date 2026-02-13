// data/dummyData.js
export const dashboardData = {
  // Dashboard Overview API: /api/dashboard/overview/
  overview: {
    total_websites: 5,
    unverified_websites: 1,
    total_members: 12,
    recent_activities: [
      {
        id: 1,
        log_type: "SECURITY_SCAN",
        message: "Security scan completed for example.com - All clear",
        timestamp: "2025-08-20T18:30:00Z"
      },
      {
        id: 2,
        log_type: "PERFORMANCE_ALERT",
        message: "LCP score improved for mystore.com - Now 1.2s",
        timestamp: "2025-08-20T17:45:00Z"
      },
      {
        id: 3,
        log_type: "FACT_CHECK",
        message: "AI Sentinel detected potential misinformation on blog.example.com",
        timestamp: "2025-08-20T16:20:00Z"
      },
      {
        id: 4,
        log_type: "WEBSITE_ADDED",
        message: "New website 'portfolio.dev' added to monitoring",
        timestamp: "2025-08-20T15:10:00Z"
      },
      {
        id: 5,
        log_type: "SECURITY_THREAT",
        message: "Potential malware detected on oldsite.com - Investigating",
        timestamp: "2025-08-20T14:30:00Z"
      }
    ]
  },

  // Websites API: /api/sites/websites/
  websites: [
    {
      id: 101,
      name: "Example Portfolio",
      url: "https://example.com",
      description: "Main portfolio website",
      is_verified: true,
      cms_platform: "wordpress",
      created_at: "2025-08-15T10:00:00Z",
      status: "active",
      last_scan: "2025-08-20T18:30:00Z"
    },
    {
      id: 102,
      name: "My Store",
      url: "https://mystore.com",
      description: "E-commerce platform",
      is_verified: true,
      cms_platform: "shopify",
      created_at: "2025-08-10T14:20:00Z",
      status: "active",
      last_scan: "2025-08-20T17:45:00Z"
    },
    {
      id: 103,
      name: "Blog Site",
      url: "https://blog.example.com",
      description: "Personal blog",
      is_verified: false,
      cms_platform: "ghost",
      created_at: "2025-08-18T09:15:00Z",
      status: "pending_verification",
      last_scan: null
    },
    {
      id: 104,
      name: "Portfolio Dev",
      url: "https://portfolio.dev",
      description: "Development portfolio",
      is_verified: true,
      cms_platform: "static",
      created_at: "2025-08-20T15:10:00Z",
      status: "active",
      last_scan: "2025-08-20T16:00:00Z"
    },
    {
      id: 105,
      name: "Old Site",
      url: "https://oldsite.com",
      description: "Legacy website",
      is_verified: true,
      cms_platform: "wordpress",
      created_at: "2025-07-25T11:30:00Z",
      status: "issues_detected",
      last_scan: "2025-08-20T14:30:00Z"
    }
  ],

  // Security Status Data
  security: {
    active_threats: 1,
    total_scans_today: 8,
    last_scan_date: "2025-08-20T18:30:00Z",
    overall_status: "mostly_secure", // "secure", "mostly_secure", "issues_found", "critical"
    status_message: "1 potential threat detected. All other sites secure.",
    threats: [
      {
        website_id: 105,
        threat_type: "potential_malware",
        severity: "medium",
        description: "Suspicious file detected in uploads directory"
      }
    ]
  },

  // Performance Data: /api/sites/websites/{id}/performance/
  performance: {
    selectedWebsiteId: 101,
    websites: {
      101: {
        lcp_ms: 1150,
        inp_ms: 95,
        cls: 0.08,
        overall_score: 89,
        last_updated: "2025-08-20T18:30:00Z",
        trend: "improving" // "improving", "stable", "declining"
      },
      102: {
        lcp_ms: 1250,
        inp_ms: 120,
        cls: 0.12,
        overall_score: 82,
        last_updated: "2025-08-20T17:45:00Z",
        trend: "stable"
      },
      104: {
        lcp_ms: 890,
        inp_ms: 75,
        cls: 0.05,
        overall_score: 95,
        last_updated: "2025-08-20T16:00:00Z",
        trend: "improving"
      },
      105: {
        lcp_ms: 2100,
        inp_ms: 180,
        cls: 0.25,
        overall_score: 65,
        last_updated: "2025-08-20T14:30:00Z",
        trend: "declining"
      }
    }
  },

  // User data (from localStorage)
  user: {
    id: 1,
    email: "admin@example.com",
    full_name: "John Doe",
    organization_role: "admin",
    organization_name: "Example Organization"
  }
}
