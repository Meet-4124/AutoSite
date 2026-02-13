import authService from './authService';

class WebsiteService {
    constructor() {
        this.baseURL = 'http://localhost:8000/api/sites';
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

    // Normalize list-like responses to a flat array
    normalizeList(data) {
        if (!data) return [];
        if (Array.isArray(data)) return data;
        if (Array.isArray(data.results)) return data.results;
        if (Array.isArray(data.data)) return data.data;
        if (Array.isArray(data.items)) return data.items;
        return [];
    }

    // List all websites user has access to (org-wide for admins/managers)
    async getWebsites() {
        try {
            const response = await fetch(`${this.baseURL}/websites/`, {
                method: 'GET',
                headers: await this.getAuthHeaders(),
            });
            const data = await this.handleResponse(response);
            return this.normalizeList(data);
        } catch (error) {
            console.error('Error fetching websites:', error);
            throw error;
        }
    }

    // List websites the authenticated user is allowed to access
    async getMyWebsites() {
        try {
            const response = await fetch(`${this.baseURL}/websites/mine/`, {
                method: 'GET',
                headers: await this.getAuthHeaders(),
            });
            const data = await this.handleResponse(response);
            return this.normalizeList(data);
        } catch (error) {
            console.error('Error fetching my websites:', error);
            throw error;
        }
    }

    // Create a new website
    async createWebsite(websiteData) {
        try {
            const response = await fetch(`${this.baseURL}/websites/`, {
                method: 'POST',
                headers: await this.getAuthHeaders(),
                body: JSON.stringify(websiteData),
            });
            return await this.handleResponse(response);
        } catch (error) {
            console.error('Error creating website:', error);
            throw error;
        }
    }

    // Get website details
    async getWebsite(websiteId) {
        try {
            const response = await fetch(`${this.baseURL}/websites/${websiteId}/`, {
                method: 'GET',
                headers: await this.getAuthHeaders(),
            });
            return await this.handleResponse(response);
        } catch (error) {
            console.error('Error fetching website:', error);
            throw error;
        }
    }

    // Update website details
    async updateWebsite(websiteId, websiteData) {
        try {
            const response = await fetch(`${this.baseURL}/websites/${websiteId}/`, {
                method: 'PUT',
                headers: await this.getAuthHeaders(),
                body: JSON.stringify(websiteData),
            });
            return await this.handleResponse(response);
        } catch (error) {
            console.error('Error updating website:', error);
            throw error;
        }
    }

    // Delete website
    async deleteWebsite(websiteId) {
        try {
            const response = await fetch(`${this.baseURL}/websites/${websiteId}/`, {
                method: 'DELETE',
                headers: await this.getAuthHeaders(),
            });
            if (response.status === 204) {
                return { success: true, message: 'Website deleted successfully' };
            }
            return await this.handleResponse(response);
        } catch (error) {
            console.error('Error deleting website:', error);
            throw error;
        }
    }

    // Get website performance data
    async getWebsitePerformance(websiteId, days = 30) {
        try {
            if (!websiteId || websiteId === 'undefined') {
                throw new Error('Invalid website ID');
            }
            const response = await fetch(`${this.baseURL}/websites/${websiteId}/performance/?days=${days}`, {
                method: 'GET',
                headers: await this.getAuthHeaders(),
            });
            const data = await this.handleResponse(response);
            return this.normalizeList(data);
        } catch (error) {
            console.error('Error fetching website performance:', error);
            throw error;
        }
    }
}

export default new WebsiteService();
