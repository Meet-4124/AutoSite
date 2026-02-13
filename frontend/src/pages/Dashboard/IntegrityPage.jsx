// pages/Dashboard/IntegrityPage.jsx - INTEGRITY MONITORING DASHBOARD
import React, { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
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
  FileText,
  Play,
  RefreshCw,
  AlertCircle,
  Globe
} from "lucide-react"
import sentinelService from "@/services/sentinelService"

export default function IntegrityPage() {
  const [websites, setWebsites] = useState([])
  const [selectedWebsite, setSelectedWebsite] = useState(null)
  const [integrityData, setIntegrityData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [scanning, setScanning] = useState(false)
  const [error, setError] = useState(null)
  const [selectedTimeframe, setSelectedTimeframe] = useState("7d")
const [selectedFeature, setSelectedFeature] = useState(null);

  // 🔄 PRODUCTION: Real API integration
  useEffect(() => {
    fetchWebsites()
  }, [])

  useEffect(() => {
    if (selectedWebsite) {
      fetchIntegrityData(selectedWebsite.id)
    }
  }, [selectedWebsite])

  const fetchWebsites = async () => {
    try {
      setLoading(true)
      setError(null)

      // Check authentication first
      if (!sentinelService.isAuthenticated()) {
        setError('Please login to access Integrity features')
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

  const fetchIntegrityData = async (websiteId) => {
    try {
      setLoading(true)
      setError(null)

      const data = await sentinelService.getIntegrityData(websiteId)
      setIntegrityData(data)
    } catch (error) {
      console.error('Failed to fetch integrity data:', error)
      setError('Failed to fetch integrity data')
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
      console.log('Integrity scan initiated:', result)

      // Show success message
      alert('Integrity scan initiated successfully! Check logs for progress.')

      // Refresh data after a delay to show updated status
      setTimeout(() => {
        fetchIntegrityData(selectedWebsite.id)
      }, 5000)

    } catch (error) {
      console.error('Failed to start integrity scan:', error)
      setError('Failed to start integrity scan')
    } finally {
      setScanning(false)
    }
  }

  // Helper functions
  const getStatusColor = (status) => {
    if (!status) return 'text-gray-400'
    switch (status) {
      case 'active': return 'text-green-400'
      case 'pending': return 'text-yellow-400'
      case 'error': return 'text-red-400'
      default: return 'text-gray-400'
    }
  }

  const getStatusIcon = (status) => {
    if (!status) return <Minus className="w-4 h-4" />
    switch (status) {
      case 'active': return <CheckCircle className="w-4 h-4" />
      case 'pending': return <Clock className="w-4 h-4" />
      case 'error': return <AlertTriangle className="w-4 h-4" />
      default: return <Minus className="w-4 h-4" />
    }
  }

  const getLogTypeColor = (type) => {
    if (!type) return 'text-gray-400'
    switch (type) {
      case 'ERROR': return 'text-red-400'
      case 'WARNING': return 'text-yellow-400'
      case 'INFO': return 'text-green-400'
      default: return 'text-gray-400'
    }
  }

  // ✨ NEW: Component to display details for the selected feature
const FeatureDetails = ({ selectedFeature, integrityData, onClose }) => {
  if (!selectedFeature || !integrityData) {
    return (
      <div className="text-center py-20">
        <Eye className="w-12 h-12 mx-auto mb-3 text-slate-400" />
        <p className="text-lg font-medium text-white">View Issue Details</p>
        <p className="text-sm text-slate-400">Click on an issue card above to see a detailed list.</p>
      </div>
    );
  }

  const getSafeArray = (value) => (Array.isArray(value) ? value : []);

  const renderContent = () => {
    switch (selectedFeature) {
      case 'FAULTY_LINKS':
        const brokenLinks = getSafeArray(integrityData.broken_links);
        const missingLinks = getSafeArray(integrityData.missing_links);
        const allLinkIssues = [...brokenLinks, ...missingLinks];
        console.log('All Link Issues:', allLinkIssues);
        return {
          title: "Faulty Links Details",
          icon: <Link className="w-5 h-5 mr-2 text-red-400" />,
          data: allLinkIssues,
          renderItem: (item, index) => (
            
            <div key={index} className="flex flex-col md:flex-row md:items-center justify-between gap-2 p-3 rounded-lg bg-slate-700/40 border border-slate-600/30">
              <div className="flex-2 ">
                <div><span className=" mr-2 text-md rounded-sm bg-red-100 text-red-800">{item.status_code === null ? 'Missing Link' :'Broken Link'}</span></div>
                <a href={item.url} target="_blank" rel="noopener noreferrer" className="text-sm text-white hover:text-blue-400 break-all">{item.url}</a>
                <p className="text-xs">Status : {item.status_code || 'Null' } </p>
              </div>
            </div>
          )
        };
      case 'MISSING_ALT_TEXTS':
        return {
          title: "Missing Alt Texts Details",
          icon: <FileText className="w-5 h-5 mr-2 text-yellow-400" />,
          data: getSafeArray(integrityData.missing_alt_texts),
          
          renderItem: (item, index) => (
            <div key={index} className="flex flex-col md:flex-row md:items-center justify-between gap-2 p-3 rounded-lg bg-slate-700/40 border border-slate-600/30">
              <div className="flex-1">
                <p className="text-xs text-slate-400">Page URL</p>
                <a href={selectedWebsite.url} target="_blank" rel="noopener noreferrer" className="text-sm text-white hover:text-blue-400 break-all">{selectedWebsite.url}</a>
              </div>
              <div className="flex-1">
                <p className="text-xs text-slate-400">Missing Text In</p>
                <p className="text-sm text-yellow-400 break-all">{item.src}</p>
              </div>
            </div>
          )
        };
      case 'MISSING_IMAGES':
        return {
          title: "Missing Images Details",
          icon: <Image className="w-5 h-5 mr-2 text-orange-400" />,
          data: getSafeArray(integrityData.missing_images),
          renderItem: (item, index) => (
            <div key={index} className="flex flex-col md:flex-row md:items-center justify-between gap-2 p-3 rounded-lg bg-slate-700/40 border border-slate-600/30">
               <div className="flex-1">
                <p className="text-xs text-slate-400">Page URL</p>
                <a href={selectedWebsite.url} target="_blank" rel="noopener noreferrer" className="text-sm text-white hover:text-blue-400 break-all">{selectedWebsite.url}</a>
              </div>
              <div className="flex-1">
                <p className="text-xs text-slate-400">Missing Image Source</p>
                <p className="text-sm text-orange-400 break-all">{item.src}</p>
              </div>
            </div>
          )
        };
      default:
        return { title: 'Details', data: [], renderItem: () => null };
    }
  };

  const { title, icon, data, renderItem } = renderContent();

  return (
    <div className="relative z-10">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center">
            {icon}
            <h3 className="text-xl font-bold text-white">{title} ({data.length})</h3>
        </div>
        <button onClick={onClose} className="p-1 rounded-full text-slate-400 hover:bg-slate-700/50 hover:text-white transition-colors">
            <Plus className="w-5 h-5 rotate-45" />
        </button>
      </div>
      {data.length > 0 ? (
        <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
            {data.map(renderItem)}
        </div>
      ) : (
        <div className="text-center py-8 text-slate-400">
            <CheckCircle className="w-8 h-8 mx-auto mb-2 text-green-500" />
            No issues of this type were found.
        </div>
      )}
    </div>
  );
};

  const getLogIcon = (type) => {
    if (!type) return <Clock className="w-4 h-4 text-gray-400" />
    switch (type) {
      case 'ERROR': return <AlertTriangle className="w-4 h-4 text-red-400" />
      case 'WARNING': return <AlertTriangle className="w-4 h-4 text-yellow-400" />
      case 'INFO': return <CheckCircle className="w-4 h-4 text-green-400" />
      default: return <Clock className="w-4 h-4 text-gray-400" />
    }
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

  // Calculate integrity statistics
  const getIntegrityStats = () => {
    if (!integrityData) return null

    return {
      totalIssues: getSafeNumber(integrityData.broken_links_count) +
        getSafeNumber(integrityData.missing_images_count) +
        getSafeNumber(integrityData.missing_alt_texts_count)+getSafeNumber(integrityData.missing_links_count),
      criticalIssues: getSafeNumber(integrityData.broken_links_count)+getSafeNumber(integrityData.missing_links_count),
      brokenLinks: getSafeArray(integrityData.broken_links_count),
      missingAltsCount: getSafeNumber(integrityData.missing_alt_texts_count),
      missingAlts: getSafeArray(integrityData.missing_alt_texts),
      missingImagesCount: getSafeNumber(integrityData.missing_images_count),
      missingImages: getSafeArray(integrityData.missing_images),
      missingLinks: getSafeArray(integrityData.missing_links_count),
      lastScan: integrityData.last_scanned_at,
      nextScan: sentinelService.calculateNextScanTime(integrityData.last_scanned_at)
    }
  }

  // Generate scan logs from integrity data
  const getScanLogs = () => {
    if (!integrityData) return []

    const logs = []

    // Add broken links log
    if (getSafeNumber(integrityData.broken_links_count) > 0) {
      logs.push({
        id: 1,
        type: "ERROR",
        message: `${getSafeNumber(integrityData.broken_links_count)} broken links found across the website`,
        timestamp: integrityData.last_scanned_at,
        page: "All pages"
      })
    }

    // Add missing images log
    if (getSafeNumber(integrityData.missing_images_count) > 0) {
      logs.push({
        id: 2,
        type: "WARNING",
        message: `${getSafeNumber(integrityData.missing_images_count)} images missing alt attributes affecting accessibility`,
        timestamp: integrityData.last_scanned_at,
        page: "All pages"
      })
    }

    // Add missing alt text log
    if (getSafeNumber(integrityData.missing_alt_texts_count) > 0) {
      logs.push({
        id: 3,
        type: "WARNING",
        message: `${getSafeNumber(integrityData.missing_alt_texts_count)} images missing alt text affecting SEO and accessibility`,
        timestamp: integrityData.last_scanned_at,
        page: "All pages"
      })
    }

    // Add success log if no issues
    if (logs.length === 0) {
      logs.push({
        id: 4,
        type: "INFO",
        message: "Daily integrity scan completed successfully - no issues detected",
        timestamp: integrityData.last_scanned_at,
        page: "All pages"
      })
    }

    return logs.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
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

  if (loading && !integrityData) {
    return (
      <div className="flex items-center justify-center h-64">
        <RefreshCw className="w-8 h-8 animate-spin text-blue-500" />
        <span className="ml-2 text-gray-600">Loading integrity data...</span>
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

  const integrityStats = getIntegrityStats()
  const scanLogs = getScanLogs()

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
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Integrity Monitoring</h1>
          <p className="text-gray-600 dark:text-gray-400">Monitor website integrity, broken links, and accessibility issues</p>
        </div>

        {/* Website Selector and Actions */}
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
                <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                Scanning...
              </>
            ) : (
              <>
                <Play className="w-4 h-4 mr-2" />
                Start Integrity Scan
              </>
            )}
          </motion.button>
        </div>
      </motion.div>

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
              {error ? error : 'You need to have websites set up to monitor their integrity. This is normal for new users.'}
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
                <RefreshCw className="w-4 h-4 mr-2" />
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

      {selectedWebsite && integrityData && (
        <>
          {/* Integrity Statistics */}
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
                  <h3 className="text-lg font-bold text-white">Total Issues</h3>
                  <AlertTriangle className="h-5 w-5 text-red-400" />
                </div>
                <div className="text-3xl font-bold text-red-400 mb-2">
                  {integrityStats.totalIssues}
                </div>
                <p className="text-xs text-slate-400">
                  Issues detected
                </p>
              </div>
            </motion.div>

            <motion.div
              whileHover={{
                scale: 1.02,
                boxShadow: "0 20px 40px rgba(0, 0, 0, 0.3)"
              }}
              onClick={() => setSelectedFeature('FAULTY_LINKS')}
              className="relative p-6 rounded-3xl h-[200px] w-full cursor-pointer transition-all duration-300 ${selectedFeature === 'FAULTY_LINKS' ? 'ring-2 ring-blue-500' : ''}"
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
                  <h3 className="text-lg font-bold text-white">Faulty Links</h3>
                  <AlertTriangle className="h-5 w-5 text-red-400" />
                </div>
                <div className="text-3xl font-bold text-red-400 mb-2">
                  {integrityStats.criticalIssues}
                </div>
                <p className="text-xs text-slate-400">
                  Link issues
                </p>
              </div>
            </motion.div>

            <motion.div
              whileHover={{
                scale: 1.02,
                boxShadow: "0 20px 40px rgba(0, 0, 0, 0.3)"
              }}
              onClick={() => setSelectedFeature('MISSING_ALT_TEXTS')}
              className="relative p-6 rounded-3xl h-[200px] w-full cursor-pointer transition-all duration-300 ${selectedFeature === 'MISSING_ALT_TEXTS' ? 'ring-2 ring-yellow-500' : ''}"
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
                  <h3 className="text-lg font-bold text-white">Missing Alt Text</h3>
                  <Image className="h-5 w-5 text-yellow-400" />
                </div>
                <div className="text-3xl font-bold text-yellow-400 mb-2">
                  {integrityStats.missingAltsCount}
                </div>
                <p className="text-xs text-slate-400">
                  Accessibility issues
                </p>
              </div>
            </motion.div>

            <motion.div
              whileHover={{
                scale: 1.02,
                boxShadow: "0 20px 40px rgba(0, 0, 0, 0.3)"
              }}
              onClick={() => setSelectedFeature('MISSING_IMAGES')}
              className="relative p-6 rounded-3xl h-[200px] w-full cursor-pointer transition-all duration-300 ${selectedFeature === 'MISSING_IMAGES' ? 'ring-2 ring-orange-500' : ''}"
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
                  <h3 className="text-lg font-bold text-white">Missing Images</h3>
                  <Image className="h-5 w-5 text-orange-400" />
                </div>
                <div className="text-3xl font-bold text-orange-400 mb-2">
                  {integrityStats.missingImagesCount}
                </div>
                <p className="text-xs text-slate-400">
                  Image issues
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Monitored Features */}
          <motion.div variants={itemVariants}>
            <motion.div
            
              whileHover={{
                scale: 1.005,
                boxShadow: "0 20px 40px rgba(0, 0, 0, 0.3)"
              }}
              className="relative p-6 rounded-3xl w-full h-[300px] scroll-hidden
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
              <FeatureDetails 
                selectedFeature={selectedFeature} 
                integrityData={integrityData}
                onClose={() => setSelectedFeature(null)} 
              />
            </motion.div>
          </motion.div> 

          {/* Scan Logs */}
          <motion.div variants={itemVariants}>
            <motion.div
              whileHover={{
                scale: 1.005,
                boxShadow: "0 20px 40px rgba(0, 0, 0, 0.3)"
              }}
              className="relative p-6 rounded-3xl w-full"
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
              <div className="relative z-10">
                <div className="flex items-center mb-4">
                  <Activity className="w-5 h-5 mr-2 text-purple-400" />
                  <h3 className="text-xl font-bold text-white">Scan Logs</h3>
                </div>
                {scanLogs.length > 0 ? (
                  <div className="space-y-3">
                    {scanLogs.map((log) => (
                      <div key={log.id} className="flex items-start gap-3 p-3 rounded-xl bg-slate-700/40 border border-slate-600/30">
                        <div className="mt-0.5">
                          {getLogIcon(log.type)}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className={`px-2 py-1 rounded text-xs font-medium ${log.type === 'ERROR' ? 'bg-red-100 text-red-800' :
                              log.type === 'WARNING' ? 'bg-yellow-100 text-yellow-800' :
                                'bg-green-100 text-green-800'
                              }`}>
                              {log.type}
                            </span>
                            <span className="text-xs text-slate-400">{log.page}</span>
                          </div>
                          <p className="text-sm text-white mb-1">
                            {log.message}
                          </p>
                          <p className="text-xs text-slate-400">
                            {formatDate(log.timestamp)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-slate-400">
                    No scan logs available
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>

          {/* Next Scan Information */}
          <motion.div variants={itemVariants}>
            <motion.div
              whileHover={{
                scale: 1.005,
                boxShadow: "0 20px 40px rgba(0, 0, 0, 0.3)"
              }}
              className="relative p-6 rounded-3xl w-full"
            >
              <div className="absolute inset-0 pointer-events-none rounded-3xl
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
              <div className="relative z-10">
                <div className="flex items-center mb-4">
                  <Clock className="w-5 h-5 mr-2 text-indigo-400" />
                  <h3 className="text-xl font-bold text-white">Scan Schedule</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-medium mb-2 text-white">Last Scan</h4>
                    <p className="text-sm text-slate-400">
                      {formatDate(integrityStats.lastScan)}
                    </p>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2 text-white">Next Scheduled Scan</h4>
                    <p className="text-sm text-slate-400">
                      {formatDate(integrityStats.nextScan)}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </>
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
