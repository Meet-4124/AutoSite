import authService from './authService';

class SecurityService {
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

    // Get overall security status for all websites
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
                threats: [],
                security_score: 95
            };
        } catch (error) {
            console.error('Error fetching security status:', error);
            throw error;
        }
    }

    // Get security status for a specific website
    async getWebsiteSecurityStatus(websiteId) {
        try {
            if (!websiteId) {
                throw new Error('Website ID is required');
            }

            // This would be a dedicated website security endpoint
            // For now, return a placeholder
            return {
                website_id: websiteId,
                is_secure: true,
                last_scan: new Date().toISOString(),
                threats_detected: 0,
                security_score: 90,
                recommendations: []
            };
        } catch (error) {
            console.error('Error fetching website security status:', error);
            throw error;
        }
    }

    // Get recent security events
    async getSecurityEvents(limit = 10) {
        try {
            // This would be a dedicated security events endpoint
            // For now, return a placeholder
            return [
                {
                    id: 1,
                    event_type: 'SECURITY_SCAN',
                    message: 'Daily security scan completed successfully',
                    timestamp: new Date().toISOString(),
                    severity: 'info',
                    website_id: null
                }
            ];
        } catch (error) {
            console.error('Error fetching security events:', error);
            throw error;
        }
    }

    // Get security recommendations
    async getSecurityRecommendations() {
        try {
            // This would provide security recommendations based on current status
            return [
                {
                    id: 1,
                    type: 'general',
                    title: 'Enable Two-Factor Authentication',
                    description: 'Consider enabling 2FA for all user accounts to improve security.',
                    priority: 'medium',
                    category: 'authentication'
                },
                {
                    id: 2,
                    type: 'general',
                    title: 'Regular Security Updates',
                    description: 'Ensure all systems and dependencies are regularly updated.',
                    priority: 'high',
                    category: 'maintenance'
                }
            ];
        } catch (error) {
            console.error('Error fetching security recommendations:', error);
            return [];
        }
    }

    // Get security scan history
    async getSecurityScanHistory(websiteId, days = 30) {
        try {
            if (!websiteId) {
                throw new Error('Website ID is required');
            }

            // This would be a dedicated security scan history endpoint
            // For now, return a placeholder
            return [
                {
                    id: 1,
                    scan_date: new Date().toISOString(),
                    scan_type: 'full_scan',
                    status: 'completed',
                    threats_found: 0,
                    scan_duration: 120,
                    details: 'No threats detected during scan'
                }
            ];
        } catch (error) {
            console.error('Error fetching security scan history:', error);
            return [];
        }
    }

    // Calculate security score based on various factors
    calculateSecurityScore(securityData) {
        let score = 100;

        // Deduct points for active threats
        if (securityData.active_threats > 0) {
            score -= securityData.active_threats * 10;
        }

        // Deduct points for outdated scans
        if (securityData.last_scan_date) {
            const lastScan = new Date(securityData.last_scan_date);
            const now = new Date();
            const daysSinceScan = (now - lastScan) / (1000 * 60 * 60 * 24);

            if (daysSinceScan > 7) {
                score -= 20;
            } else if (daysSinceScan > 3) {
                score -= 10;
            }
        }

        return Math.max(0, Math.min(100, score));
    }

    // Get security status color based on score
    getSecurityStatusColor(score) {
        if (score >= 90) return 'text-green-400';
        if (score >= 80) return 'text-blue-400';
        if (score >= 70) return 'text-yellow-400';
        if (score >= 50) return 'text-orange-400';
        return 'text-red-400';
    }

    // Get security status icon based on overall status
    getSecurityStatusIcon(status) {
        switch (status) {
            case 'secure':
                return '🟢';
            case 'mostly_secure':
                return '🟡';
            case 'issues_found':
                return '🟠';
            case 'critical':
                return '🔴';
            default:
                return '⚪';
        }
    }

    // Get threat severity color
    getThreatSeverityColor(severity) {
        switch (severity) {
            case 'low':
                return 'text-blue-400';
            case 'medium':
                return 'text-yellow-400';
            case 'high':
                return 'text-orange-400';
            case 'critical':
                return 'text-red-400';
            default:
                return 'text-gray-400';
        }
    }

    // Check if security data is fresh (within last 24 hours)
    isSecurityDataFresh(lastScanDate) {
        if (!lastScanDate) return false;

        const lastScan = new Date(lastScanDate);
        const now = new Date();
        const hoursDiff = (now - lastScan) / (1000 * 60 * 60);

        return hoursDiff < 24;
    }
}

export default new SecurityService();
