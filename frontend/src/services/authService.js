// services/authService.js
const API_BASE_URL = 'http://localhost:8000/api';

class AuthService {
    // Helper method to handle API responses
    async handleResponse(response) {
        const data = await response.json();

        if (!response.ok) {
            // Handle different error scenarios
            if (response.status === 400) {
                throw new Error(data.message || 'Invalid request data');
            } else if (response.status === 401) {
                throw new Error('Authentication failed');
            } else if (response.status === 403) {
                throw new Error('Access denied');
            } else if (response.status === 404) {
                throw new Error('Resource not found');
            } else if (response.status >= 500) {
                throw new Error('Server error. Please try again later.');
            } else {
                throw new Error(data.message || 'An error occurred');
            }
        }

        return data;
    }

    // Helper method to make API requests
    async makeRequest(endpoint, options = {}) {
        const url = `${API_BASE_URL}${endpoint}`;
        const config = {
            headers: {
                'Content-Type': 'application/json',
                ...options.headers,
            },
            ...options,
        };

        try {
            const response = await fetch(url, config);
            return await this.handleResponse(response);
        } catch (error) {
            if (error.name === 'TypeError' && error.message.includes('fetch')) {
                throw new Error('Network error. Please check your connection.');
            }
            throw error;
        }
    }

    // Admin Registration
    async registerAdmin(userData) {
        const payload = {
            email: userData.email,
            password: userData.password,
            full_name: userData.fullName,
            organization_name: userData.organizationName,
        };

        return await this.makeRequest('/auth/register/admin/', {
            method: 'POST',
            body: JSON.stringify(payload),
        });
    }

    // User Registration
    async registerUser(userData) {
        const payload = {
            email: userData.email,
            password: userData.password,
            full_name: userData.fullName,
        };

        // Add invitation token if provided
        if (userData.invitationToken) {
            payload.invitation_token = userData.invitationToken;
        }

        return await this.makeRequest('/auth/register/user/', {
            method: 'POST',
            body: JSON.stringify(payload),
        });
    }

    // Login
    async login(credentials) {
        const payload = {
            email: credentials.email,
            password: credentials.password,
        };

        const response = await this.makeRequest('/auth/login/', {
            method: 'POST',
            body: JSON.stringify(payload),
        });

        // Store tokens and user data in localStorage
        if (response.success && response.tokens) {
            localStorage.setItem('access_token', response.tokens.access);
            localStorage.setItem('refresh_token', response.tokens.refresh);
            localStorage.setItem('user', JSON.stringify(response.user));
        }

        return response;
    }

    // Logout
    async logout() {
        const refreshToken = localStorage.getItem('refresh_token');

        if (refreshToken) {
            try {
                await this.makeRequest('/auth/logout/', {
                    method: 'POST',
                    headers: {
                        'Authorization': `Bearer ${localStorage.getItem('access_token')}`,
                    },
                    body: JSON.stringify({ refresh: refreshToken }),
                });
            } catch (error) {
                console.error('Logout API error:', error);
                // Continue with local cleanup even if API call fails
            }
        }

        // Clear local storage
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        localStorage.removeItem('user');
    }

    // Email Verification
    async verifyEmail(email, code) {
        const payload = {
            email: email,
            code: code,
        };

        return await this.makeRequest('/auth/verify-email/', {
            method: 'POST',
            body: JSON.stringify(payload),
        });
    }

    // Resend Verification Email
    async resendVerification(email) {
        const payload = {
            email: email,
        };

        return await this.makeRequest('/auth/resend-verification/', {
            method: 'POST',
            body: JSON.stringify(payload),
        });
    }

    // Get User Profile
    async getProfile() {
        return await this.makeRequest('/auth/profile/', {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('access_token')}`,
            },
        });
    }

    // Refresh Token
    async refreshToken() {
        const refreshToken = localStorage.getItem('refresh_token');

        if (!refreshToken) {
            throw new Error('No refresh token available');
        }

        const response = await this.makeRequest('/auth/token/refresh/', {
            method: 'POST',
            body: JSON.stringify({ refresh: refreshToken }),
        });

        // Update access token in localStorage
        if (response.access) {
            localStorage.setItem('access_token', response.access);
        }

        return response;
    }

    // Google OAuth Config
    async getGoogleOAuthConfig() {
        return await this.makeRequest('/auth/google/config/', {
            method: 'GET',
        });
    }

    // Google OAuth Admin
    async googleOAuthAdmin(token, organizationName) {
        const payload = {
            token: token,
            organization_name: organizationName,
        };

        const response = await this.makeRequest('/auth/google/admin/', {
            method: 'POST',
            body: JSON.stringify(payload),
        });

        // Store tokens and user data if successful
        if (response.success && response.tokens) {
            localStorage.setItem('access_token', response.tokens.access);
            localStorage.setItem('refresh_token', response.tokens.refresh);
            localStorage.setItem('user', JSON.stringify(response.user));
        }

        return response;
    }

    // Google OAuth User
    async googleOAuthUser(token, invitationToken = null) {
        const payload = {
            token: token,
        };

        if (invitationToken) {
            payload.invitation_token = invitationToken;
        }

        const response = await this.makeRequest('/auth/google/user/', {
            method: 'POST',
            body: JSON.stringify(payload),
        });

        // Store tokens and user data if successful
        if (response.success && response.tokens) {
            localStorage.setItem('access_token', response.tokens.access);
            localStorage.setItem('refresh_token', response.tokens.refresh);
            localStorage.setItem('user', JSON.stringify(response.user));
        }

        return response;
    }

    // Check if user is authenticated
    isAuthenticated() {
        const token = localStorage.getItem('access_token');
        return !!token;
    }

    // Get current user from localStorage
    getCurrentUser() {
        const userStr = localStorage.getItem('user');
        return userStr ? JSON.parse(userStr) : null;
    }

    // Get access token
    getAccessToken() {
        return localStorage.getItem('access_token');
    }

    // Set auth headers for API requests
    getAuthHeaders() {
        const token = this.getAccessToken();
        return token ? { 'Authorization': `Bearer ${token}` } : {};
    }
}

// Create and export a singleton instance
const authService = new AuthService();
export default authService;
