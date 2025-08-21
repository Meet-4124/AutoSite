import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Globe,
  Shield,
  Activity,
  AlertTriangle,
  CheckCircle,
  Clock,
  TrendingUp,
  TrendingDown,
  Minus,
  Plus,
  ExternalLink,
  Settings,
  AlertCircle
} from "lucide-react";
import apiService from "@/services/api";

import WebsiteList from "@/components/WebsiteList";

import AddWebsite from "@/components/AddWebsite";

export default function DashboardOverview() {
  const [dashboardData, setDashboardData] = useState(null);
  const [websites, setWebsites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [dashboard, websitesResponse] = await Promise.all([
          apiService.getDashboardOverview(),
          apiService.getWebsites(),
        ]);
        setDashboardData(dashboard);
        setWebsites(websitesResponse.results);
      } catch (err) {
        setError(err.message || "Failed to fetch dashboard data.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleWebsiteAdded = (newWebsite) => {
    setWebsites((prevWebsites) => [newWebsite, ...prevWebsites]);
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString();
  };

  const getActivityIcon = (logType) => {
    switch (logType) {
      case 'SECURITY_SCAN': return <Shield className="w-4 h-4 text-green-500" />;
      case 'SECURITY_THREAT': return <AlertTriangle className="w-4 h-4 text-red-500" />;
      case 'PERFORMANCE_ALERT': return <Activity className="w-4 h-4 text-blue-500" />;
      case 'FACT_CHECK': return <CheckCircle className="w-4 h-4 text-purple-500" />;
      case 'WEBSITE_ADDED': return <Plus className="w-4 h-4 text-green-500" />;
      default: return <Clock className="w-4 h-4 text-gray-500" />;
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      <motion.div variants={itemVariants}>
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Welcome back! 👋
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Here's what's happening with your websites today
        </p>
      </motion.div>

      <motion.div 
        variants={containerVariants}
        className="grid grid-cols-1 lg:grid-cols-3 gap-6"
      >
        <motion.div variants={itemVariants} className="lg:col-span-1">
          <Card className="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border border-white/20 dark:border-gray-700/30 shadow-2xl">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center justify-between text-gray-900 dark:text-white">
                Total Websites
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold">{dashboardData.total_websites}</p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants} className="lg:col-span-1">
          <Card className="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border border-white/20 dark:border-gray-700/30 shadow-2xl">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center justify-between text-gray-900 dark:text-white">
                Unverified Websites
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold">{dashboardData.unverified_websites}</p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants} className="lg:col-span-1">
          <Card className="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border border-white/20 dark:border-gray-700/30 shadow-2xl">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center justify-between text-gray-900 dark:text-white">
                Total Members
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold">{dashboardData.total_members}</p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants} className="lg:col-span-3">
          <AddWebsite onWebsiteAdded={handleWebsiteAdded} />
        </motion.div>

        <motion.div variants={itemVariants} className="lg:col-span-3">
          <WebsiteList websites={websites} />
        </motion.div>

        <motion.div variants={itemVariants} className="lg:col-span-3">
          <Card className="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border border-white/20 dark:border-gray-700/30 shadow-2xl">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-gray-900 dark:text-white">
                <Clock className="w-5 h-5" />
                Recent Activities
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 max-h-64 overflow-y-auto">
                {dashboardData.recent_activities.map((activity) => (
                  <div
                    key={activity.id}
                    className="flex items-start gap-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-800/50 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                  >
                    <div className="mt-0.5">
                      {getActivityIcon(activity.log_type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-900 dark:text-white">
                        {activity.message}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {formatDate(activity.timestamp)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}