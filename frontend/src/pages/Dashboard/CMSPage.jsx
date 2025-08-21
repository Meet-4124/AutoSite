// pages/Dashboard/CMSPage.jsx - FIXED LUCIDE-REACT IMPORTS
import React, { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import DashboardCards from "@/components/layout/DashboardCards"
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
  FileText,
  Upload,
  Download,
  Edit,
  Calendar,
  BarChart3,
  Database,
  RefreshCw, // Fixed: Using RefreshCw instead of Sync
//   Wordpress,
  Chrome
} from "lucide-react"
import cmsData from "@/data/cmsData"

export default function CMSPage() {
  const [selectedPlatform, setSelectedPlatform] = useState(cmsData.publishingAnalytics.selectedPlatformId)
  const [loading, setLoading] = useState(false)

  // 🔄 PRODUCTION: Replace with real API calls
  useEffect(() => {
    const fetchCMSData = async () => {
      try {
        setLoading(true)
        // const response = await fetch('/api/cms/overview', {
        //   headers: {
        //     'Authorization': `Bearer ${localStorage.getItem('access_token')}`
        //   }
        // })
        // const data = await response.json()
        // Update state with real data
      } catch (error) {
        console.error('Failed to fetch CMS data:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchCMSData()
  }, [])

  // Helper functions
  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-green-400'
      case 'warning': return 'text-yellow-400'  
      case 'inactive': return 'text-red-400'
      default: return 'text-gray-400'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'active': return <CheckCircle className="w-4 h-4" />
      case 'warning': return <AlertTriangle className="w-4 h-4" />
      case 'inactive': return <Clock className="w-4 h-4" />
      default: return <Minus className="w-4 h-4" />
    }
  }

  const getSyncStatusColor = (syncStatus) => {
    switch (syncStatus) {
      case 'synced': return 'text-green-400'
      case 'partial': return 'text-yellow-400'
      case 'failed': return 'text-red-400'
      default: return 'text-gray-400'
    }
  }

  const getPlatformIcon = (platform) => {
    switch (platform.toLowerCase()) {
      case 'wordpress': return <FileText className="w-4 h-4 text-blue-400" /> // Using FileText instead of Wordpress
      case 'drupal': return <Database className="w-4 h-4 text-orange-400" />
      case 'joomla': return <Globe className="w-4 h-4 text-red-400" /> // Using Globe instead of Chrome
      case 'shopify': return <Globe className="w-4 h-4 text-green-400" />
      default: return <FileText className="w-4 h-4 text-gray-400" />
    }
  }

  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'improving': return <TrendingUp className="w-4 h-4 text-green-400" />
      case 'declining': return <TrendingDown className="w-4 h-4 text-red-400" />
      default: return <Minus className="w-4 h-4 text-gray-400" />
    }
  }

  const getEngagementScore = (score) => {
    if (score >= 85) return { color: 'text-green-400', bg: 'bg-green-500/20' }
    if (score >= 70) return { color: 'text-yellow-400', bg: 'bg-yellow-500/20' }
    return { color: 'text-red-400', bg: 'bg-red-500/20' }
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString()
  }

  const getActivityIcon = (logType) => {
    switch (logType) {
      case 'AUTO_PUBLISH': return <Upload className="w-4 h-4 text-green-400" />
      case 'SYNC_ERROR': return <AlertTriangle className="w-4 h-4 text-red-400" />
      case 'CONTENT_OPTIMIZE': return <Edit className="w-4 h-4 text-blue-400" />
      case 'SCHEDULE_PUBLISH': return <Calendar className="w-4 h-4 text-purple-400" />
      case 'PLATFORM_CONNECT': return <Plus className="w-4 h-4 text-green-400" />
      case 'CONTENT_BACKUP': return <Download className="w-4 h-4 text-blue-400" />
      case 'SYNC_WARNING': return <AlertTriangle className="w-4 h-4 text-yellow-400" />
      default: return <Clock className="w-4 h-4 text-gray-400" />
    }
  }

  // Landing Page Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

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
  }

  const selectedPlatformData = cmsData.publishingAnalytics.platforms[selectedPlatform]

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >

      {/* EXACT SAME LAYOUT AS DASHBOARD */}
      <DashboardCards
        variants={containerVariants}
        left={(
          <motion.div 
            variants={itemVariants}
            whileHover={{ 
              scale: 1.02,
              boxShadow: "0 20px 40px rgba(0, 0, 0, 0.3)"
            }}
            className="w-full max-w-[21rem] mx-auto lg:mx-0"
          >
            <div className="relative p-6 rounded-[30px] h-[620px] w-full max-w-[450px] mx-auto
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
              
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
              
              <div className="relative z-10 h-full flex flex-col">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold text-white">Connected Platforms</h3>
                  <span className="bg-blue-500/20 text-blue-300 text-xs px-3 py-1 rounded-full border border-blue-500/30">
                    {cmsData.connectedPlatforms.length}
                  </span>
                </div>
                
                <div className="flex-1 space-y-3 overflow-y-auto dashboard-left-scrollbar dashboard-no-x-scroll">
                  {cmsData.connectedPlatforms.map((platform) => (
                    <motion.div
                      key={platform.id}
                      whileHover={{ scale: 1.02 }}
                      onClick={() => setSelectedPlatform(platform.id)}
                      className={`p-4 rounded-xl backdrop-blur-sm cursor-pointer transition-all ${
                        selectedPlatform === platform.id 
                          ? 'bg-blue-500/30 border border-blue-400/50' 
                          : 'bg-slate-700/40 border border-slate-600/30'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1 min-w-0 pr-2">
                          <div className="flex items-center gap-2 mb-1">
                            {getPlatformIcon(platform.platform)}
                            <h4 className="font-semibold text-white truncate text-sm">
                              {platform.name}
                            </h4>
                            <div className={`${getStatusColor(platform.status)}`}>
                              {getStatusIcon(platform.status)}
                            </div>
                          </div>
                          <p className="text-xs text-slate-400 truncate mb-2">
                            {platform.url}
                          </p>
                          <div className="flex items-center justify-between text-xs mb-1">
                            <span className="text-blue-400">{platform.posts_count} posts</span>
                            <span className={`${getSyncStatusColor(platform.sync_status)}`}>
                              {platform.sync_status}
                            </span>
                          </div>
                          {platform.last_sync && (
                            <p className="text-xs text-slate-500 truncate">
                              Last sync: {formatDate(platform.last_sync)}
                            </p>
                          )}
                        </div>
                        <div className="flex gap-1">
                          <Button variant="ghost" size="sm" className="h-6 w-6 p-0 text-slate-400 hover:text-white">
                            <RefreshCw className="w-3 h-3" />
                          </Button>
                          <Button variant="ghost" size="sm" className="h-6 w-6 p-0 text-slate-400 hover:text-white">
                            <ExternalLink className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <motion.button 
                  whileHover={{ scale: 1.05, boxShadow: "0 8px 25px rgba(59, 130, 246, 0.4)" }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => console.log('Connect new platform')}
                  className="
                    relative flex items-center gap-2 justify-center
                px-6 py-3 sm:px-7 sm:py-3.5 md:px-3 md:py-2 text-sm sm:text-base font-medium rounded-[22px] 
                bg-white 
                text-gray-700
                border border-blue-200/60
                shadow-[0_2px_16px_0_rgba(96,165,250,0.12)]
                transition-all duration-300
                before:absolute before:inset-0 before:rounded-[22px] before:bg-gradient-to-br before:from-blue-400/15 before:to-blue-600/10 before:pointer-events-none
                after:absolute after:top-1 after:left-1 after:right-1 after:h-4 sm:after:h-5 after:rounded-t-[18px] after:bg-gradient-to-r after:from-white/30 after:to-white/20 after:pointer-events-none
                focus:outline-none focus:ring-2 focus:ring-blue-400/60
                overflow-hidden
                group
                min-h-[10px]
                mt-4"
                >
                  CONNECT PLATFORM
                  <Plus className="w-4 h-4" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
        topMiddle={(
          <motion.div 
            variants={itemVariants}
            whileHover={{ 
              scale: 1.02,
              boxShadow: "0 20px 40px rgba(0, 0, 0, 0.3)"
            }}
            className="w-full"
          >
            <div className="relative p-6 rounded-[30px] h-[320px] w-full max-w-[420px] mx-auto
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
              
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent pointer-events-none" />
              
              <div className="relative z-10 h-full flex flex-col">
                <div className="flex items-center gap-2 mb-4">
                  <BarChart3 className="w-5 h-5 text-purple-400" />
                  <h3 className="text-xl font-bold text-white">Content Stats</h3>
                </div>

                <div className="space-y-4 flex-1">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="text-center p-3 rounded-xl bg-slate-700/40 border border-slate-600/30">
                      <div className="text-2xl font-bold text-green-400">{cmsData.contentStatistics.totalPosts}</div>
                      <div className="text-xs text-slate-400">Total Posts</div>
                    </div>
                    <div className="text-center p-3 rounded-xl bg-slate-700/40 border border-slate-600/30">
                      <div className="text-2xl font-bold text-blue-400">{cmsData.contentStatistics.publishedToday}</div>
                      <div className="text-xs text-slate-400">Published Today</div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-slate-400">Scheduled</span>
                      <span className="text-xs font-medium text-yellow-400">{cmsData.contentStatistics.scheduledPosts}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-slate-400">Drafts</span>
                      <span className="text-xs font-medium text-gray-400">{cmsData.contentStatistics.draftPosts}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-slate-400">Auto Published</span>
                      <span className="text-xs font-medium text-green-400">{cmsData.contentStatistics.autoPublished}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-slate-400">Sync Success</span>
                      <span className="text-xs font-medium text-green-400">{cmsData.contentStatistics.syncSuccessRate}%</span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-600/30">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-400">Last Sync</span>
                      <span className="text-white">{formatDate(cmsData.contentStatistics.lastFullSync)}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
        topRight={(
          <motion.div 
            variants={itemVariants}
            whileHover={{ 
              scale: 1.01,
              boxShadow: "0 20px 40px rgba(0, 0, 0, 0.3)"
            }}
            className="w-full"
          >
            <div className="relative p-6 rounded-[30px] h-[320px] w-full max-w-[760px] mx-auto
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
              
              <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-transparent pointer-events-none" />
              
              <div className="relative z-10 h-full flex flex-col">
                <div className="flex items-center gap-2 mb-4">
                  <Activity className="w-5 h-5 text-green-400" />
                  <h3 className="text-xl font-bold text-white">Publishing Analytics</h3>
                </div>

                <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="space-y-4">
                    <select
                      value={selectedPlatform}
                      onChange={(e) => setSelectedPlatform(parseInt(e.target.value))}
                      className="w-full p-2 text-sm rounded-xl bg-slate-700/50 border border-slate-600/30 text-white focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    >
                      {Object.entries(cmsData.publishingAnalytics.platforms).map(([id, data]) => (
                        <option key={id} value={id} className="bg-slate-800">
                          {data.name}
                        </option>
                      ))}
                    </select>

                    {selectedPlatformData && (
                      <div className="text-center">
                        <div className={`inline-flex items-center gap-2 px-4 py-3 rounded-full ${getEngagementScore(selectedPlatformData.engagementScore).bg} border border-slate-600/30`}>
                          <span className={`text-3xl font-bold ${getEngagementScore(selectedPlatformData.engagementScore).color}`}>
                            {selectedPlatformData.engagementScore}
                          </span>
                          {getTrendIcon(selectedPlatformData.trend)}
                        </div>
                        <p className="text-sm text-slate-400 mt-2">Engagement Score</p>
                      </div>
                    )}
                  </div>

                  <div className="space-y-3">
                    {selectedPlatformData && (
                      <>
                        <div className="p-3 rounded-xl bg-slate-700/40 border border-slate-600/30">
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-slate-400">Publish Rate</span>
                            <span className="text-sm font-medium text-blue-400">
                              {selectedPlatformData.publishRate}/day
                            </span>
                          </div>
                        </div>
                        <div className="p-3 rounded-xl bg-slate-700/40 border border-slate-600/30">
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-slate-400">Auto Success</span>
                            <span className="text-sm font-medium text-green-400">
                              {selectedPlatformData.autoPublishSuccess}%
                            </span>
                          </div>
                        </div>
                        <div className="p-3 rounded-xl bg-slate-700/40 border border-slate-600/30">
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-slate-400">Optimization</span>
                            <span className="text-sm font-medium text-purple-400">
                              {selectedPlatformData.contentOptimization}%
                            </span>
                          </div>
                        </div>
                      </>
                    )}
                  </div>

                  <div className="bg-slate-700/20 border border-slate-600/30 rounded-xl p-4 flex items-center justify-center">
                    <div className="text-center">
                      <BarChart3 className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                      <p className="text-sm text-slate-400">Publishing Chart</p>
                      <p className="text-xs text-slate-500 mt-1">Coming Soon</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
        bottomWide={(
          <motion.div 
            variants={itemVariants}
            whileHover={{ 
              scale: 1.005,
              boxShadow: "0 20px 40px rgba(0, 0, 0, 0.3)"
            }}
            className="w-full"
          >
            <div className="relative p-6 rounded-[30px] h-[280px] w-full max-w-[1000px] mx-auto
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
              
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-transparent pointer-events-none" />
              
              <div className="relative z-10 h-full flex flex-col">
                <div className="flex items-center gap-2 mb-4">
                  <FileText className="w-5 h-5 text-orange-400" />
                  <h3 className="text-xl font-bold text-white">CMS Activity Logs</h3>
                </div>

                <div className="flex-1 overflow-y-auto dashboard-bottom-scrollbar dashboard-no-x-scroll">
                  <div className="space-y-3">
                    {cmsData.cmsActivityLogs.map((log) => (
                      <motion.div
                        key={log.id}
                        whileHover={{ scale: 1.01 }}
                        className="flex items-start gap-3 p-3 rounded-xl bg-slate-700/40 border border-slate-600/30"
                      >
                        <div className="mt-0.5">
                          {getActivityIcon(log.log_type)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                              log.severity === 'error' ? 'bg-red-500/20 text-red-400 border border-red-400/30' :
                              log.severity === 'warning' ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-400/30' :
                              log.severity === 'success' ? 'bg-green-500/20 text-green-400 border border-green-400/30' :
                              'bg-blue-500/20 text-blue-400 border border-blue-400/30'
                            }`}>
                              {log.log_type}
                            </span>
                            <span className="text-xs text-slate-500">{log.platform}</span>
                          </div>
                          <p className="text-sm text-white mb-1">
                            {log.message}
                          </p>
                          <p className="text-xs text-slate-400">
                            {formatDate(log.timestamp)}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      />
    </motion.div>
  )
}
