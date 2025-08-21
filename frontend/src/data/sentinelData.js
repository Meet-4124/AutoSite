// src/data/sentinelData.js - SENTINEL DUMMY DATA (REPLACE WITH API CALLS)
const sentinelData = {
  monitoredPages: [
    { 
      id: 101, 
      title: "Homepage", 
      url: "https://example.com/home", 
      status: "active", 
      is_verified: true, 
      last_scan: "2025-08-21T01:30:00Z",
      credibility_score: 98,
      issues_found: 0
    },
    { 
      id: 102, 
      title: "AI Trends Article", 
      url: "https://example.com/blog/ai-trends", 
      status: "active", 
      is_verified: true, 
      last_scan: "2025-08-21T01:15:00Z",
      credibility_score: 92,
      issues_found: 2
    },
    { 
      id: 103, 
      title: "Tech News Update", 
      url: "https://example.com/news/tech", 
      status: "pending_verification", 
      is_verified: false, 
      last_scan: null,
      credibility_score: 87,
      issues_found: 1
    },
    { 
      id: 104, 
      title: "About Us", 
      url: "https://example.com/about", 
      status: "active", 
      is_verified: true, 
      last_scan: "2025-08-21T00:45:00Z",
      credibility_score: 100,
      issues_found: 0
    }
  ],
  
  contentAnalytics: {
    selectedPageId: 101,
    externalScripts: 12,
    internalScripts: 8,
    wordCount: 2847,
    factChecks: 15,
    misinformationFlags: 0,
    lastAnalyzed: "2025-08-21T01:30:00Z"
  },
  
  credibilityTrends: {
    selectedPageId: 101,
    pages: {
      101: { 
        credibilityScore: 98, 
        trend: "improving",
        factsVerified: 156,
        flagsResolved: 12,
        trendPercentage: 8
      },
      102: { 
        credibilityScore: 92, 
        trend: "stable",
        factsVerified: 89,
        flagsResolved: 8,
        trendPercentage: 2
      }
    }
  },
  
  sentinelLogs: [
    { 
      id: 1, 
      log_type: "FACT_CHECK", 
      message: "Content fact-checking completed for homepage - All claims verified", 
      timestamp: "2025-08-21T01:30:00Z",
      page: "/home",
      severity: "success"
    },
    { 
      id: 2, 
      log_type: "MISINFORMATION", 
      message: "Potential misinformation detected in AI trends article - flagged for review", 
      timestamp: "2025-08-21T01:15:00Z",
      page: "/blog/ai-trends",
      severity: "warning"
    },
    { 
      id: 3, 
      log_type: "CONTENT_SCAN", 
      message: "AI Sentinel scan completed for tech news section", 
      timestamp: "2025-08-21T01:00:00Z",
      page: "/news",
      severity: "info"
    },
    { 
      id: 4, 
      log_type: "BIAS_DETECTION", 
      message: "Political bias detected in news content - credibility score reduced", 
      timestamp: "2025-08-21T00:45:00Z",
      page: "/news/tech",
      severity: "warning"
    },
    { 
      id: 5, 
      log_type: "SOURCE_VERIFY", 
      message: "All sources verified for about page content", 
      timestamp: "2025-08-21T00:30:00Z",
      page: "/about",
      severity: "success"
    },
    { 
      id: 6, 
      log_type: "MISINFORMATION", 
      message: "Unreliable source detected - content flagged for manual review", 
      timestamp: "2025-08-21T00:15:00Z",
      page: "/blog/ai-trends",
      severity: "error"
    },
    { 
      id: 7, 
      log_type: "CONTENT_SCAN", 
      message: "Weekly AI Sentinel audit completed successfully", 
      timestamp: "2025-08-21T00:00:00Z",
      page: "All pages",
      severity: "info"
    }
  ]
}

export default sentinelData
