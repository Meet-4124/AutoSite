import authService from './authService';

class SentinelService {
    constructor() {
        this.baseURL = 'http://localhost:8000/api/sentinel';
    }

    async getAuthHeaders() {
        const token = localStorage.getItem('access_token');
        if (!token) {
            throw new Error('No access token found');
        }
        return {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
        };
    }

    async handleResponse(response) {
        const contentType = response.headers.get("content-type");
        
        // Handle authentication errors
        if (response.status === 401) {
            // Try to refresh the token
            try {
                await authService.refreshToken();
                // Retry the request with new token
                return null; // Signal to retry
            } catch (refreshError) {
                console.error('Token refresh failed:', refreshError);
                // Clear invalid tokens and redirect to login
                authService.logout();
                window.location.href = '/login';
                throw new Error('Authentication expired. Please login again.');
            }
        }
        
        if (response.status === 404) {
            console.log(`Endpoint not found: ${response.url}`);
            return null;
        }
        if (!contentType || !contentType.includes("application/json")) {
            throw new Error(`Unexpected response type: ${contentType || 'unknown'}`);
        }
        const data = await response.json();
        if (!response.ok) {
            throw new Error(data.message || data.detail || `HTTP ${response.status}: ${response.statusText}`);
        }
        return data;
    }

    // Helper method to make authenticated requests with retry logic
    async makeAuthenticatedRequest(url, options = {}) {
        try {
            const headers = await this.getAuthHeaders();
            const response = await fetch(url, {
                ...options,
                headers: { ...headers, ...options.headers }
            });
            
            let data = await this.handleResponse(response);
            
            // If handleResponse returns null, it means we need to retry with new token
            if (data === null) {
                const newHeaders = await this.getAuthHeaders();
                const retryResponse = await fetch(url, {
                    ...options,
                    headers: { ...newHeaders, ...options.headers }
                });
                data = await this.handleResponse(retryResponse);
            }
            
            return data;
        } catch (error) {
            console.error('Request failed:', error);
            throw error;
        }
    }

    // === FACT CHECKING ===

    // Get fact checks for a specific website
    async getWebsiteFactChecks(websiteId) {
        try {
            const data = await this.makeAuthenticatedRequest(`${this.baseURL}/websites/${websiteId}/fact-checks/`, {
                method: 'GET'
            });

            // Ensure we always return an array
            if (Array.isArray(data)) {
                return data;
            } else if (data && typeof data === 'object') {
                if (Array.isArray(data.results)) return data.results;
                if (Array.isArray(data.data)) return data.data;
                if (Array.isArray(data.items)) return data.items;
                return [];
            } else {
                return [];
            }
        } catch (error) {
            console.error('Error fetching fact checks:', error);
            return [];
        }
    }

    // Run fact check on a website
    async runFactCheck(websiteId) {
        try {
            return await this.makeAuthenticatedRequest(`${this.baseURL}/websites/${websiteId}/run_fact_check/`, {
                method: 'POST'
            });
        } catch (error) {
            console.error('Error running fact check:', error);
            throw error;
        }
    }

    // === WEBSITE MONITORING ===

    // in your SentinelService class

async getMonitoredPageDashboard(websiteId) {
    try {
        const data = await this.makeAuthenticatedRequest(`${this.baseURL}/dashboard/${websiteId}/`, {
            method: 'GET'
        });

        // Helper function to safely parse JSON strings
        const parseJsonField = (field) => {
            if (typeof field === 'string') {
                try {
                    return JSON.parse(field); // Parse the string into an object
                } catch (e) {
                    console.error('Failed to parse JSON string:', field, e);
                    return {}; // Return empty object on parsing error
                }
            }
            return field || {}; // Return as-is if already an object, or default to {}
        };

        if (data && typeof data === 'object') {
            const sentinelData = parseJsonField(data.sentinel_data);
            const integrityData = parseJsonField(data.integrity_data);
            const vitalsData = parseJsonField(data.vitals_data);

            return {
                id: data.id || websiteId,
                page_url: data.page_url || '',
                last_scanned_at: data.last_scanned_at || null,
                
                // Use the parsed data
                sentinel_data: sentinelData,
                integrity_data: integrityData,
                vitals_data: vitalsData,
                
                // Extract specific fields for easy access
                word_count: sentinelData.word_count || 0,
                external_scripts: sentinelData.external_scripts || [],
                inline_script_hashes: sentinelData.inline_script_hashes || [],

                
                broken_links: integrityData.broken_links || [],
                missing_images: integrityData.missing_images || [],
                missing_alt_texts: integrityData.missing_alt_texts || [],

                // Counts can be derived or kept if API provides them
                broken_links_count: integrityData.broken_links?.length || 0,
                missing_images_count: integrityData.missing_images?.length || 0,
                missing_alt_texts_count: integrityData.missing_alt_texts?.length || 0,
            };
        } else {
            // Return default structure if no data
            return {
                id: websiteId,
                page_url: '',
                last_scanned_at: null,
                sentinel_data: {},
                integrity_data: {},
                vitals_data: {},
                word_count: 0,
                external_scripts: [],
                inline_script_hashes: [],
                broken_links: [],
                missing_images: [],
                missing_alt_texts: [],
                broken_links_count: 0,
                missing_images_count: 0,
                missing_alt_texts_count: 0,
            };
        }
    } catch (error) {
        console.error('Error fetching monitored page dashboard:', error);
        // Return a consistent empty structure on error
        return {
            id: websiteId,
            page_url: '',
            last_scanned_at: null,
            sentinel_data: {},
            integrity_data: {},
            vitals_data: {},
            word_count: 0,
            external_scripts: [],
            inline_script_hashes: [],
            broken_links: [],
            missing_images: [],
            missing_alt_texts: [],
            broken_links_count: 0,
            missing_images_count: 0,
            missing_alt_texts_count: 0,
        };
    }
}

    // Start website crawl/scan
    async startWebsiteCrawl(websiteId) {
        try {
            return await this.makeAuthenticatedRequest(`${this.baseURL}/websites/${websiteId}/crawl/`, {
                method: 'POST'
            });
        } catch (error) {
            console.error('Error starting website crawl:', error);
            throw error;
        }
    }

    // === EXTERNAL SCRIPTS ===

    // Get external script logs for a website
    async getExternalScriptLogs(websiteId) {
        try {
            const dashboardData = await this.getMonitoredPageDashboard(websiteId);
            const data=dashboardData.external_scripts
            // Ensure we always return an array
            if (Array.isArray(data)) {
                return data;
            } else if (data && typeof data === 'object') {
                if (Array.isArray(data.results)) return data.results;
                if (Array.isArray(data.data)) return data.data;
                if (Array.isArray(data.items)) return data.items;
                return [];
            } else {
                return [];
            }
        } catch (error) {
            console.error('Error fetching external script logs:', error);
            return [];
        }
    }

    // Update external script status
    async updateExternalScriptStatus(scriptId, status) {
        try {
            return await this.makeAuthenticatedRequest(`${this.baseURL}/external-scripts/${scriptId}/`, {
                method: 'PATCH',
                body: JSON.stringify({ status }),
            });
        } catch (error) {
            console.error('Error updating external script status:', error);
            throw error;
        }
    }

    // === WORD COUNT MONITORING ===

    // Get word count logs for a website
    async getWordCountLogs(websiteId) {
        try {
            const data = await this.makeAuthenticatedRequest(`${this.baseURL}/websites/${websiteId}/word-counts/`, {
                method: 'GET'
            });

            // Ensure we always return an array
            if (Array.isArray(data)) {
                return data;
            } else if (data && typeof data === 'object') {
                if (Array.isArray(data.results)) return data.results;
                if (Array.isArray(data.data)) return data.data;
                if (Array.isArray(data.items)) return data.items;
                return [];
            } else {
                return [];
            }
        } catch (error) {
            console.error('Error fetching word count logs:', error);
            return [];
        }
    }

    // === ALERT HANDLING ===

    // Handle alert actions (approve/ignore)
    async handleAlertAction(logId, action) {
        try {
            return await this.makeAuthenticatedRequest(`${this.baseURL}/alert/${logId}/handle/`, {
                method: 'POST',
                body: JSON.stringify({ action }),
            });
        } catch (error) {
            console.error('Error handling alert action:', error);
            throw error;
        }
    }

    // === INTEGRITY MONITORING ===

    // Get integrity data from monitored page
    async getIntegrityData(websiteId) {
        try {
            const dashboardData = await this.getMonitoredPageDashboard(websiteId);
            return {
                broken_links: dashboardData.integrity_data?.broken_links || [],
                missing_images: dashboardData.integrity_data?.missing_images || [],
                missing_alt_texts: dashboardData.integrity_data?.missing_alt_texts || [],
                word_count: dashboardData.sentinel_data?.word_count || 0,
                external_scripts: dashboardData.sentinel_data?.external_scripts || [],
                inline_script_hashes: dashboardData.sentinel_data?.inline_script_hashes || [],
                last_scanned_at: dashboardData.last_scanned_at,
                broken_links_count: dashboardData.broken_links_count || 0,
                missing_images_count: dashboardData.missing_images_count || 0,
                missing_alt_texts_count: dashboardData.missing_alt_texts_count || 0
            };
        } catch (error) {
            console.error('Error fetching integrity data:', error);
            throw error;
        }
    }

    // === WEBSITE LIST ===

    // Check if user is authenticated
    isAuthenticated() {
        return authService.isAuthenticated();
    }

    // Get authentication status and handle redirects
    checkAuthStatus() {
        if (!this.isAuthenticated()) {
            console.log('User not authenticated, redirecting to login');
            window.location.href = '/login';
            return false;
        }
        return true;
    }

    // Get list of websites for sentinel monitoring
    async getWebsites() {
        try {
            // Check if user is authenticated first
            if (!this.checkAuthStatus()) {
                return [];
            }

            console.log('Fetching websites from:', `${this.baseURL}/websites/`);
            const data = await this.makeAuthenticatedRequest(`${this.baseURL}/websites/`, {
                method: 'GET'
            });
            
            console.log('Websites response:', data);
            
            // Ensure we always return an array
            if (Array.isArray(data)) {
                return data;
            } else if (data && typeof data === 'object') {
                // Handle paginated responses or other object formats
                if (Array.isArray(data.results)) return data.results;
                if (Array.isArray(data.data)) return data.data;
                if (Array.isArray(data.items)) return data.items;
                // If it's an object but not an array, return empty array
                return [];
            } else {
                // If data is null, undefined, or not an object, return empty array
                return [];
            }
        } catch (error) {
            console.error('Error fetching websites:', error);
            
            // If it's an authentication error, redirect to login
            if (error.message.includes('Authentication expired') || error.message.includes('No access token found')) {
                console.log('Authentication error, redirecting to login');
                window.location.href = '/login';
                return [];
            }
            
            // Return empty array on error instead of throwing
            return [];
        }
    }

    // === DEBUG & TESTING ===

    // Test scan debug endpoint
    async testScanDebug(websiteId) {
        try {
            return await this.makeAuthenticatedRequest(`${this.baseURL}/websites/${websiteId}/debug-scan/`, {
                method: 'GET'
            });
        } catch (error) {
            console.error('Error testing scan debug:', error);
            throw error;
        }
    }

    // === UTILITY METHODS ===

    // Get scan status and progress
    getScanStatus(websiteId) {
        // This could be enhanced with WebSocket or polling for real-time status
        return {
            isScanning: false, // Would be updated via WebSocket or polling
            progress: 0,
            estimatedTime: null,
            currentStep: null
        };
    }

    // Format integrity data for display
    formatIntegrityData(data) {
        return {
            totalIssues: (data.broken_links_count || 0) +
                (data.missing_images_count || 0) +
                (data.missing_alt_texts_count || 0),
            criticalIssues: data.broken_links_count || 0,
            brokenLinks: data.broken_links_count || 0,
            missingAlts: data.missing_alt_texts_count || 0,
            missingImages: data.missing_images_count || 0,
            lastScan: data.last_scanned_at,
            nextScan: this.calculateNextScanTime(data.last_scanned_at)
        };
    }

    // Calculate next scan time (assuming daily scans)
    calculateNextScanTime(lastScanTime) {
        if (!lastScanTime) return null;
        const lastScan = new Date(lastScanTime);
        const nextScan = new Date(lastScan);
        nextScan.setDate(nextScan.getDate() + 1);
        return nextScan.toISOString();
    }

    // Get alert summary for dashboard
    async getAlertSummary(websiteId) {
        try {
            // This would integrate with the GuardianLogEntry system
            // For now, return a placeholder
            return {
                totalAlerts: 0,
                criticalAlerts: 0,
                pendingActions: 0,
                recentAlerts: []
            };
        } catch (error) {
            console.error('Error fetching alert summary:', error);
            return {
                totalAlerts: 0,
                criticalAlerts: 0,
                pendingActions: 0,
                recentAlerts: []
            };
        }
    }
}

export default new SentinelService();
