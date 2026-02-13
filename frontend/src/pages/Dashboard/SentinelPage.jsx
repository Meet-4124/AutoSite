// pages/Dashboard/SentinelPage.jsx - EXACT DASHBOARD LAYOUT WITH SENTINEL DATA
import React, { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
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
  Brain,
  FileText,
  Code,
  MessageSquare,
  Search,
  Eye,
  Play,
  RefreshCw,
  AlertCircle,
  Image
} from "lucide-react"
import sentinelService from "@/services/sentinelService"
import websiteService from "@/services/websiteService"

export default function SentinelPage() {
  const [websites, setWebsites] = useState([])
  const [selectedWebsite, setSelectedWebsite] = useState(null)
  const [sentinelData, setSentinelData] = useState(null)
  const [factChecks, setFactChecks] = useState([])
  const [externalScripts, setExternalScripts] = useState([])
  const [wordCountLogs, setWordCountLogs] = useState([])
  const [loading, setLoading] = useState(false)
  const [scanning, setScanning] = useState(false)
  const [error, setError] = useState(null)

  // 🔄 PRODUCTION: Real API integration
  useEffect(() => {
    fetchWebsites()
  }, [])

  useEffect(() => {
    if (selectedWebsite) {
      fetchSentinelData(selectedWebsite.id)
    }
  }, [selectedWebsite])

  const fetchWebsites = async () => {
    try {
      setLoading(true)
      setError(null)

      // Check authentication first
      if (!sentinelService.isAuthenticated()) {
        setError('Please login to access Sentinel features')
        setWebsites([])
        return
      }

      const data = await sentinelService.getWebsites()
      // Ensure data is always an array
      const websitesArray = Array.isArray(data) ? data : []
      setWebsites(websitesArray)

      if (websitesArray.length > 0) {
        setSelectedWebsite(websitesArray[0])
      } else {
        // No websites available - this might be normal for new users
        console.log('No websites found - user may need to add websites first')
      }
    } catch (error) {
      console.error('Failed to fetch websites:', error)

      if (error.message.includes('Authentication expired') || error.message.includes('No access token found')) {
        setError('Authentication expired. Please login again.')
      } else {
        setError('Failed to fetch websites. Please try again.')
      }

      // Ensure websites is always an array even on error
      setWebsites([])
    } finally {
      setLoading(false)
    }
  }

  const fetchSentinelData = async (websiteId) => {
    try {
      setLoading(true)
      setError(null)

      // Fetch all sentinel data in parallel
      const [dashboardData, factChecksData, scriptsData, wordCountData] = await Promise.all([
        sentinelService.getMonitoredPageDashboard(websiteId),
        sentinelService.getWebsiteFactChecks(websiteId),
        sentinelService.getExternalScriptLogs(websiteId),
        sentinelService.getWordCountLogs(websiteId)
      ])
      console.log({ scriptsData })
      setSentinelData(dashboardData)
      setFactChecks(factChecksData || [])
      setExternalScripts(scriptsData || [])
      setWordCountLogs(wordCountData || [])
    } catch (error) {
      console.error('Failed to fetch sentinel data:', error)
      setError('Failed to fetch sentinel data')
    } finally {
      setLoading(false)
    }
  }

  const handleStartScan = async () => {
    if (!selectedWebsite) return

    try {
      setScanning(true)
      setError(null)

      const result = await sentinelService.startWebsiteCrawl(selectedWebsite.id)
      console.log('Scan initiated:', result)

      // Show success message
      alert('Website scan initiated successfully! Check logs for progress.')

      // Refresh data after a delay to show updated status
      setTimeout(() => {
        fetchSentinelData(selectedWebsite.id)
      }, 5000)

    } catch (error) {
      console.error('Failed to start scan:', error)
      setError('Failed to start website scan')
    } finally {
      setScanning(false)
    }
  }

  const handleRunFactCheck = async () => {
    if (!selectedWebsite) return

    try {
      setLoading(true)
      setError(null)

      const result = await sentinelService.runFactCheck(selectedWebsite.id)
      console.log('Fact check initiated:', result)

      // Refresh fact checks
      const factChecksData = await sentinelService.getWebsiteFactChecks(selectedWebsite.id)
      setFactChecks(factChecksData || [])

    } catch (error) {
      console.error('Failed to run fact check:', error)
      setError('Failed to run fact check')
    } finally {
      setLoading(false)
    }
  }

  const handleScriptAction = async (scriptId, action) => {
    try {
      setError(null)

      if (action === 'approve') {
        await sentinelService.updateExternalScriptStatus(scriptId, 'approved')
      } else if (action === 'ignore') {
        await sentinelService.updateExternalScriptStatus(scriptId, 'ignored')
      }

      // Refresh scripts data
      const scriptsData = await sentinelService.getExternalScriptLogs(selectedWebsite.id)
      setExternalScripts(scriptsData || [])

    } catch (error) {
      console.error('Failed to update script status:', error)
      setError('Failed to update script status')
    }
  }

  // Helper functions with defensive programming
  const getStatusColor = (status) => {
    if (!status) return 'text-gray-400'
    switch (status) {
      case 'active': return 'text-green-400'
      case 'pending_verification': return 'text-yellow-400'
      case 'issues_detected': return 'text-red-400'
      default: return 'text-gray-400'
    }
  }

  const getStatusIcon = (status) => {
    if (!status) return <Minus className="w-4 h-4" />
    switch (status) {
      case 'active': return <CheckCircle className="w-4 h-4" />
      case 'pending_verification': return <Clock className="w-4 h-4" />
      case 'issues_detected': return <AlertTriangle className="w-4 h-4" />
      default: return <Minus className="w-4 h-4" />
    }
  }

  const getTrendIcon = (trend) => {
    if (!trend) return <Minus className="w-4 h-4 text-gray-400" />
    switch (trend) {
      case 'improving': return <TrendingUp className="w-4 h-4 text-green-400" />
      case 'declining': return <TrendingDown className="w-4 h-4 text-red-400" />
      default: return <Minus className="w-4 h-4 text-gray-400" />
    }
  }

  const getCredibilityScore = (score) => {
    const numScore = Number(score) || 0
    if (numScore >= 90) return { color: 'text-green-400', bg: 'bg-green-500/20' }
    if (numScore >= 70) return { color: 'text-yellow-400', bg: 'bg-yellow-500/20' }
    return { color: 'text-red-400', bg: 'bg-red-500/20' }
  }

  const formatDate = (dateString) => {
    if (!dateString) return 'Never'
    try {
      return new Date(dateString).toLocaleString()
    } catch (error) {
      console.error('Error formatting date:', error)
      return 'Invalid Date'
    }
  }

  const getActivityIcon = (logType) => {
    if (!logType) return <Clock className="w-4 h-4 text-gray-400" />
    switch (logType) {
      case 'FACT_CHECK': return <Shield className="w-4 h-4 text-green-400" />
      case 'MISINFORMATION': return <AlertTriangle className="w-4 h-4 text-red-400" />
      case 'CONTENT_SCAN': return <Search className="w-4 h-4 text-blue-400" />
      case 'BIAS_DETECTION': return <Brain className="w-4 h-4 text-purple-400" />
      case 'SOURCE_VERIFY': return <CheckCircle className="w-4 h-4 text-green-400" />
      default: return <Clock className="w-4 h-4 text-gray-400" />
    }
  }

  // Safe data access helpers
  const getSafeNumber = (value, defaultValue = 0) => {
    const num = Number(value)
    return isNaN(num) ? defaultValue : num
  }

  const getSafeString = (value, defaultValue = '') => {
    return value && typeof value === 'string' ? value : defaultValue
  }

  const getSafeArray = (value, defaultValue = []) => {
    return Array.isArray(value) ? value : defaultValue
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

  if (loading && !sentinelData) {
    return (
      <div className="flex items-center justify-center h-64">
        <RefreshCw className="w-8 h-8 animate-spin text-blue-500" />
        <span className="ml-2 text-gray-600">Loading sentinel data...</span>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-64">
        <AlertCircle className="w-8 h-8 text-red-500" />
        <span className="ml-2 text-red-600">{error}</span>
        <Button
          onClick={() => fetchWebsites()}
          className="ml-4"
          variant="outline"
        >
          Retry
        </Button>
      </div>
    )
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Header */}
      <motion.div variants={itemVariants} className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Sentinel Dashboard</h1>
          <p className="text-gray-600 dark:text-gray-400">Monitor website integrity and detect potential issues</p>
        </div>

        {/* Website Selector */}
        <div className="flex items-center space-x-4">
          <select
            value={selectedWebsite?.id || ''}
            onChange={(e) => {
              const website = websites.find(w => w.id === parseInt(e.target.value))
              setSelectedWebsite(website)
            }}
            className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
            disabled={websites.length === 0}
          >
            {websites.length === 0 ? (
              <option value="">No websites available</option>
            ) : (
              websites.map(website => (
                <option key={website.id} value={website.id}>
                  {getSafeString(website.name, 'Unnamed Website')}
                </option>
              ))
            )}
          </select>

          <motion.button
            onClick={handleStartScan}
            disabled={scanning || !selectedWebsite || websites.length === 0}
            whileHover={{ scale: 1.05, boxShadow: "0 8px 25px rgba(59, 130, 246, 0.4)" }}
            whileTap={{ scale: 0.95 }}
            className="
              py-2 px-4 
              bg-gradient-to-r from-blue-600 to-blue-700 
              hover:from-blue-700 hover:to-blue-800 
              text-white font-semibold rounded-xl 
              border border-blue-500/30
              transition-all duration-300 
              shadow-lg shadow-blue-500/25
              flex items-center gap-2
              disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {scanning ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                Scanning...
              </>
            ) : (
              <>
                <Play className="w-4 h-4" />
                Start Scan
              </>
            )}
          </motion.button>

          <motion.button
            onClick={handleRunFactCheck}
            disabled={loading || !selectedWebsite || websites.length === 0}
            whileHover={{ scale: 1.05, boxShadow: "0 8px 25px rgba(139, 92, 246, 0.4)" }}
            whileTap={{ scale: 0.95 }}
            className="
              py-2 px-4 
              bg-gradient-to-r from-purple-600 to-purple-700 
              hover:from-purple-700 hover:to-purple-800 
              text-white font-semibold rounded-xl 
              border border-purple-500/30
              transition-all duration-300 
              shadow-lg shadow-purple-500/25
              flex items-center gap-2
              disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Brain className="w-4 h-4" />
            Run Fact Check
          </motion.button>
        </div>
      </motion.div>

      {selectedWebsite && sentinelData && (
        <>
          {/* Overview Cards */}
          <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <motion.div
              whileHover={{
                scale: 1.02,
                boxShadow: "0 20px 40px rgba(0, 0, 0, 0.3)"
              }}
              className="relative p-6 rounded-3xl h-[200px] w-full"
            >
              <div className="absolute inset-0  pointer-events-none rounded-3xl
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
                  overflow-hidden group" />
              <div className="relative z-10 h-full flex flex-col">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-white">Total Threats</h3>
                  <AlertTriangle className="h-5 w-5 text-red-400" />
                </div>
                <div className="text-3xl font-bold text-red-400 mb-2">
                  {0}
                </div>
                <p className="text-xs text-slate-400">
                  Possible threats detected
                </p>
              </div>
            </motion.div>
            <motion.div
              whileHover={{
                scale: 1.02,
                boxShadow: "0 20px 40px rgba(0, 0, 0, 0.3)"
              }}
              className="relative p-6 rounded-3xl h-[200px] w-full"
            >
              <div className="absolute inset-0 rounded-3xl pointer-events-none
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
                  overflow-hidden group" />
              <div className="relative z-10 h-full flex flex-col">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-white">External Scripts</h3>
                  <Code className="h-5 w-5 text-green-400" />
                </div>
                <div className="text-3xl font-bold text-white mb-2">
                  {getSafeArray(sentinelData.external_scripts).length}
                </div>
                <p className="text-xs text-slate-400">
                  Scripts monitored
                </p>
              </div>
            </motion.div>
            <motion.div
              whileHover={{
                scale: 1.02,
                boxShadow: "0 20px 40px rgba(0, 0, 0, 0.3)"
              }}
              className="relative p-6 rounded-3xl h-[200px] w-full"
            >
              <div className="absolute inset-0  pointer-events-none rounded-3xl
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
              overflow-hidden group" />
              <div className="relative z-10 h-full flex flex-col">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-white">Word Count</h3>
                  <FileText className="h-5 w-5 text-blue-400" />
                </div>
                <div className="text-3xl font-bold text-white mb-2">{getSafeNumber(sentinelData.word_count)}</div>
                <p className="text-xs text-slate-400">
                  Last updated: {formatDate(sentinelData.last_scanned_at)}
                </p>
              </div>
            </motion.div>

            <motion.div
              whileHover={{
                scale: 1.02,
                boxShadow: "0 20px 40px rgba(0, 0, 0, 0.3)"
              }}
              className="relative p-6 rounded-3xl h-[200px] w-full"
            >
              <div className="absolute inset-0  pointer-events-none rounded-3xl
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
              overflow-hidden group" />
              <div className="relative z-10 h-full flex flex-col">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-white">Inline Scripts</h3>
                  <Image className="h-5 w-5 text-yellow-400" />
                </div>
                <div className="text-3xl font-bold text-yellow-400 mb-2">
                  {getSafeNumber(sentinelData.inline_scripts_count)}
                </div>
                <p className="text-xs text-slate-400">
                  Inline Scripts
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* External Scripts Section */}
          <motion.div variants={itemVariants}>
            <motion.div
              whileHover={{
                scale: 1.005,
                boxShadow: "0 20px 40px rgba(0, 0, 0, 0.3)"
              }}
              className="relative h-[300px] p-6 w-full rounded-3xl scroll-hidden
              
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
              overflow-hidden group "
            >
              <div className="absolute rounded-3xl " />
              <div className="relative z-10">
                <div className="flex items-center mb-4">
                  <Code className="w-5 h-5 mr-2 text-green-400" />
                  <h3 className="text-xl font-bold text-white">External Scripts Monitoring</h3>
                </div>
                {getSafeArray(externalScripts).length > 0 ? (
                  <div className="space-y-3">
                    {externalScripts.map((script) => (

                      <div key={script.id || Math.random()} className="flex items-center justify-between p-3 rounded-xl bg-slate-700/40 border border-slate-600/30">
                        <div className="flex-1">
                          <div className="font-medium text-white">{getSafeString(script, 'Unknown URL')}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-slate-400">
                    No external scripts detected
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>

          {/* Fact Checks Section */}
          <motion.div variants={itemVariants}>
            <motion.div
              whileHover={{
                scale: 1.005,
                boxShadow: "0 20px 40px rgba(0, 0, 0, 0.3)"
              }}
              className="relative h-[300px] p-6 w-full rounded-3xl scroll-hidden
              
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
            >
              <div className="absolute inset-0 pointer-events-none rounded-3xl" />
              <div className="relative z-10">
                <div className="flex items-center mb-4">
                  <Shield className="w-5 h-5 mr-2 text-purple-400" />
                  <h3 className="text-xl font-bold text-white">Fact Check Results</h3>
                </div>
                {getSafeArray(factChecks).length > 0 ? (
                  <div className="space-y-3">
                    {factChecks.map((check) => (
                      <div key={check.id || Math.random()} className="p-3 rounded-xl bg-slate-700/40 border border-slate-600/30">
                        <div className="flex items-center justify-between mb-2">
                          <div className="font-medium text-white">{getSafeString(check.claim, 'No claim provided')}</div>
                          <span className={`px-2 py-1 rounded text-xs font-medium ${check.verdict === 'true' ? 'bg-green-100 text-green-800' :
                            check.verdict === 'false' ? 'bg-red-100 text-red-800' :
                              'bg-yellow-100 text-yellow-800'
                            }`}>
                            {getSafeString(check.verdict, 'Unknown')}
                          </span>
                        </div>
                        <div className="text-sm text-slate-300">{getSafeString(check.explanation, 'No explanation provided')}</div>
                        <div className="text-xs text-slate-500 mt-2">
                          Page: {getSafeString(check.page_path, 'Unknown')} | Run: {formatDate(check.run_at)}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-slate-400">
                    No fact checks available. Run a fact check to get started.
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>

          {/* Word Count History */}
          <motion.div variants={itemVariants}>
            <motion.div
              whileHover={{
                scale: 1.005,
                boxShadow: "0 20px 40px rgba(0, 0, 0, 0.3)"
              }}
              className="relative h-[200px] p-6  w-full  rounded-3xl "
            >
              <div className="absolute inset-0  pointer-events-none rounded-3xl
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
                overflow-hidden group" />
              <div className="relative z-10  ">
                <div className="flex items-center mb-4">
                  <FileText className="w-5 h-5 mr-2 text-blue-400" />
                  <h3 className="text-xl font-bold text-white">Word Count History</h3>
                </div>
                {getSafeArray(wordCountLogs).length > 0 ? (
                  <div className="space-y-3">
                    {wordCountLogs.map((log) => (
                      <div key={log.id || Math.random()} className="p-3 rounded-xl bg-slate-700/40 border border-slate-600/30">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-medium text-white">
                              Current: {getSafeNumber(log.current_word_count)} words
                            </div>
                            <div className="text-sm text-slate-400">
                              Previous: {getSafeNumber(log.previous_word_count)} words
                            </div>
                          </div>
                          <div className="text-right">
                            <div className={`text-lg font-bold ${getSafeNumber(log.change_percentage) > 25 ? 'text-red-400' :
                              getSafeNumber(log.change_percentage) > 10 ? 'text-yellow-400' :
                                'text-green-400'
                              }`}>
                              {getSafeNumber(log.change_percentage).toFixed(1)}%
                            </div>
                            <div className="text-xs text-slate-500">
                              {formatDate(log.detected_at)}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-slate-400">
                    No word count history available
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        </>
      )}

      {/* Show message if no websites available */}
      {websites.length === 0 && !loading && (
        <motion.div variants={itemVariants}>
          <motion.div
            whileHover={{
              scale: 1.005,
              boxShadow: "0 20px 40px rgba(0, 0, 0, 0.3)"
            }}
            className="relative p-8 rounded-[30px] w-full text-center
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
          >
            <Globe className="w-12 h-12 mx-auto mb-3 text-slate-400" />
            <p className="text-lg font-medium text-white mb-2">No websites available</p>
            <p className="text-sm text-slate-400 mb-4">
              {error ? error : 'You need to have websites set up to monitor with Sentinel. This is normal for new users.'}
            </p>
            <div className="flex gap-3 justify-center">
              <motion.button
                onClick={fetchWebsites}
                whileHover={{ scale: 1.05, boxShadow: "0 8px 25px rgba(59, 130, 246, 0.4)" }}
                whileTap={{ scale: 0.95 }}
                className="
                  py-2 px-4 
                  bg-gradient-to-r from-blue-600 to-blue-700 
                  hover:from-blue-700 hover:to-blue-800 
                  text-white font-semibold rounded-xl 
                  border border-blue-500/30
                  transition-all duration-300 
                  shadow-lg shadow-blue-500/25
                  flex items-center gap-2"
              >
                <RefreshCw className="w-4 h-4" />
                Refresh Websites
              </motion.button>
              {!error && (
                <motion.button
                  onClick={() => window.location.href = '/dashboard/websites'}
                  whileHover={{ scale: 1.05, boxShadow: "0 8px 25px rgba(34, 197, 94, 0.4)" }}
                  whileTap={{ scale: 0.95 }}
                  className="
                    py-2 px-4 
                    bg-gradient-to-r from-green-600 to-green-700 
                    hover:from-green-700 hover:to-green-800 
                    text-white font-semibold rounded-xl 
                    border border-green-500/30
                    transition-all duration-300 
                    shadow-lg shadow-green-500/25
                    flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  Add Website
                </motion.button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
      <style>
        {`
          .scroll-hidden {
            scrollbar-width: none; /* Firefox */
            -ms-overflow-style: none; /* IE/Edge */
            overflow-y: scroll;
          }
          .scroll-hidden::-webkit-scrollbar {
            display: none; /* Chrome, Safari, Edge */
          }
        `}
      </style>
    </motion.div>
  )
}
