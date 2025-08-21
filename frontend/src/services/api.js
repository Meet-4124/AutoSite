const BASE_URL = 'http://localhost:8000/api';

const apiService = {
  async request(endpoint, options = {}) {
    const url = `${BASE_URL}${endpoint}`;
    const { body, ...customConfig } = options;

    const headers = {
      'Content-Type': 'application/json',
    };

    const config = {
      method: body ? 'POST' : 'GET',
      ...customConfig,
      headers: {
        ...headers,
        ...customConfig.headers,
      },
    };

    if (body) {
      config.body = JSON.stringify(body);
    }

    try {
      const response = await fetch(url, config);
      if (!response.ok) {
        const error = await response.json();
        return Promise.reject(error);
      }
      return await response.json();
    } catch (error) {
      return Promise.reject(error);
    }
  },

  login(email, password) {
    return this.request('/auth/login/', {
      body: { email, password },
    });
  },

  register(fullName, email, password) {
    return this.request('/auth/register/user/', {
      body: { full_name: fullName, email, password },
    });
  },

  registerAdmin(fullName, email, password, organizationName) {
    return this.request('/auth/register/admin/', {
      body: { full_name: fullName, email, password, organization_name: organizationName },
    });
  },

  getDashboardOverview() {
    const token = localStorage.getItem('access_token');
    return this.request('/dashboard/overview/', {
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  verifyEmail(email, code) {
    return this.request('/auth/verify-email/', {
      body: { email, code },
    });
  },

  resendVerificationEmail(email) {
    return this.request('/auth/resend-verification/', {
      body: { email },
    });
  },

  logout() {
    const refreshToken = localStorage.getItem('refresh_token');
    return this.request('/auth/logout/', {
      method: 'POST',
      body: { refresh: refreshToken },
    });
  },

  getGoogleAuthConfig() {
    return this.request('/auth/google/config/');
  },

  getProfile() {
    const token = localStorage.getItem('access_token');
    return this.request('/auth/profile/', {
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  googleLoginUser(token) {
    return this.request('/auth/google/user/', {
      method: 'POST',
      body: { token },
    });
  },

  googleLoginAdmin(token, organizationName) {
    return this.request('/auth/google/admin/', {
      method: 'POST',
      body: { token, organization_name: organizationName },
    });
  },

  getWebsites() {
    const token = localStorage.getItem('access_token');
    return this.request('/sites/websites/', {
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  createWebsite(name, url, description) {
    const token = localStorage.getItem('access_token');
    return this.request('/sites/websites/', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: { name, url, description },
    });
  },

  getWebsite(websiteId) {
    const token = localStorage.getItem('access_token');
    return this.request(`/sites/websites/${websiteId}/`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  updateWebsite(websiteId, websiteData) {
    const token = localStorage.getItem('access_token');
    return this.request(`/sites/websites/${websiteId}/`, {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}` },
      body: websiteData,
    });
  },

  patchWebsite(websiteId, websiteData) {
    const token = localStorage.getItem('access_token');
    return this.request(`/sites/websites/${websiteId}/`, {
      method: 'PATCH',
      headers: { Authorization: `Bearer ${token}` },
      body: websiteData,
    });
  },

  deleteWebsite(websiteId) {
    const token = localStorage.getItem('access_token');
    return this.request(`/sites/websites/${websiteId}/`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  verifyWebsite(websiteId, token) {
    const accessToken = localStorage.getItem('access_token');
    return this.request(`/sites/websites/${websiteId}/verify/`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${accessToken}` },
      body: { token },
    });
  },

  getWebsitePerformance(websiteId, days = 30) {
    const token = localStorage.getItem('access_token');
    return this.request(`/sites/websites/${websiteId}/performance/?days=${days}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  getOrganization() {
    const token = localStorage.getItem('access_token');
    return this.request('/sites/organization/', {
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  updateOrganization(name) {
    const token = localStorage.getItem('access_token');
    return this.request('/sites/organization/', {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}` },
      body: { name },
    });
  },

  getOrganizationMembers() {
    const token = localStorage.getItem('access_token');
    return this.request('/sites/organization/members/', {
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  getInvitations() {
    const token = localStorage.getItem('access_token');
    return this.request('/sites/organization/invitations/list/', {
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  createInvitation(invitationData) {
    const token = localStorage.getItem('access_token');
    return this.request('/sites/organization/invitations/', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: invitationData,
    });
  },

  acceptInvitation(token) {
    return this.request(`/sites/invitations/accept/${token}/`);
  },
};

export default apiService;