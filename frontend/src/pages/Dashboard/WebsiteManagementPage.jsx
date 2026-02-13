import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Eye, Globe, Settings, Activity } from 'lucide-react';
import websiteService from '@/services/websiteService';
import authService from '@/services/authService';

export default function WebsiteManagementPage() {
    const [websites, setWebsites] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [showCreateForm, setShowCreateForm] = useState(false);
    const [editingWebsite, setEditingWebsite] = useState(null);
    const [selectedWebsite, setSelectedWebsite] = useState(null);
    const [performanceData, setPerformanceData] = useState(null);
    const [user, setUser] = useState(null);

    // Form state
    const [formData, setFormData] = useState({
        name: '',
        url: '',
        description: '',
        cms_api_url: ''
    });

    // Load websites on component mount
    useEffect(() => {
        // Get current user for role-based permissions
        const currentUser = authService.getCurrentUser();
        setUser(currentUser);
        loadWebsites();
    }, []);

    const loadWebsites = async () => {
        try {
            setLoading(true);
            setError('');
            // Prefer organization-wide listing for admins/managers
            let data = await websiteService.getWebsites();
            if (!data || !Array.isArray(data)) {
                // Fallback to user-accessible websites
                data = await websiteService.getMyWebsites();
            }
            if (data && Array.isArray(data)) {
                setWebsites(data);
            } else {
                setWebsites([]);
            }
        } catch (err) {
            console.log('Websites endpoint not available:', err.message);
            // Fallback to demo data
            setWebsites([
                {
                    id: 1,
                    name: "Demo Website",
                    url: "https://example.com",
                    description: "A demo website for testing",
                    is_verified: true,
                    cms_platform: "wordpress",
                    cms_api_url: "https://example.com/wp-json",
                    created_at: "2024-01-01T00:00:00Z"
                }
            ]);
            setError("Failed to load websites. Some features may not be available.");
        } finally {
            setLoading(false);
        }
    };

    const signalWebsitesChanged = () => {
        try {
            localStorage.setItem('websites_version', String(Date.now()));
        } catch { }
        try {
            window.dispatchEvent(new Event('websites:changed'));
        } catch { }
    };

    const handleCreateWebsite = async (e) => {
        e.preventDefault();
        try {
            setLoading(true);
            const newWebsite = await websiteService.createWebsite(formData);
            // Ensure list reflects the server state
            await loadWebsites();
            signalWebsitesChanged();
            setShowCreateForm(false);
            setFormData({ name: '', url: '', description: '', cms_api_url: '' });
            setError('');
        } catch (err) {
            setError(err.message || 'Failed to create website');
        } finally {
            setLoading(false);
        }
    };

    const handleUpdateWebsite = async (e) => {
        e.preventDefault();
        try {
            setLoading(true);
            const updatedWebsite = await websiteService.updateWebsite(editingWebsite.id, formData);
            await loadWebsites();
            signalWebsitesChanged();
            setEditingWebsite(null);
            setFormData({ name: '', url: '', description: '', cms_api_url: '' });
            setError('');
        } catch (err) {
            setError(err.message || 'Failed to update website');
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteWebsite = async (websiteId) => {
        if (!window.confirm('Are you sure you want to delete this website?')) return;

        try {
            setLoading(true);
            await websiteService.deleteWebsite(websiteId);
            await loadWebsites();
            signalWebsitesChanged();
            setError('');
        } catch (err) {
            setError(err.message || 'Failed to delete website');
        } finally {
            setLoading(false);
        }
    };

    const handleEditClick = (website) => {
        setEditingWebsite(website);
        setFormData({
            name: website.name,
            url: website.url,
            description: website.description || '',
            cms_api_url: website.cms_api_url || ''
        });
    };

    const handleViewPerformance = async (website) => {
        if (!website || !website.id) {
            setError('Invalid website data');
            return;
        }

        try {
            setSelectedWebsite(website);
            const data = await websiteService.getWebsitePerformance(website.id, 30);
            setPerformanceData(data);
        } catch (err) {
            console.log('Performance endpoint not available:', err.message);
            setError('Performance data not available yet');
            setPerformanceData(null);
        }
    };

    const resetForm = () => {
        setFormData({ name: '', url: '', description: '', cms_api_url: '' });
        setEditingWebsite(null);
        setShowCreateForm(false);
    };

    const renderWebsiteForm = (isEdit = false) => (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-6">
            <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
                {isEdit ? 'Edit Website' : 'Add New Website'}
            </h3>
            <form onSubmit={isEdit ? handleUpdateWebsite : handleCreateWebsite} className="space-y-4">
                <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Website Name *
                    </label>
                    <input
                        type="text"
                        id="name"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                        placeholder="Enter website name"
                    />
                </div>

                <div>
                    <label htmlFor="url" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Website URL *
                    </label>
                    <input
                        type="url"
                        id="url"
                        required
                        value={formData.url}
                        onChange={(e) => setFormData(prev => ({ ...prev, url: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                        placeholder="https://example.com"
                    />
                </div>

                <div>
                    <label htmlFor="description" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Description
                    </label>
                    <textarea
                        id="description"
                        value={formData.description}
                        onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                        rows="3"
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                        placeholder="Enter website description"
                    />
                </div>

                <div>
                    <label htmlFor="cms_api_url" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        CMS API URL
                    </label>
                    <input
                        type="url"
                        id="cms_api_url"
                        value={formData.cms_api_url}
                        onChange={(e) => setFormData(prev => ({ ...prev, cms_api_url: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                        placeholder="https://example.com/wp-json (optional)"
                    />
                </div>

                <div className="flex gap-3 pt-2">
                    <button
                        type="submit"
                        disabled={loading}
                        className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
                    >
                        {loading ? 'Saving...' : (isEdit ? 'Update Website' : 'Create Website')}
                    </button>
                    <button
                        type="button"
                        onClick={resetForm}
                        className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-500"
                    >
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    );

    const renderWebsiteCard = (website) => {
        // Guard against null/undefined website objects
        if (!website || typeof website !== 'object') {
            return null;
        }

        return (
            <div key={website.id} className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
                <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                        <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
                            <Globe className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{website.name || 'Unnamed Website'}</h3>
                            <p className="text-sm text-gray-500 dark:text-gray-400 break-all">{website.url || 'No URL'}</p>
                        </div>
                    </div>
                    <div className="flex items-center space-x-2">
                        <button
                            onClick={() => handleViewPerformance(website)}
                            className="p-2 text-gray-500 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400"
                            title="View Performance"
                        >
                            <Activity className="h-5 w-5" />
                        </button>
                        {/* Only show edit and delete buttons for admin users */}
                        {user?.organization_role === 'admin' && (
                            <>
                                <button
                                    onClick={() => handleEditClick(website)}
                                    className="p-2 text-gray-500 hover:text-green-600 dark:text-gray-400 dark:hover:text-green-400"
                                    title="Edit Website"
                                >
                                    <Edit className="h-5 w-5" />
                                </button>
                                <button
                                    onClick={() => handleDeleteWebsite(website.id)}
                                    className="p-2 text-gray-500 hover:text-red-600 dark:text-gray-400 dark:hover:text-red-400"
                                    title="Delete Website"
                                >
                                    <Trash2 className="h-5 w-5" />
                                </button>
                            </>
                        )}
                    </div>
                </div>

                {website.description && (
                    <p className="text-gray-600 dark:text-gray-300 mb-3">{website.description}</p>
                )}

                <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
                    <div className="flex items-center space-x-4">
                        <span className={`px-2 py-1 rounded-full text-xs ${website.is_verified
                            ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                            : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                            }`}>
                            {website.is_verified ? 'Verified' : 'Unverified'}
                        </span>
                        {website.cms_platform && (
                            <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded-full text-xs">
                                {website.cms_platform}
                            </span>
                        )}
                    </div>
                    <span>Added {website.created_at ? new Date(website.created_at).toLocaleDateString() : 'Unknown date'}</span>
                </div>
            </div>
        );
    };

    const renderPerformanceModal = () => {
        if (!selectedWebsite || !performanceData) return null;

        const hasNoData = !Array.isArray(performanceData) || performanceData.length === 0;

        return (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6 max-w-2xl w-full mx-4 max-h-[80vh] overflow-y-auto">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                            Performance Data - {selectedWebsite.name}
                        </h3>
                        <button
                            onClick={() => {
                                setSelectedWebsite(null);
                                setPerformanceData(null);
                            }}
                            className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                        >
                            ✕
                        </button>
                    </div>

                    {hasNoData ? (
                        <p className="text-gray-500 dark:text-gray-400">No performance data available.</p>
                    ) : (
                        <div className="space-y-3">
                            {Array.isArray(performanceData) && performanceData.map((perf, index) => (
                                <div key={`perf-${perf.id || index}-${perf.run_at || Date.now()}`} className="border border-gray-200 dark:border-gray-600 rounded-lg p-3">
                                    <div className="flex justify-between items-center">
                                        <span className="text-sm text-gray-600 dark:text-gray-400">
                                            {perf.run_at ? new Date(perf.run_at).toLocaleString() : 'Unknown time'}
                                        </span>
                                        <span className={`px-2 py-1 rounded-full text-xs ${perf.status_code === 200
                                            ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                                            : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                                            }`}>
                                            {perf.status_code || 'N/A'}
                                        </span>
                                    </div>
                                    <div className="mt-2 text-sm">
                                        <span className="text-gray-500 dark:text-gray-400">Load Time: </span>
                                        <span className="font-medium">{perf.load_time ? `${perf.load_time}s` : 'N/A'}</span>
                                    </div>
                                    {perf.error_message && (
                                        <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                                            Error: {perf.error_message}
                                        </p>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        );
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Website Management</h1>
                    <p className="text-gray-600 dark:text-gray-400">
                        {user?.organization_role === 'admin'
                            ? 'Manage and monitor your websites'
                            : 'View and monitor websites assigned to you'
                        }
                    </p>
                    {user?.organization_role !== 'admin' && (
                        <p className="text-sm text-blue-600 dark:text-blue-400 mt-1">
                            You can view performance data but cannot edit websites
                        </p>
                    )}
                </div>
                {/* Only show Add Website button for admin users */}
                {user?.organization_role === 'admin' && (
                    <button
                        onClick={() => setShowCreateForm(true)}
                        className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        <Plus className="h-5 w-5" />
                        <span>Add Website</span>
                    </button>
                )}
            </div>

            {/* Error Message */}
            {error && (
                <div className="bg-red-100 dark:bg-red-900 border border-red-400 dark:border-red-700 text-red-700 dark:text-red-200 px-4 py-3 rounded">
                    {error}
                </div>
            )}

            {/* Create/Edit Form */}
            {(showCreateForm || editingWebsite) && renderWebsiteForm(!!editingWebsite)}

            {/* Websites Grid */}
            {loading ? (
                <div className="text-center py-12">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                    <p className="mt-4 text-gray-600 dark:text-gray-400">Loading websites...</p>
                </div>
            ) : !Array.isArray(websites) || websites.length === 0 ? (
                <div className="text-center py-12">
                    <Globe className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No websites yet</h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                        {user?.organization_role === 'admin'
                            ? 'Get started by adding your first website'
                            : 'No websites have been assigned to you yet'
                        }
                    </p>
                    {/* Only show Add Website button for admin users */}
                    {user?.organization_role === 'admin' && (
                        <button
                            onClick={() => setShowCreateForm(true)}
                            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                            Add Website
                        </button>
                    )}
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {Array.isArray(websites) && websites
                        .filter(website => website && typeof website === 'object' && website.id)
                        .map(renderWebsiteCard)}
                </div>
            )}

            {/* Performance Modal */}
            {renderPerformanceModal()}
        </div>
    );
}
