// pages/Dashboard/IntegrityPage.jsx - INTEGRITY MONITORING DASHBOARD
import React, { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import DashboardCards from "@/components/layout/DashboardCards"
import {
  Shield,
  AlertTriangle,
  CheckCircle,
  Clock,
  TrendingUp,
  TrendingDown,
  Minus,
  Plus,
  ExternalLink,
  Settings,
  Link,
  Image,
  Code,
  Zap,
  Activity,
  Eye,
  FileText
} from "lucide-react"

// 🔍 INTEGRITY DUMMY DATA - Easy to replace with API calls
const integrityData = {
  monitoredFeatures: [
    { id: 1, name: "Broken Links", icon: Link, status: "active", lastCheck: "2025-08-21T01:30:00Z", issuesFound: 12 },
    { id: 2, name: "Missing Alt Images", icon: Image, status: "active", lastCheck: "2025-08-21T01:15:00Z", issuesFound: 7 },
    { id: 3, name: "JavaScript Errors", icon: Code, status: "active", lastCheck: "2025-08-21T01:45:00Z", issuesFound: 5 },
    { id: 4, name: "Slow Loading Pages", icon: Zap, status: "active", lastCheck: "2025-08-21T01:20:00Z", issuesFound: 3 },
    { id: 5, name: "SEO Meta Issues", icon: FileText, status: "active", lastCheck: "2025-08-21T01:10:00Z", issuesFound: 2 },
    { id: 6, name: "Content Structure", icon: Eye, status: "pending", lastCheck: null, issuesFound: 0 }
  ],
  integrityStats: {
    totalIssues: 29,
    criticalIssues: 5,
    brokenLinks: 12,
    missingAlts: 7,
    jsErrors: 5,
    slowPages: 3,
    seoIssues: 2,
    lastScan: "2025-08-21T01:45:00Z",
    nextScan: "2025-08-21T07:00:00Z"
  },
  scanLogs: [
    { id: 1, type: "ERROR", message: "5 JavaScript errors detected on contact page - blocking form submission", timestamp: "2025-08-21T01:45:00Z", page: "/contact" },
    { id: 2, type: "WARNING", message: "12 broken links found across homepage and product pages", timestamp: "2025-08-21T01:30:00Z", page: "/homepage, /products" },
    { id: 3, type: "INFO", message: "Daily integrity scan completed successfully", timestamp: "2025-08-21T01:00:00Z", page: "All pages" },
    { id: 4, type: "WARNING", message: "7 images missing alt attributes affecting accessibility", timestamp: "2025-08-21T00:45:00Z", page: "/gallery" },
    { id: 5, type: "ERROR", message: "Critical loading performance issues detected on checkout page", timestamp: "2025-08-21T00:30:00Z", page: "/checkout" },
    { id: 6, type: "INFO", message: "SEO meta description optimization completed", timestamp: "2025-08-21T00:15:00Z", page: "/blog" },
    { id: 7, type: "WARNING", message: "Content structure validation flagged heading hierarchy issues", timestamp: "2025-08-21T00:00:00Z", page: "/about" }
  ]
}

export default function IntegrityPage() {
  const [selectedTimeframe, setSelectedTimeframe] = useState("7d")

  // Helper functions
  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-green-400'
      case 'pending': return 'text-yellow-400'  
      case 'error': return 'text-red-400'
      default: return 'text-gray-400'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'active': return <CheckCircle className="w-4 h-4" />
      case 'pending': return <Clock className="w-4 h-4" />
      case 'error': return <AlertTriangle className="w-4 h-4" />
      default: return <Minus className="w-4 h-4" />
    }
  }

  const getLogTypeColor = (type) => {
    switch (type) {
      case 'ERROR': return 'text-red-400'
      case 'WARNING': return 'text-yellow-400'
      case 'INFO': return 'text-green-400'
      default: return 'text-gray-400'
    }
  }

  const getLogIcon = (type) => {
    switch (type) {
      case 'ERROR': return <AlertTriangle className="w-4 h-4 text-red-400" />
      case 'WARNING': return <AlertTriangle className="w-4 h-4 text-yellow-400" />
      case 'INFO': return <CheckCircle className="w-4 h-4 text-green-400" />
      default: return <Clock className="w-4 h-4 text-gray-400" />
    }
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString()
  }

  const getIssuesSeverity = (count) => {
    if (count >= 10) return { color: 'text-red-400', bg: 'bg-red-500/20' }
    if (count >= 5) return { color: 'text-yellow-400', bg: 'bg-yellow-500/20' }
    if (count > 0) return { color: 'text-orange-400', bg: 'bg-orange-500/20' }
    return { color: 'text-green-400', bg: 'bg-green-500/20' }
  }

  // Animation variants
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

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >

      {/* Same 4-Card Layout as Dashboard */}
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
            <div className="relative p-6 rounded-[30px] h-[625px] w-full max-w-[500px] mx-auto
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
              
              <div className="absolute inset-0 bg-gradient-to-br from-blue-400/5 to-transparent pointer-events-none" />
              
              <div className="relative z-10 h-full flex flex-col">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold text-white">Monitored Features</h3>
                  <span className="bg-blue-500/20 text-blue-300 text-xs px-3 py-1 rounded-full border border-blue-500/30">
                    {integrityData.monitoredFeatures.length}
                  </span>
                </div>
                
                <div className="flex-1 space-y-3 overflow-y-auto dashboard-left-scrollbar dashboard-no-x-scroll">
                  {integrityData.monitoredFeatures.map((feature) => {
                    const IconComponent = feature.icon
                    const severity = getIssuesSeverity(feature.issuesFound)
                    
                    return (
                      <motion.div
                        key={feature.id}
                        whileHover={{ scale: 1.02 }}
                        className="p-4 rounded-xl bg-slate-700/40 border border-slate-600/30 backdrop-blur-sm"
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1 min-w-0 pr-2">
                            <div className="flex items-center gap-2 mb-1">
                              <IconComponent className="w-4 h-4 text-blue-400" />
                              <h4 className="font-semibold text-white truncate text-sm">
                                {feature.name}
                              </h4>
                              <div className={`${getStatusColor(feature.status)}`}>
                                {getStatusIcon(feature.status)}
                              </div>
                            </div>
                            <div className="flex items-center gap-2 mb-2">
                              <span className={`text-xs font-medium px-2 py-1 rounded-full ${severity.bg} ${severity.color}`}>
                                {feature.issuesFound} issues
                              </span>
                            </div>
                            {feature.lastCheck && (
                              <p className="text-xs text-slate-500 truncate">
                                Last check: {formatDate(feature.lastCheck)}
                              </p>
                            )}
                          </div>
                          <div className="flex gap-1">
                            <Button variant="ghost" size="sm" className="h-6 w-6 p-0 text-slate-400 hover:text-white">
                              <Settings className="w-3 h-3" />
                            </Button>
                          </div>
                        </div>
                      </motion.div>
                    )
                  })}
                </div>

                <motion.button 
                  whileHover={{ scale: 1.05, boxShadow: "0 8px 25px rgba(59, 130, 246, 0.4)" }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => console.log('Add new feature')}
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
                  ADD PAGE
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
              
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-transparent pointer-events-none" />
              
              <div className="relative z-10 h-full flex flex-col">
                <div className="flex items-center gap-2 mb-4">
                  <AlertTriangle className="w-5 h-5 text-orange-400" />
                  <h3 className="text-xl font-bold text-white">Issues Found</h3>
                </div>

                <div className="space-y-3 flex-1">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="text-center p-3 rounded-xl bg-slate-700/40 border border-slate-600/30">
                      <div className="text-2xl font-bold text-red-400">{integrityData.integrityStats.totalIssues}</div>
                      <div className="text-xs text-slate-400">Total Issues</div>
                    </div>
                    <div className="text-center p-3 rounded-xl bg-slate-700/40 border border-slate-600/30">
                      <div className="text-2xl font-bold text-orange-400">{integrityData.integrityStats.criticalIssues}</div>
                      <div className="text-xs text-slate-400">Critical</div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-slate-400">Broken Links</span>
                      <span className="text-xs font-medium text-red-400">{integrityData.integrityStats.brokenLinks}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-slate-400">Missing Alt Tags</span>
                      <span className="text-xs font-medium text-yellow-400">{integrityData.integrityStats.missingAlts}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-slate-400">JS Errors</span>
                      <span className="text-xs font-medium text-red-400">{integrityData.integrityStats.jsErrors}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-slate-400">Slow Pages</span>
                      <span className="text-xs font-medium text-orange-400">{integrityData.integrityStats.slowPages}</span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-600/30">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-400">Next Scan</span>
                      <span className="text-white">{formatDate(integrityData.integrityStats.nextScan)}</span>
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
              
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent pointer-events-none" />
              
              <div className="relative z-10 h-full flex flex-col">
                <div className="flex items-center gap-2 mb-4">
                  <Activity className="w-5 h-5 text-purple-400" />
                  <h3 className="text-xl font-bold text-white">Integrity Trends</h3>
                </div>

                <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="space-y-4">
                    <select
                      value={selectedTimeframe}
                      onChange={(e) => setSelectedTimeframe(e.target.value)}
                      className="w-full p-2 text-sm rounded-xl bg-slate-700/50 border border-slate-600/30 text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    >
                      <option value="24h">Last 24 Hours</option>
                      <option value="7d">Last 7 Days</option>
                      <option value="30d">Last 30 Days</option>
                      <option value="90d">Last 90 Days</option>
                    </select>

                    <div className="text-center">
                      <div className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-purple-500/20 border border-slate-600/30">
                        <span className="text-3xl font-bold text-purple-400">
                          {integrityData.integrityStats.totalIssues}
                        </span>
                        <TrendingUp className="w-4 h-4 text-red-400" />
                      </div>
                      <p className="text-sm text-slate-400 mt-2">Issues Detected</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="p-3 rounded-xl bg-slate-700/40 border border-slate-600/30">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-slate-400">Trend</span>
                        <span className="text-sm font-medium text-red-400">↑ 15%</span>
                      </div>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-700/40 border border-slate-600/30">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-slate-400">Fixed Issues</span>
                        <span className="text-sm font-medium text-green-400">23</span>
                      </div>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-700/40 border border-slate-600/30">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-slate-400">New Issues</span>
                        <span className="text-sm font-medium text-red-400">8</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-slate-700/20 border border-slate-600/30 rounded-xl p-4 flex items-center justify-center">
                    <div className="text-center">
                      <Activity className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                      <p className="text-sm text-slate-400">Integrity Trend Chart</p>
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
              
              <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-transparent pointer-events-none" />
              
              <div className="relative z-10 h-full flex flex-col">
                <div className="flex items-center gap-2 mb-4">
                  <FileText className="w-5 h-5 text-green-400" />
                  <h3 className="text-xl font-bold text-white">Scan Logs</h3>
                </div>

                <div className="flex-1 overflow-y-auto dashboard-bottom-scrollbar dashboard-no-x-scroll">
                  <div className="space-y-3">
                    {integrityData.scanLogs.map((log) => (
                      <motion.div
                        key={log.id}
                        whileHover={{ scale: 1.01 }}
                        className="flex items-start gap-3 p-3 rounded-xl bg-slate-700/40 border border-slate-600/30"
                      >
                        <div className="mt-0.5">
                          {getLogIcon(log.type)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                              log.type === 'ERROR' ? 'bg-red-500/20 text-red-400' :
                              log.type === 'WARNING' ? 'bg-yellow-500/20 text-yellow-400' :
                              'bg-green-500/20 text-green-400'
                            }`}>
                              {log.type}
                            </span>
                            <span className="text-xs text-slate-500">{log.page}</span>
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
