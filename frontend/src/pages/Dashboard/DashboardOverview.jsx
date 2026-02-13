import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Globe,
  Shield,
  Activity,
  AlertTriangle,
  CheckCircle,
  Clock,
  RefreshCw,
  AlertCircle,
  Star,
  BarChart3,
  Target,
  Link, Image, Code, Zap, FileText, Eye
} from "lucide-react";

export default function DashboardOverview() {
  const [websites, setWebsites] = useState([]);
  const [dashboardOverview, setDashboardOverview] = useState(null);
  const [selectedWebsite, setSelectedWebsite] = useState(null);
  const [performanceData, setPerformanceData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => { loadDashboardData(); }, []);
  useEffect(() => {
    if (selectedWebsite) loadPerformanceData(selectedWebsite);
    else setPerformanceData(null);
  }, [selectedWebsite]);

  const loadDashboardData = async () => {
    try {
      setLoading(true); setError('');
      const token = localStorage.getItem('access_token');
      if (!token) throw new Error('Authentication token not found. Please log in.');

      const backendURL = 'http://localhost:8000';
      const headers = {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      };

      const [websitesResponse, overviewResponse] = await Promise.all([
        fetch(`${backendURL}/api/sites/websites/`, { headers }),
        fetch(`${backendURL}/api/dashboard/overview/`, { headers })
      ]);

      if (websitesResponse.ok) {
        const websitesData = await websitesResponse.json();
        setWebsites(websitesData.results);
        if (websitesData.results && websitesData.results.length > 0 && !selectedWebsite) {
          setSelectedWebsite(websitesData.results[0].id);
        }
      } else {
        throw new Error(`Failed to fetch websites: ${websitesResponse.status} ${websitesResponse.statusText}`);
      }

      if (overviewResponse.ok) {
        const overviewData = await overviewResponse.json();
        setDashboardOverview(overviewData);
      } else {
        throw new Error(`Failed to fetch dashboard overview: ${overviewResponse.status} ${overviewResponse.statusText}`);
      }
    } catch (err) {
      setError(
        err.message.includes('Failed to fetch')
          ? 'Cannot connect to the backend. Please ensure the server is running on http://localhost:8000.'
          : err.message
      );

      setWebsites([
        { id: 1, name: "Example (Fallback)", url: "https://example.com", is_verified: true, created_at: new Date().toISOString() },
      ]);
      setDashboardOverview({
        total_websites: 1,
        unverified_websites: 0,
        total_members: 1,
        recent_activities: [{ id: 1, log_type: "INFO", message: "Dashboard loaded with fallback data due to an error.", timestamp: new Date().toISOString() }]
      });
    } finally {
      setLoading(false);
    }
  };

  const loadPerformanceData = async (websiteId) => {
    try {
      const token = localStorage.getItem('access_token');
      if (!token || !websiteId) return;

      setPerformanceData(null);

      const backendURL = 'http://localhost:8000';
      const response = await fetch(`${backendURL}/api/sites/websites/${websiteId}/performance/?days=7`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });

      if (!response.ok) {
        setPerformanceData(null);
        return;
      }

      const data = await response.json();
      if (data && Array.isArray(data) && data.length > 0) {
        const latest = data[0];
        const trend = data.length >= 2
          ? (data[0].overall_score > data[1].overall_score ? 'improving' : 'declining')
          : 'stable';

        let gradeInfo;
        if (latest.overall_score >= 90) gradeInfo = { grade: 'A', bg: 'bg-green-100 dark:bg-green-900/20', color: 'text-green-800 dark:text-green-200' };
        else if (latest.overall_score >= 80) gradeInfo = { grade: 'B', bg: 'bg-blue-100 dark:bg-blue-900/20', color: 'text-blue-800 dark:text-blue-200' };
        else if (latest.overall_score >= 70) gradeInfo = { grade: 'C', bg: 'bg-yellow-100 dark:bg-yellow-900/20', color: 'text-yellow-800 dark:text-yellow-200' };
        else gradeInfo = { grade: 'D', bg: 'bg-red-100 dark:bg-red-900/20', color: 'text-red-800 dark:text-red-200' };

        setPerformanceData({
          ...latest,
          trend,
          grade: gradeInfo,
          last_updated: latest.run_at,
        });
      } else {
        setPerformanceData(null);
      }
    } catch {
      setPerformanceData(null);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadDashboardData();
    setRefreshing(false);
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    try {
      return new Date(dateString).toLocaleString([], { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
    } catch {
      return 'Invalid Date';
    }
  };

  const getActivityIcon = (logType) => {
    switch (logType) {
      case 'INFO': return <CheckCircle className="w-4 h-4 text-green-400" />;
      case 'ALERT': return <AlertTriangle className="w-4 h-4 text-red-400" />;
      default: return <Clock className="w-4 h-4 text-gray-400" />;
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400 text-lg">Loading Dashboard...</p>
        </div>
      </div>
    );
  }

  // Fixed height to match Activity Log card
  const SITES_CARD_HEIGHT = 490;

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            An overview of your websites' performance and security.
          </p>
        </div>
        <Button onClick={handleRefresh} disabled={refreshing} size="lg">
          <RefreshCw className={`w-5 h-5 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
          {refreshing ? 'Refreshing...' : 'Refresh Data'}
        </Button>
      </header>

      {error && (
        <div className="bg-red-100 dark:bg-red-900/20 border border-red-400 dark:border-red-700 text-red-700 dark:text-red-200 px-6 py-4 rounded-xl flex items-center gap-3">
          <AlertCircle className="w-5 h-5" />
          <span>{error}</span>
        </div>
      )}

      {/* Top Stats Row */}
      {dashboardOverview && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Total Websites */}
          <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 flex items-center gap-4
          backdrop-blur-[25px] saturate-[180%]
                bg-gradient-to-br from-white/15 via-white/10 to-white/5
                dark:from-gray-800/20 dark:via-gray-900/15 dark:to-black/10
                border-[0.5px] border-white/30 dark:border-gray-700/30
                shadow-[inset_0_1px_0_rgba(255,255,255,0.4),inset_0_-1px_0_rgba(255,255,255,0.2),0_8px_32px_rgba(31,38,135,0.2)]
                transition-all duration-500 ease-out
                hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.5),inset_0_-1px_0_rgba(255,255,255,0.3),0_16px_48px_rgba(31,38,135,0.4)]
                hover:bg-gradient-to-br hover:from-white/20 hover:via-white/15 hover:to-white/10
                before:absolute before:inset-0 before:rounded-[30px] before:pointer-events-none
                before:bg-gradient-to-b before:from-white/20 before:via-transparent before:to-transparent
                before:opacity-50
                after:absolute after:inset-[1px] after:rounded-[29px] after:pointer-events-none
                after:bg-gradient-to-b after:from-white/10 after:to-transparent after:opacity-30
                overflow-hidden group">
            <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-full
            ">
              <Globe className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Total Websites</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{dashboardOverview.total_websites || 0}</p>
            </div>
          </div>

          {/* Unverified Websites */}
          <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 flex items-center gap-4
          backdrop-blur-[25px] saturate-[180%]
                bg-gradient-to-br from-white/15 via-white/10 to-white/5
                dark:from-gray-800/20 dark:via-gray-900/15 dark:to-black/10
                border-[0.5px] border-white/30 dark:border-gray-700/30
                shadow-[inset_0_1px_0_rgba(255,255,255,0.4),inset_0_-1px_0_rgba(255,255,255,0.2),0_8px_32px_rgba(31,38,135,0.2)]
                transition-all duration-500 ease-out
                hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.5),inset_0_-1px_0_rgba(255,255,255,0.3),0_16px_48px_rgba(31,38,135,0.4)]
                hover:bg-gradient-to-br hover:from-white/20 hover:via-white/15 hover:to-white/10
                before:absolute before:inset-0 before:rounded-[30px] before:pointer-events-none
                before:bg-gradient-to-b before:from-white/20 before:via-transparent before:to-transparent
                before:opacity-50
                after:absolute after:inset-[1px] after:rounded-[29px] after:pointer-events-none
                after:bg-gradient-to-b after:from-white/10 after:to-transparent after:opacity-30
                overflow-hidden group">
            <div className="p-3 bg-yellow-100 dark:bg-yellow-900/30 rounded-full">
              <Shield className="w-6 h-6 text-yellow-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Unverified</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{dashboardOverview.unverified_websites || 0}</p>
            </div>
          </div>

          {/* Team Members */}
          <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 flex items-center gap-4
          backdrop-blur-[25px] saturate-[180%]
                bg-gradient-to-br from-white/15 via-white/10 to-white/5
                dark:from-gray-800/20 dark:via-gray-900/15 dark:to-black/10
                border-[0.5px] border-white/30 dark:border-gray-700/30
                shadow-[inset_0_1px_0_rgba(255,255,255,0.4),inset_0_-1px_0_rgba(255,255,255,0.2),0_8px_32px_rgba(31,38,135,0.2)]
                transition-all duration-500 ease-out
                hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.5),inset_0_-1px_0_rgba(255,255,255,0.3),0_16px_48px_rgba(31,38,135,0.4)]
                hover:bg-gradient-to-br hover:from-white/20 hover:via-white/15 hover:to-white/10
                before:absolute before:inset-0 before:rounded-[30px] before:pointer-events-none
                before:bg-gradient-to-b before:from-white/20 before:via-transparent before:to-transparent
                before:opacity-50
                after:absolute after:inset-[1px] after:rounded-[29px] after:pointer-events-none
                after:bg-gradient-to-b after:from-white/10 after:to-transparent after:opacity-30
                overflow-hidden group">
            <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-full">
              <Star className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Team Members</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{dashboardOverview.total_members || 0}</p>
            </div>
          </div>
        </div>
      )}

      {/* Dashboard Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Your Sites */}
        <div className="lg:col-span-1 flex bg-transparent">
          <div
            className="bg-white dark:bg-gray-800 rounded-4xl p-6 w-full flex flex-col
            backdrop-blur-[25px] saturate-[180%]
                bg-gradient-to-br from-white/15 via-white/10 to-white/5
                dark:from-gray-800/20 dark:via-gray-900/15 dark:to-black/10
                border-[0.5px] border-white/30 dark:border-gray-700/30
                shadow-[inset_0_1px_0_rgba(255,255,255,0.4),inset_0_-1px_0_rgba(255,255,255,0.2),0_8px_32px_rgba(31,38,135,0.2)]
                transition-all duration-500 ease-out
                hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.5),inset_0_-1px_0_rgba(255,255,255,0.3),0_16px_48px_rgba(31,38,135,0.4)]
                hover:bg-gradient-to-br hover:from-white/20 hover:via-white/15 hover:to-white/10
                before:absolute before:inset-0 before:rounded-[30px] before:pointer-events-none
                before:bg-gradient-to-b before:from-white/20 before:via-transparent before:to-transparent
                before:opacity-50
                after:absolute after:inset-[1px] after:rounded-[29px] after:pointer-events-none
                after:bg-gradient-to-b after:from-white/10 after:to-transparent after:opacity-30
                overflow-hidden group"
            style={{ height: SITES_CARD_HEIGHT + 100 }} // Includes padding + header of the card
          >
            <div className="flex items-center gap-3 mb-6">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">Your Sites</h3>
              <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-sm px-3 py-1 rounded-full">
                {websites?.length || 0}
              </span>
            </div>
            <div
              className="space-y-3 scroll-hidden pr-1"
              style={{ height: SITES_CARD_HEIGHT }}
            >
              {websites.length > 0 ? (
                websites.map((site) => (
                  <div
                    key={site.id}
                    onClick={() => setSelectedWebsite(site.id)}
                    className={`p-4 rounded-lg bg-gray-50 dark:bg-gray-700 transition border border-gray-200 dark:border-gray-600 cursor-pointer  ${selectedWebsite === site.id
                      ? "bg-blue-50 dark:bg-gray-900/10 border-blue-500"
                      : "hover:bg-gray-100 dark:hover:bg-blue-900/30 border-transparent"
                      }`}
                  >
                    <p className="font-semibold text-gray-900 dark:text-white truncate text-sm">{site.name}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{site.url}</p>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 flex flex-col items-center justify-center h-full">
                  <Globe className="w-12 h-12 mx-auto mb-3 text-gray-400" />
                  <p className="text-gray-400 text-sm">No websites found.</p>
                </div>
              )}

            </div>

          </div>
        </div>

        {/* Right: Performance & Activity Log */}
        <div className="lg:col-span-2 space-y-6 bg-transparent">
          {/* Web Vitals Card */}
          <div className="bg-white dark:bg-gray-800 rounded-4xl  p-6
          backdrop-blur-[25px] saturate-[180%]
                bg-gradient-to-br from-white/15 via-white/10 to-white/5
                dark:from-gray-800/20 dark:via-gray-900/15 dark:to-black/10
                border-[0.5px] border-white/30 dark:border-gray-700/30
                shadow-[inset_0_1px_0_rgba(255,255,255,0.4),inset_0_-1px_0_rgba(255,255,255,0.2),0_8px_32px_rgba(31,38,135,0.2)]
                transition-all duration-500 ease-out
                hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.5),inset_0_-1px_0_rgba(255,255,255,0.3),0_16px_48px_rgba(31,38,135,0.4)]
                hover:bg-gradient-to-br hover:from-white/20 hover:via-white/15 hover:to-white/10
                before:absolute before:inset-0 before:rounded-[30px] before:pointer-events-none
                before:bg-gradient-to-b before:from-white/20 before:via-transparent before:to-transparent
                before:opacity-50
                after:absolute after:inset-[1px] after:rounded-[29px] after:pointer-events-none
                after:bg-gradient-to-b after:from-white/10 after:to-transparent after:opacity-30
                overflow-hidden group">
            <div className="flex items-center gap-3 mb-4">
              <Activity className="w-6 h-6 text-purple-600" />
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">Web Vitals</h3>
            </div>
            {websites.length > 0 ? (
              <select
                value={selectedWebsite || ''}
                onChange={(e) => setSelectedWebsite(Number(e.target.value))}
                className="w-full p-3 text-sm rounded-lg bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600"
              >
                {websites.map((site) => (<option key={site.id} value={site.id}>{site.name}</option>))}
              </select>
            ) : (
              <p className="text-sm text-gray-500">No websites to select.</p>
            )}
            {performanceData ? (
              <div className="mt-4 grid grid-cols-2 gap-4 text-center">
                <div>
                  <span className="text-3xl font-bold text-green-600">{performanceData.overall_score}</span>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Score</p>
                </div>
                <div>
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${performanceData.grade.bg} ${performanceData.grade.color}`}>
                    Grade: {performanceData.grade.grade}
                  </span>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">Last updated: {formatDate(performanceData.last_updated)}</p>
                </div>
              </div>
            ) : (
              <div className="text-center py-8">
                <BarChart3 className="w-12 h-12 mx-auto mb-3 text-gray-400" />
                <p className="text-gray-400 text-sm">No performance data</p>
              </div>
            )}
          </div>

          {/* Monitored Log */}
          <div className="bg-white dark:bg-gray-800 rounded-4xl p-6
          backdrop-blur-[25px] saturate-[180%]
                bg-gradient-to-br from-white/15 via-white/10 to-white/5
                dark:from-gray-800/20 dark:via-gray-900/15 dark:to-black/10
                border-[0.5px] border-white/30 dark:border-gray-700/30
                shadow-[inset_0_1px_0_rgba(255,255,255,0.4),inset_0_-1px_0_rgba(255,255,255,0.2),0_8px_32px_rgba(31,38,135,0.2)]
                transition-all duration-500 ease-out
                hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.5),inset_0_-1px_0_rgba(255,255,255,0.3),0_16px_48px_rgba(31,38,135,0.4)]
                hover:bg-gradient-to-br hover:from-white/20 hover:via-white/15 hover:to-white/10
                before:absolute before:inset-0 before:rounded-[30px] before:pointer-events-none
                before:bg-gradient-to-b before:from-white/20 before:via-transparent before:to-transparent
                before:opacity-50
                after:absolute after:inset-[1px] after:rounded-[29px] after:pointer-events-none
                after:bg-gradient-to-b after:from-white/10 after:to-transparent after:opacity-30
                overflow-hidden group">
            <div className="flex items-center mb-4">
              <Shield className="w-5 h-5 mr-2 text-blue-400" />
              <h3 className="text-xl font-bold text-white">Monitored Features</h3>
            </div>

            {/* Only 4 features in 2x2 grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Broken Links */}
              <div className="p-4 rounded-xl bg-slate-700/40 border border-slate-600/30">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center">
                    <Link className="w-5 h-5 mr-2 text-blue-400" />
                    <span className="font-medium text-white">Broken Links</span>
                  </div>
                  <span className="px-2 py-1 rounded text-xs text-green-400">
                    Active
                  </span>
                </div>
                <p className="text-sm text-slate-400">
                  Monitoring external scripts
                </p>
              </div>

              {/* Missing Alt Text */}
              <div className="p-4 rounded-xl bg-slate-700/40 border border-slate-600/30">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center">
                    <Image className="w-5 h-5 mr-2 text-yellow-400" />
                    <span className="font-medium text-white">Missing Alt Text</span>
                  </div>
                  <span className="px-2 py-1 rounded text-xs text-green-400">
                    Active
                  </span>
                </div>
                <p className="text-sm text-slate-400">
                  Monitoring external scripts
                </p>
              </div>

              {/* JavaScript */}
              <div className="p-4 rounded-xl bg-slate-700/40 border border-slate-600/30">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center">
                    <Code className="w-5 h-5 mr-2 text-green-400" />
                    <span className="font-medium text-white">JavaScript</span>
                  </div>
                  <span className="px-2 py-1 rounded text-xs text-green-400">
                    Active
                  </span>
                </div>
                <p className="text-sm text-slate-400">
                  Monitoring external scripts
                </p>
              </div>

              {/* Accessibility */}
              <div className="p-4 rounded-xl bg-slate-700/40 border border-slate-600/30">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center">
                    <Eye className="w-5 h-5 mr-2 text-indigo-400" />
                    <span className="font-medium text-white">Accessibility</span>
                  </div>
                  <span className="px-2 py-1 rounded text-xs text-green-400">
                    Active
                  </span>
                </div>
                <p className="text-sm text-slate-400">
                  Alt text monitoring
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Performance Recommendations */}
      <div className=" rounded-4xl  p-6
                backdrop-blur-[25px] saturate-[180%]
                bg-gradient-to-br from-white/15 via-white/10 to-white/5
                dark:from-gray-800/20 dark:via-gray-900/15 dark:to-black/10
                border-[0.5px] border-white/30 dark:border-gray-700/30
                shadow-[inset_0_1px_0_rgba(255,255,255,0.4),inset_0_-1px_0_rgba(255,255,255,0.2),0_8px_32px_rgba(31,38,135,0.2)]
                transition-all duration-500 ease-out
                hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.5),inset_0_-1px_0_rgba(255,255,255,0.3),0_16px_48px_rgba(31,38,135,0.4)]
                hover:bg-gradient-to-br hover:from-white/20 hover:via-white/15 hover:to-white/10
                before:absolute before:inset-0 before:rounded-[30px] before:pointer-events-none
                before:bg-gradient-to-b before:from-white/20 before:via-transparent before:to-transparent
                before:opacity-50
                after:absolute after:inset-[1px] after:rounded-[29px] after:pointer-events-none
                after:bg-gradient-to-b after:from-white/10 after:to-transparent after:opacity-30
                overflow-hidden group">
        <div className="flex items-center gap-3 mb-4">
          <Target className="w-6 h-6 text-yellow-600" />
          <h3 className="text-xl font-bold text-gray-900 dark:text-white">Performance Recommendations</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="p-4 rounded-lg bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600">
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full mt-2 bg-blue-500" />
              <div className="flex-1">
                <h4 className="font-medium text-gray-900 dark:text-white text-sm mb-1">Image Optimization</h4>
                <p className="text-xs text-gray-600 dark:text-gray-400">Consider implementing WebP format and lazy loading</p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="px-2 py-1 rounded text-xs font-medium bg-blue-100 dark:bg-blue-900/20 text-blue-800 dark:text-blue-200">
                    low priority
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-lg bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600">
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full mt-2 bg-green-500" />
              <div className="flex-1">
                <h4 className="font-medium text-gray-900 dark:text-white text-sm mb-1">CDN Implementation</h4>
                <p className="text-xs text-gray-600 dark:text-gray-400">Consider using a CDN for better global performance</p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="px-2 py-1 rounded text-xs font-medium bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-200">
                    medium priority
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-lg bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600">
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full mt-2 bg-yellow-500" />
              <div className="flex-1">
                <h4 className="font-medium text-gray-900 dark:text-white text-sm mb-1">Code Splitting</h4>
                <p className="text-xs text-gray-600 dark:text-gray-400">Implement code splitting for better initial load times</p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="px-2 py-1 rounded text-xs font-medium bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-blue-200">
                    medium priority
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

      <style>
        {
          `/* Hide scrollbar but allow scrolling */
          .scroll-hidden {
            scrollbar-width: none; /* Firefox */
            -ms-overflow-style: none; /* IE/Edge */
            overflow-y: scroll;
          }

          .scroll-hidden::-webkit-scrollbar {
            display: none; /* Chrome, Safari, Edge */
          }


          `
        }
      </style>
    </div>

  );
}




