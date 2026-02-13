// services/organizationService.js
import authService from "@/services/authService"

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api'

class OrganizationService {
    async handleResponse(response) {
        const contentType = response.headers.get("content-type")

        // Treat 404 as endpoint not available; return null for callers to fallback
        if (response.status === 404) {
            return null
        }

        // If not JSON (e.g., HTML error page), surface a generic error except 404 handled above
        if (!contentType || !contentType.includes("application/json")) {
            throw new Error(`Unexpected response type: ${contentType || 'unknown'}`)
        }

        const data = await response.json()
        if (!response.ok) {
            throw new Error(data.message || `HTTP ${response.status}: ${response.statusText}`)
        }
        return data
    }

    async getOrganization() {
        const response = await fetch(`${API_BASE_URL}/sites/organization/`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                ...authService.getAuthHeaders(),
            },
        })
        return this.handleResponse(response)
    }

    async updateOrganization(payload) {
        const response = await fetch(`${API_BASE_URL}/sites/organization/`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                ...authService.getAuthHeaders(),
            },
            body: JSON.stringify(payload),
        })
        return this.handleResponse(response)
    }

    async getMembers() {
        const response = await fetch(`${API_BASE_URL}/sites/organization/members/`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                ...authService.getAuthHeaders(),
            },
        })
        return this.handleResponse(response)
    }

    async createInvitation(payload) {
        const response = await fetch(`${API_BASE_URL}/sites/organization/invitations/`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                ...authService.getAuthHeaders(),
            },
            body: JSON.stringify(payload),
        })
        return this.handleResponse(response)
    }

    async listInvitations() {
        const response = await fetch(`${API_BASE_URL}/sites/organization/invitations/list/`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                ...authService.getAuthHeaders(),
            },
        })
        return this.handleResponse(response)
    }

    // Public invitation details (no auth required)
    async getInvitationPublic(token) {
        const response = await fetch(`${API_BASE_URL}/sites/invitations/accept/${token}/`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
        })
        return this.handleResponse(response)
    }

    // Claim invitation (auth required)
    async claimInvitation(token) {
        const response = await fetch(`${API_BASE_URL}/sites/invitations/accept/${token}/claim/`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                ...authService.getAuthHeaders(),
            },
            body: JSON.stringify({}),
        })
        return this.handleResponse(response)
    }
}

const organizationService = new OrganizationService()
export default organizationService
