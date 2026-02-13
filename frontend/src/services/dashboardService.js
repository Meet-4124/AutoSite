import authService from './authService';

class DashboardService {
    constructor() {
        this.baseURL = 'http://localhost:8000/api';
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

    // Get dashboard overview data
    async getDashboardOverview() {
        try {
            const response = await fetch(`${this.baseURL}/dashboard/overview/`, {
                method: 'GET',
                headers: await this.getAuthHeaders(),
            });
            return await this.handleResponse(response);
        } catch (error) {
            console.error('Error fetching dashboard overview:', error);
            throw error;
        }
    }

    // Get security status for all websites
    async getSecurityStatus() {
        try {
            // This would be a dedicated security endpoint
            // For now, we'll return a placeholder that can be enhanced
            return {
                active_threats: 0,
                total_scans_today: 0,
                last_scan_date: new Date().toISOString(),
                overall_status: 'secure',
                status_message: 'All websites are secure and up to date.',
                threats: []
            };
        } catch (error) {
            console.error('Error fetching security status:', error);
            throw error;
        }
    }

    // Get performance data for a specific website
    async getWebsitePerformance(websiteId, days = 30) {
        try {
            if (!websiteId) {
                throw new Error('Website ID is required');
            }
            const response = await fetch(`${this.baseURL}/sites/websites/${websiteId}/performance/?days=${days}`, {
                method: 'GET',
                headers: await this.getAuthHeaders(),
            });
            const data = await this.handleResponse(response);

            // Process performance data to calculate trends
            if (data && Array.isArray(data) && data.length > 0) {
                return this.processPerformanceData(data);
            }

            return null;
        } catch (error) {
            console.error('Error fetching website performance:', error);
            throw error;
        }
    }

    // Process performance data to calculate trends and latest metrics
    processPerformanceData(performanceLogs) {
        if (!performanceLogs || performanceLogs.length === 0) {
            return null;
        }

        // Sort by date (newest first)
        const sortedLogs = performanceLogs.sort((a, b) => new Date(b.run_at) - new Date(a.run_at));

        // Get latest performance data
        const latest = sortedLogs[0];

        // Calculate trend based on recent performance
        let trend = 'stable';
        if (sortedLogs.length >= 2) {
            const previous = sortedLogs[1];
            const scoreDiff = latest.overall_score - previous.overall_score;
            const lcpDiff = latest.lcp_ms - previous.lcp_ms;

            if (scoreDiff > 5 || lcpDiff < -200) {
                trend = 'improving';
            } else if (scoreDiff < -5 || lcpDiff > 200) {
                trend = 'declining';
            }
        }

        return {
            lcp_ms: latest.lcp_ms,
            inp_ms: latest.inp_ms,
            cls: latest.cls,
            overall_score: latest.overall_score,
            last_updated: latest.run_at,
            trend: trend,
            history: sortedLogs.slice(0, 10) // Keep last 10 entries
        };
    }

    // Get recent activities/logs
    async getRecentActivities(limit = 10) {
        try {
            // This would be a dedicated activities endpoint
            // For now, we'll return a placeholder that can be enhanced
            return [
                {
                    id: 1,
                    log_type: "SYSTEM",
                    message: "Dashboard loaded successfully",
                    timestamp: new Date().toISOString()
                }
            ];
        } catch (error) {
            console.error('Error fetching recent activities:', error);
            throw error;
        }
    }

    // Get aggregated performance data for all websites
    async getAggregatedPerformance() {
        try {
            // This would aggregate performance data across all websites
            // For now, return a placeholder
            return {
                average_score: 85,
                total_websites: 0,
                performance_distribution: {
                    excellent: 0,
                    good: 0,
                    needs_improvement: 0,
                    poor: 0
                }
            };
        } catch (error) {
            console.error('Error fetching aggregated performance:', error);
            throw error;
        }
    }

    // Check if user has permission to view dashboard
    async checkDashboardAccess() {
        try {
            const user = authService.getCurrentUser();
            if (!user) {
                return false;
            }

            // Check if user is admin or manager
            const overview = await this.getDashboardOverview();
            return !!overview;
        } catch (error) {
            console.error('Error checking dashboard access:', error);
            return false;
        }
    }
}

export default new DashboardService();
