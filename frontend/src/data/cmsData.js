// src/data/cmsData.js - CMS DUMMY DATA (REPLACE WITH API CALLS)
const cmsData = {
  connectedPlatforms: [
    { 
      id: 201, 
      name: "WordPress Main Site", 
      platform: "wordpress",
      url: "https://example.com/wp-admin", 
      status: "active", 
      is_connected: true, 
      last_sync: "2025-08-21T01:30:00Z",
      posts_count: 156,
      sync_status: "synced"
    },
    { 
      id: 202, 
      name: "Blog WordPress", 
      platform: "wordpress",
      url: "https://blog.example.com/wp-admin", 
      status: "active", 
      is_connected: true, 
      last_sync: "2025-08-21T01:15:00Z",
      posts_count: 89,
      sync_status: "synced"
    },
    { 
      id: 203, 
      name: "Company Drupal", 
      platform: "drupal",
      url: "https://company.example.com/admin", 
      status: "warning", 
      is_connected: true, 
      last_sync: "2025-08-21T00:45:00Z",
      posts_count: 67,
      sync_status: "partial"
    },
    { 
      id: 204, 
      name: "News Joomla", 
      platform: "joomla",
      url: "https://news.example.com/administrator", 
      status: "inactive", 
      is_connected: false, 
      last_sync: "2025-08-20T18:00:00Z",
      posts_count: 234,
      sync_status: "failed"
    },
    { 
      id: 205, 
      name: "E-commerce Shopify", 
      platform: "shopify",
      url: "https://store.example.com/admin", 
      status: "active", 
      is_connected: true, 
      last_sync: "2025-08-21T01:45:00Z",
      posts_count: 45,
      sync_status: "synced"
    }
  ],
  
  contentStatistics: {
    totalPosts: 591,
    publishedToday: 12,
    scheduledPosts: 8,
    draftPosts: 23,
    autoPublished: 156,
    manualPublished: 435,
    syncSuccessRate: 94.2,
    lastFullSync: "2025-08-21T01:30:00Z"
  },
  
  publishingAnalytics: {
    selectedPlatformId: 201,
    platforms: {
      201: { 
        name: "WordPress Main Site",
        publishRate: 8.5,
        engagementScore: 89,
        autoPublishSuccess: 96,
        contentOptimization: 92,
        trend: "improving"
      },
      202: { 
        name: "Blog WordPress",
        publishRate: 6.2,
        engagementScore: 76,
        autoPublishSuccess: 89,
        contentOptimization: 88,
        trend: "stable"
      },
      203: { 
        name: "Company Drupal",
        publishRate: 4.1,
        engagementScore: 82,
        autoPublishSuccess: 78,
        contentOptimization: 85,
        trend: "declining"
      }
    }
  },
  
  cmsActivityLogs: [
    { 
      id: 1, 
      log_type: "AUTO_PUBLISH", 
      message: "Successfully auto-published blog post 'AI Trends 2025' to WordPress", 
      timestamp: "2025-08-21T01:30:00Z",
      platform: "WordPress Main Site",
      severity: "success"
    },
    { 
      id: 2, 
      log_type: "SYNC_ERROR", 
      message: "Failed to sync content with Drupal - API connection timeout", 
      timestamp: "2025-08-21T01:15:00Z",
      platform: "Company Drupal",
      severity: "error"
    },
    { 
      id: 3, 
      log_type: "CONTENT_OPTIMIZE", 
      message: "SEO optimization applied to 5 posts on WordPress blog", 
      timestamp: "2025-08-21T01:00:00Z",
      platform: "Blog WordPress",
      severity: "info"
    },
    { 
      id: 4, 
      log_type: "SCHEDULE_PUBLISH", 
      message: "8 posts scheduled for publication across all platforms", 
      timestamp: "2025-08-21T00:45:00Z",
      platform: "All Platforms",
      severity: "info"
    },
    { 
      id: 5, 
      log_type: "PLATFORM_CONNECT", 
      message: "New Shopify store connected successfully", 
      timestamp: "2025-08-21T00:30:00Z",
      platform: "E-commerce Shopify",
      severity: "success"
    },
    { 
      id: 6, 
      log_type: "CONTENT_BACKUP", 
      message: "Weekly content backup completed for all platforms", 
      timestamp: "2025-08-21T00:15:00Z",
      platform: "All Platforms",
      severity: "info"
    },
    { 
      id: 7, 
      log_type: "SYNC_WARNING", 
      message: "Joomla platform connection unstable - monitoring required", 
      timestamp: "2025-08-21T00:00:00Z",
      platform: "News Joomla",
      severity: "warning"
    }
  ]
}

export default cmsData
