// // pages/Dashboard/DashboardOverview.jsx
// import React, { useState, useEffect } from "react"
// import { motion } from "framer-motion"
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
// import { Button } from "@/components/ui/button"
// import {
//   Globe,
//   Shield,
//   Activity,
//   AlertTriangle,
//   CheckCircle,
//   Clock,
//   TrendingUp,
//   TrendingDown,
//   Minus,
//   Plus,
//   ExternalLink,
//   Settings,
//   AlertCircle
// } from "lucide-react"
// import { dashboardData } from "../../data/dummyData"

// export default function DashboardOverview() {
//   const [selectedWebsite, setSelectedWebsite] = useState(dashboardData.performance.selectedWebsiteId)
//   const [loading, setLoading] = useState(false)

//   // Animation variants
//   const containerVariants = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: {
//         staggerChildren: 0.1,
//       },
//     },
//   }

//   const itemVariants = {
//     hidden: { opacity: 0, y: 20 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: {
//         duration: 0.6,
//         ease: "easeOut",
//       },
//     },
//   }

//   // Get selected website performance data
//   const selectedWebsiteData = dashboardData.websites.find(site => site.id === selectedWebsite)
//   const performanceData = dashboardData.performance.websites[selectedWebsite]

//   // Helper functions
//   const getStatusColor = (status) => {
//     switch (status) {
//       case 'active': return 'text-green-600 dark:text-green-400'
//       case 'pending_verification': return 'text-yellow-600 dark:text-yellow-400'
//       case 'issues_detected': return 'text-red-600 dark:text-red-400'
//       default: return 'text-gray-600 dark:text-gray-400'
//     }
//   }

//   const getStatusIcon = (status) => {
//     switch (status) {
//       case 'active': return <CheckCircle className="w-4 h-4" />
//       case 'pending_verification': return <Clock className="w-4 h-4" />
//       case 'issues_detected': return <AlertTriangle className="w-4 h-4" />
//       default: return <Minus className="w-4 h-4" />
//     }
//   }

//   const getTrendIcon = (trend) => {
//     switch (trend) {
//       case 'improving': return <TrendingUp className="w-4 h-4 text-green-500" />
//       case 'declining': return <TrendingDown className="w-4 h-4 text-red-500" />
//       default: return <Minus className="w-4 h-4 text-gray-500" />
//     }
//   }

//   const getPerformanceScore = (score) => {
//     if (score >= 90) return { color: 'text-green-600 dark:text-green-400', bg: 'bg-green-100 dark:bg-green-900/20' }
//     if (score >= 70) return { color: 'text-yellow-600 dark:text-yellow-400', bg: 'bg-yellow-100 dark:bg-yellow-900/20' }
//     return { color: 'text-red-600 dark:text-red-400', bg: 'bg-red-100 dark:bg-red-900/20' }
//   }

//   const formatDate = (dateString) => {
//     return new Date(dateString).toLocaleString()
//   }

//   const getActivityIcon = (logType) => {
//     switch (logType) {
//       case 'SECURITY_SCAN': return <Shield className="w-4 h-4 text-green-500" />
//       case 'SECURITY_THREAT': return <AlertTriangle className="w-4 h-4 text-red-500" />
//       case 'PERFORMANCE_ALERT': return <Activity className="w-4 h-4 text-blue-500" />
//       case 'FACT_CHECK': return <CheckCircle className="w-4 h-4 text-purple-500" />
//       case 'WEBSITE_ADDED': return <Plus className="w-4 h-4 text-green-500" />
//       default: return <Clock className="w-4 h-4 text-gray-500" />
//     }
//   }

//   return (
//     <motion.div
//       variants={containerVariants}
//       initial="hidden"
//       animate="visible"
//       className="space-y-6"
//     >
//       {/* Welcome Section */}
//       <motion.div variants={itemVariants}>
//         <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white mb-2">
//           Welcome back, {dashboardData.user.full_name}! 👋
//         </h1>
//         <p className="text-gray-600 dark:text-gray-400">
//           Here's what's happening with your websites today
//         </p>
//       </motion.div>

//       {/* Main Dashboard Grid - Matching Your Mockup */}
//       <motion.div 
//         variants={containerVariants}
//         className="grid grid-cols-1 lg:grid-cols-3 gap-6"
//       >
//         {/* Card 1: Your Sites */}
//         <motion.div variants={itemVariants} className="lg:row-span-2">
//           <Card className="h-full bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border border-white/20 dark:border-gray-700/30 shadow-2xl">
//             <CardHeader className="pb-3">
//               <CardTitle className="flex items-center justify-between text-gray-900 dark:text-white">
//                 Your Sites
//                 {dashboardData.overview.unverified_websites > 0 && (
//                   <span className="bg-yellow-100 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-300 text-xs px-2 py-1 rounded-full">
//                     {dashboardData.overview.unverified_websites} pending
//                   </span>
//                 )}
//               </CardTitle>
//             </CardHeader>
//             <CardContent className="space-y-3">
//               {/* Website List */}
//               <div className="space-y-3 max-h-96 overflow-y-auto">
//                 {dashboardData.websites.map((website) => (
//                   <div
//                     key={website.id}
//                     className="p-3 rounded-lg bg-gray-50 dark:bg-gray-800/50 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
//                   >
//                     <div className="flex items-start justify-between">
//                       <div className="flex-1 min-w-0">
//                         <div className="flex items-center gap-2">
//                           <h4 className="font-medium text-gray-900 dark:text-white truncate">
//                             {website.name}
//                           </h4>
//                           <div className={`flex items-center gap-1 ${getStatusColor(website.status)}`}>
//                             {getStatusIcon(website.status)}
//                           </div>
//                         </div>
//                         <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
//                           {website.url}
//                         </p>
//                         {website.last_scan && (
//                           <p className="text-xs text-gray-400 dark:text-gray-500">
//                             Last scan: {formatDate(website.last_scan)}
//                           </p>
//                         )}
//                       </div>
//                       <div className="flex gap-1">
//                         <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
//                           <ExternalLink className="w-3 h-3" />
//                         </Button>
//                         <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
//                           <Settings className="w-3 h-3" />
//                         </Button>
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>

//               {/* Add Website Button */}
//               <Button 
//                 className="w-full mt-4 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white"
//                 onClick={() => console.log('Add new website')}
//               >
//                 <Plus className="w-4 h-4 mr-2" />
//                 Add New Website
//               </Button>
//             </CardContent>
//           </Card>
//         </motion.div>

//         {/* Card 2: Security Status */}
//         <motion.div variants={itemVariants}>
//           <Card className="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border border-white/20 dark:border-gray-700/30 shadow-2xl">
//             <CardHeader className="pb-3">
//               <CardTitle className="flex items-center gap-2 text-gray-900 dark:text-white">
//                 <Shield className="w-5 h-5" />
//                 Security Status
//               </CardTitle>
//             </CardHeader>
//             <CardContent>
//               <div className="space-y-4">
//                 {/* Active Threats */}
//                 <div className="flex items-center justify-between">
//                   <span className="text-sm text-gray-600 dark:text-gray-400">Active Threats</span>
//                   <div className="flex items-center gap-1">
//                     {dashboardData.security.active_threats > 0 ? (
//                       <AlertTriangle className="w-4 h-4 text-red-500" />
//                     ) : (
//                       <CheckCircle className="w-4 h-4 text-green-500" />
//                     )}
//                     <span className={`font-semibold ${
//                       dashboardData.security.active_threats > 0 
//                         ? 'text-red-600 dark:text-red-400' 
//                         : 'text-green-600 dark:text-green-400'
//                     }`}>
//                       {dashboardData.security.active_threats}
//                     </span>
//                   </div>
//                 </div>

//                 {/* Last Scan */}
//                 <div className="flex items-center justify-between">
//                   <span className="text-sm text-gray-600 dark:text-gray-400">Last Scan</span>
//                   <span className="text-sm font-medium text-gray-900 dark:text-white">
//                     {formatDate(dashboardData.security.last_scan_date)}
//                   </span>
//                 </div>

//                 {/* Status Message */}
//                 <div className="p-3 rounded-lg bg-gray-50 dark:bg-gray-800/50">
//                   <p className="text-sm text-gray-700 dark:text-gray-300">
//                     {dashboardData.security.status_message}
//                   </p>
//                 </div>

//                 {/* Action Button */}
//                 <Button 
//                   variant="outline"
//                   className="w-full text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-800 hover:bg-blue-50 dark:hover:bg-blue-900/20"
//                 >
//                   View Security Details
//                 </Button>
//               </div>
//             </CardContent>
//           </Card>
//         </motion.div>

//         {/* Card 3: Web Vitals Scores */}
//         <motion.div variants={itemVariants}>
//           <Card className="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border border-white/20 dark:border-gray-700/30 shadow-2xl">
//             <CardHeader className="pb-3">
//               <CardTitle className="flex items-center gap-2 text-gray-900 dark:text-white">
//                 <Activity className="w-5 h-5" />
//                 Web Vitals Scores
//               </CardTitle>
//             </CardHeader>
//             <CardContent>
//               <div className="space-y-4">
//                 {/* Website Selector */}
//                 <select
//                   value={selectedWebsite}
//                   onChange={(e) => setSelectedWebsite(parseInt(e.target.value))}
//                   className="w-full p-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
//                 >
//                   {dashboardData.websites.filter(site => site.status === 'active').map((website) => (
//                     <option key={website.id} value={website.id}>
//                       {website.name}
//                     </option>
//                   ))}
//                 </select>

//                 {selectedWebsiteData && performanceData && (
//                   <>
//                     {/* Overall Score */}
//                     <div className="text-center">
//                       <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${getPerformanceScore(performanceData.overall_score).bg}`}>
//                         <span className={`text-2xl font-bold ${getPerformanceScore(performanceData.overall_score).color}`}>
//                           {performanceData.overall_score}
//                         </span>
//                         {getTrendIcon(performanceData.trend)}
//                       </div>
//                       <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Overall Score</p>
//                     </div>

//                     {/* Individual Metrics */}
//                     <div className="space-y-3">
//                       <div className="flex justify-between items-center">
//                         <span className="text-sm text-gray-600 dark:text-gray-400">LCP</span>
//                         <span className="text-sm font-medium text-gray-900 dark:text-white">
//                           {(performanceData.lcp_ms / 1000).toFixed(1)}s
//                         </span>
//                       </div>
//                       <div className="flex justify-between items-center">
//                         <span className="text-sm text-gray-600 dark:text-gray-400">INP</span>
//                         <span className="text-sm font-medium text-gray-900 dark:text-white">
//                           {performanceData.inp_ms}ms
//                         </span>
//                       </div>
//                       <div className="flex justify-between items-center">
//                         <span className="text-sm text-gray-600 dark:text-gray-400">CLS</span>
//                         <span className="text-sm font-medium text-gray-900 dark:text-white">
//                           {performanceData.cls.toFixed(2)}
//                         </span>
//                       </div>
//                     </div>

//                     <p className="text-xs text-gray-400 dark:text-gray-500">
//                       Updated: {formatDate(performanceData.last_updated)}
//                     </p>
//                   </>
//                 )}
//               </div>
//             </CardContent>
//           </Card>
//         </motion.div>

//         {/* Card 4: Guardian Log - Full Width */}
//         <motion.div variants={itemVariants} className="lg:col-span-2">
//           <Card className="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border border-white/20 dark:border-gray-700/30 shadow-2xl">
//             <CardHeader className="pb-3">
//               <CardTitle className="flex items-center gap-2 text-gray-900 dark:text-white">
//                 <Clock className="w-5 h-5" />
//                 Guardian Log
//               </CardTitle>
//             </CardHeader>
//             <CardContent>
//               <div className="space-y-3 max-h-64 overflow-y-auto">
//                 {dashboardData.overview.recent_activities.map((activity) => (
//                   <div
//                     key={activity.id}
//                     className="flex items-start gap-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-800/50 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
//                   >
//                     <div className="mt-0.5">
//                       {getActivityIcon(activity.log_type)}
//                     </div>
//                     <div className="flex-1 min-w-0">
//                       <p className="text-sm text-gray-900 dark:text-white">
//                         {activity.message}
//                       </p>
//                       <p className="text-xs text-gray-500 dark:text-gray-400">
//                         {formatDate(activity.timestamp)}
//                       </p>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </CardContent>
//           </Card>
//         </motion.div>
//       </motion.div>
//     </motion.div>
//   )
// }



// 2nd duplicate sidebar issued
// // layouts/DashboardLayout.jsx - TESTING MODE
// // For PRODUCTION: Uncomment the authentication checks marked with // PRODUCTION:

// import React, { useState, useEffect } from "react"
// import { Outlet, useNavigate, useLocation } from "react-router-dom"
// import { motion } from "framer-motion"
// import { Button } from "@/components/ui/button"
// import {
//   LayoutDashboard,
//   Shield,
//   Eye,
//   Settings,
//   LogOut,
//   Menu,
//   X,
//   Sun,
//   Moon,
//   Bell,
//   Search,
//   User
// } from "lucide-react"
// import { useTheme } from "@/pages/Landing/theme-provider"

// export default function DashboardLayout() {
//   const { theme, setTheme } = useTheme()
//   const navigate = useNavigate()
//   const location = useLocation()
//   const [sidebarOpen, setSidebarOpen] = useState(false)
//   const [user, setUser] = useState(null)

//   // 🧪 TESTING MODE: Load user data or use dummy data
//   useEffect(() => {
//     const userData = localStorage.getItem("user")
//     if (userData) {
//       setUser(JSON.parse(userData))
//     } else {
//       // 🧪 TESTING MODE: Use dummy user data
//       setUser({
//         id: 1,
//         email: "test@example.com",
//         full_name: "Test User",
//         organization_role: "admin",
//         organization_name: "Test Organization"
//       })
      
//       // PRODUCTION: Uncomment this for real authentication
//       // navigate("/login")
//     }
//   }, [navigate])

//   // Navigation items matching your mockup
//   const navigationItems = [
//     {
//       name: "Dashboard",
//       href: "/dashboard",
//       icon: LayoutDashboard,
//       current: location.pathname === "/dashboard"
//     },
//     {
//       name: "Integrity",
//       href: "/dashboard/integrity",
//       icon: Shield,
//       current: location.pathname.startsWith("/dashboard/integrity")
//     },
//     {
//       name: "Sentinel",
//       href: "/dashboard/sentinel",
//       icon: Eye,
//       current: location.pathname.startsWith("/dashboard/sentinel")
//     },
//     {
//       name: "CMS",
//       href: "/dashboard/cms",
//       icon: Settings,
//       current: location.pathname.startsWith("/dashboard/cms")
//     }
//   ]

//   // Handle logout
//   const handleLogout = async () => {
//     // 🧪 TESTING MODE: Just clear data and redirect
//     localStorage.removeItem("access_token")
//     localStorage.removeItem("refresh_token")
//     localStorage.removeItem("user")
//     navigate("/login")

//     // PRODUCTION: Uncomment this for real logout API call
//     /*
//     try {
//       const refreshToken = localStorage.getItem("refresh_token")
      
//       await fetch("http://localhost:8000/api/auth/logout/", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           "Authorization": `Bearer ${localStorage.getItem("access_token")}`
//         },
//         body: JSON.stringify({
//           refresh: refreshToken
//         })
//       })
//     } catch (error) {
//       console.error("Logout error:", error)
//     } finally {
//       localStorage.removeItem("access_token")
//       localStorage.removeItem("refresh_token")
//       localStorage.removeItem("user")
//       navigate("/login")
//     }
//     */
//   }

//   // 🧪 TESTING MODE: Always show content (remove loading state)
//   // PRODUCTION: Uncomment this loading check
//   /*
//   if (!user) {
//     return (
//       <div className="min-h-screen bg-white dark:bg-gray-900 flex items-center justify-center">
//         <div className="text-center">
//           <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-xl mx-auto mb-4 animate-pulse">
//             A
//           </div>
//           <p className="text-gray-600 dark:text-gray-400">Loading...</p>
//         </div>
//       </div>
//     )
//   }
//   */

//   return (
//     <div className="min-h-screen bg-white dark:bg-gray-900 relative overflow-hidden flex">
//       {/* Hero-style Background Elements */}
//       <div className="absolute inset-0 pointer-events-none">
//         {/* Subtle gradient background */}
//         <div className="absolute inset-0 bg-gradient-to-br from-blue-50/30 via-transparent to-purple-50/20 dark:from-blue-900/20 dark:via-transparent dark:to-purple-900/10" />
        
//         {/* Floating geometric shapes */}
//         <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-r from-blue-400/10 to-purple-400/10 rounded-full blur-xl" />
//         <div className="absolute top-40 right-20 w-20 h-20 bg-gradient-to-r from-purple-400/10 to-pink-400/10 rounded-full blur-lg" />
//         <div className="absolute bottom-32 left-20 w-28 h-28 bg-gradient-to-r from-indigo-400/10 to-blue-400/10 rounded-full blur-xl" />
//         <div className="absolute bottom-20 right-32 w-16 h-16 bg-gradient-to-r from-pink-400/10 to-purple-400/10 rounded-full blur-lg" />
        
//         {/* Grid pattern overlay */}
//         <div className="absolute inset-0 opacity-[0.02] dark:opacity-[0.05]">
//           <div className="absolute inset-0" style={{
//             backgroundImage: `radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)`,
//             backgroundSize: '24px 24px'
//           }} />
//         </div>
//       </div>

//       {/* Sidebar */}
//       <div className={`relative z-40 lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 ${sidebarOpen ? 'flex' : 'hidden'}`}>
//         {/* Sidebar backdrop - mobile only */}
//         {sidebarOpen && (
//           <div
//             className="fixed inset-0 bg-black/50 backdrop-blur-sm lg:hidden"
//             onClick={() => setSidebarOpen(false)}
//           />
//         )}

//         {/* Sidebar content */}
//         <div className="relative flex flex-col h-full w-64 bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border-r border-white/20 dark:border-gray-700/30 shadow-2xl">
//           {/* Logo */}
//           <div className="flex items-center gap-3 px-6 py-6 border-b border-white/20 dark:border-gray-700/30">
//             <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">
//               A
//             </div>
//             <span className="text-xl font-bold text-gray-900 dark:text-white">AutoSite</span>
            
//             {/* Mobile close button */}
//             <Button
//               onClick={() => setSidebarOpen(false)}
//               variant="ghost"
//               size="sm"
//               className="ml-auto lg:hidden"
//             >
//               <X className="w-4 h-4" />
//             </Button>
//           </div>

//           {/* Navigation */}
//           <nav className="flex-1 px-4 py-6 space-y-2">
//             {navigationItems.map((item) => {
//               const Icon = item.icon
//               return (
//                 <Button
//                   key={item.name}
//                   onClick={() => {
//                     navigate(item.href)
//                     setSidebarOpen(false)
//                   }}
//                   variant={item.current ? "default" : "ghost"}
//                   className={`w-full justify-start gap-3 ${
//                     item.current
//                       ? "bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg"
//                       : "text-gray-700 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-gray-800"
//                   }`}
//                 >
//                   <Icon className="w-5 h-5" />
//                   {item.name}
//                 </Button>
//               )
//             })}
//           </nav>

//           {/* Profile section at bottom */}
//           <div className="p-4 border-t border-white/20 dark:border-gray-700/30">
//             {/* 🧪 TESTING MODE indicator */}
//             <div className="mb-3 p-2 bg-yellow-100 dark:bg-yellow-900/20 rounded-lg">
//               <p className="text-xs text-yellow-700 dark:text-yellow-300 text-center">
//                 🧪 Testing Mode
//               </p>
//             </div>

//             <Button
//               onClick={() => navigate("/dashboard/profile")}
//               variant="ghost"
//               className="w-full justify-start gap-3 mb-3 text-gray-700 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-gray-800"
//             >
//               <User className="w-5 h-5" />
//               Profile
//             </Button>
            
//             <div className="flex items-center gap-3 mb-4">
//               <div className="w-8 h-8 bg-gradient-to-br from-gray-400 to-gray-600 rounded-full flex items-center justify-center text-white text-sm font-medium">
//                 {user?.full_name?.charAt(0) || user?.email?.charAt(0) || 'T'}
//               </div>
//               <div className="flex-1 min-w-0">
//                 <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
//                   {user?.full_name || user?.email || 'Test User'}
//                 </p>
//                 <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
//                   {user?.organization_role || 'admin'}
//                 </p>
//               </div>
//             </div>
            
//             <Button
//               onClick={handleLogout}
//               variant="outline"
//               size="sm"
//               className="w-full justify-start gap-2 text-red-600 dark:text-red-400 border-red-200 dark:border-red-800 hover:bg-red-50 dark:hover:bg-red-900/20"
//             >
//               <LogOut className="w-4 h-4" />
//               Sign Out
//             </Button>
//           </div>
//         </div>
//       </div>

//       {/* Main content */}
//       <div className="flex-1 lg:pl-64">
//         {/* Top header */}
//         <header className="sticky top-0 z-30 bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border-b border-white/20 dark:border-gray-700/30 shadow-sm">
//           <div className="flex items-center justify-between px-4 lg:px-8 py-4">
//             {/* Mobile menu button */}
//             <Button
//               onClick={() => setSidebarOpen(true)}
//               variant="ghost"
//               size="sm"
//               className="lg:hidden"
//             >
//               <Menu className="w-5 h-5" />
//             </Button>

//             {/* Organization name */}
//             <div className="flex-1 lg:flex-initial">
//               <h1 className="text-lg font-semibold text-gray-900 dark:text-white">
//                 {user?.organization_name || "Test Organization"}
//               </h1>
//             </div>

//             {/* Header actions */}
//             <div className="flex items-center gap-2">
//               <Button variant="ghost" size="sm" className="relative">
//                 <Bell className="w-5 h-5" />
//                 <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
//               </Button>

//               <Button
//                 onClick={() => setTheme(theme === "light" ? "dark" : "light")}
//                 variant="ghost"
//                 size="sm"
//                 className="text-gray-700 dark:text-gray-300"
//               >
//                 {theme === "light" ? (
//                   <Moon className="w-5 h-5" />
//                 ) : (
//                   <Sun className="w-5 h-5" />
//                 )}
//               </Button>
//             </div>
//           </div>
//         </header>

//         {/* Page content */}
//         <main className="p-4 lg:p-8 relative z-10">
//           <Outlet />
//         </main>
//       </div>
//     </div>
//   )
// }

// pages/Dashboard/DashboardOverview.jsx - STEP 5: FIXED LAYOUT + SLIGHTLY WIDER CARD 1
import React, { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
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
  ArrowRight
} from "lucide-react"

// 🧪 DUMMY DATA - Easy to replace with API calls
const dummyData = {
  websites: [
    { id: 101, name: "Example Portfolio", url: "https://example.com", status: "active", is_verified: true, last_scan: "2025-08-20T18:30:00Z" },
    { id: 102, name: "My Store", url: "https://mystore.com", status: "active", is_verified: true, last_scan: "2025-08-20T17:45:00Z" },
    { id: 103, name: "Blog Site", url: "https://blog.example.com", status: "pending_verification", is_verified: false, last_scan: null },
    { id: 104, name: "Portfolio Dev", url: "https://portfolio.dev", status: "active", is_verified: true, last_scan: "2025-08-20T16:00:00Z" }
  ],
  security: {
    active_threats: 1,
    last_scan_date: "2025-08-20T18:30:00Z",
    status_message: "1 potential threat detected. All other sites secure."
  },
  performance: {
    selectedWebsiteId: 101,
    websites: {
      101: { name: "Example Portfolio", lcp_ms: 1150, inp_ms: 95, cls: 0.08, overall_score: 89, trend: "improving" },
      102: { name: "My Store", lcp_ms: 1250, inp_ms: 120, cls: 0.12, overall_score: 82, trend: "stable" }
    }
  },
  activities: [
    { id: 1, log_type: "SECURITY_SCAN", message: "Security scan completed for example.com - All clear", timestamp: "2025-08-20T18:30:00Z" },
    { id: 2, log_type: "PERFORMANCE_ALERT", message: "LCP score improved for mystore.com - Now 1.2s", timestamp: "2025-08-20T17:45:00Z" },
    { id: 3, log_type: "FACT_CHECK", message: "AI Sentinel detected potential misinformation on blog.example.com", timestamp: "2025-08-20T16:20:00Z" },
    { id: 4, log_type: "WEBSITE_ADDED", message: "New website 'portfolio.dev' added to monitoring", timestamp: "2025-08-20T15:10:00Z" },
    { id: 5, log_type: "SECURITY_THREAT", message: "Potential malware detected on oldsite.com - Investigating", timestamp: "2025-08-20T14:30:00Z" },
    { id: 6, log_type: "SECURITY_SCAN", message: "Weekly security audit completed successfully", timestamp: "2025-08-20T13:15:00Z" },
    { id: 7, log_type: "PERFORMANCE_ALERT", message: "Page speed optimization applied to blog.example.com", timestamp: "2025-08-20T12:00:00Z" }
  ]
}

export default function DashboardOverview() {
  const [selectedWebsite, setSelectedWebsite] = useState(dummyData.performance.selectedWebsiteId)

  // Helper functions
  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-green-400'
      case 'pending_verification': return 'text-yellow-400'  
      case 'issues_detected': return 'text-red-400'
      default: return 'text-gray-400'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'active': return <CheckCircle className="w-4 h-4" />
      case 'pending_verification': return <Clock className="w-4 h-4" />
      case 'issues_detected': return <AlertTriangle className="w-4 h-4" />
      default: return <Minus className="w-4 h-4" />
    }
  }

  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'improving': return <TrendingUp className="w-4 h-4 text-green-400" />
      case 'declining': return <TrendingDown className="w-4 h-4 text-red-400" />
      default: return <Minus className="w-4 h-4 text-gray-400" />
    }
  }

  const getPerformanceScore = (score) => {
    if (score >= 90) return { color: 'text-green-400', bg: 'bg-green-500/20' }
    if (score >= 70) return { color: 'text-yellow-400', bg: 'bg-yellow-500/20' }
    return { color: 'text-red-400', bg: 'bg-red-500/20' }
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString()
  }

  const getActivityIcon = (logType) => {
    switch (logType) {
      case 'SECURITY_SCAN': return <Shield className="w-4 h-4 text-green-400" />
      case 'SECURITY_THREAT': return <AlertTriangle className="w-4 h-4 text-red-400" />
      case 'PERFORMANCE_ALERT': return <Activity className="w-4 h-4 text-blue-400" />
      case 'FACT_CHECK': return <CheckCircle className="w-4 h-4 text-purple-400" />
      case 'WEBSITE_ADDED': return <Plus className="w-4 h-4 text-green-400" />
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

  const selectedWebsiteData = dummyData.performance.websites[selectedWebsite]

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
  

      {/* FIXED LAYOUT - Back to Working Grid with Slightly Wider Card 1 */}
      <motion.div 
        variants={containerVariants}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6"
      >
        {/* Card 1: Your Sites - SLIGHTLY WIDER (max-width increased) */}
        <motion.div 
          variants={itemVariants}
          whileHover={{ 
            scale: 1.02,
            boxShadow: "0 20px 40px rgba(0, 0, 0, 0.3)"
          }}
          className="md:col-span-2 lg:col-span-1 lg:row-span-2 max-w-[21rem] mx-auto lg:mx-0"
        >
          <div className="relative p-6 rounded-[30px] h-[600px] w-full max-w-[450px] mx-auto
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
                <h3 className="text-xl font-bold text-white">Your Sites</h3>
                <span className="bg-blue-500/20 text-blue-300 text-xs px-3 py-1 rounded-full border border-blue-500/30">
                  {dummyData.websites.length}
                </span>
              </div>
              
              <div className="flex-1 space-y-3 overflow-y-auto scrollbar-hide">
                {dummyData.websites.map((website) => (
                  <motion.div
                    key={website.id}
                    whileHover={{ scale: 1.02 }}
                    className="p-5 rounded-xl bg-slate-700/40 border border-slate-600/30 backdrop-blur-sm "
                  >
                    <div className="flex items-start justify-between w-[100%]">
                      <div className="flex-1 min-w-0 pr-2">
                        <div className="flex items-center gap-2 mb-1">
                          {/* <h4 className="font-semibold text-white truncate text-sm">
                            {website.name}
                          </h4> */}
                          <div className={`${getStatusColor(website.status)}`}>
                            {getStatusIcon(website.status)}
                          </div>
                        </div>
                        <p className="text-xs text-slate-400 truncate">
                          {website.url}
                        </p>
                        {website.last_scan && (
                          <p className="text-xs text-slate-500 truncate mt-1">
                            Last scan: {formatDate(website.last_scan)}
                          </p>
                        )}
                      </div>
                      <div className="flex gap-1">
                        <Button variant="ghost" size="sm" className="h-6 w-6 p-0 text-slate-400 hover:text-white" >
                          <ExternalLink className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <motion.button
          // onClick={() => {navigate('/login')
          //       setIsMobileMenuOpen(false)
          //     }} 
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0 6px 24px 0 rgba(60, 130, 230, 0.35)" 
            }}
            whileTap={{ scale: 0.95 }}
            className="
              relative flex items-center gap-2 
              px-6 py-3 sm:px-7 sm:py-3.5 md:px-3 md:py-2 text-sm sm:text-base font-medium rounded-[22px] 
              bg-white 
              text-gray-700
              border border-blue-200/60
              shadow-[0_2px_16px_0_rgba(96,165,250,0.12)]
              transition-all duration-300
              before:absolute before:inset-0 before:rounded-[22px] before:bg-gradient-to-br before:from-blue-400/15 before:to-blue-600/10 before:pointer-events-none
              after:absolute after:top-1 after:left-1 after:right-1 after:h-4 sm:after:h-5 after:rounded-t-[18px] after:bg-gradient-to-r after:from-white/70 after:to-white/20 after:pointer-events-none
              focus:outline-none focus:ring-2 focus:ring-blue-400/60
              overflow-hidden
              group
              min-h-[10px]
            "
          >
            <span className="relative z-10 flex items-center gap-1.5 sm:gap-2">
              Add new site
              <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 group-hover:translate-x-1 transition-transform duration-200" />
            </span>
          </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Card 2: Security Status */}
        <motion.div 
          variants={itemVariants}
          whileHover={{ 
            scale: 1.02,
            boxShadow: "0 20px 40px rgba(0, 0, 0, 0.3)"
          }}
          className="md:col-span-1 lg:col-span-1"
        >
          <div className="relative p-6 rounded-[30px] h-[300px] w-full max-w-[420px] mx-auto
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
            
            <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 to-transparent pointer-events-none" />
            
            <div className="relative z-10 h-full flex flex-col">
              <div className="flex items-center gap-2 mb-4">
                <Shield className="w-5 h-5 text-red-400" />
                <h3 className="text-xl font-bold text-white">Security Status</h3>
              </div>

              <div className="space-y-4 flex-1">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-400">Active Threats</span>
                  <div className="flex items-center gap-1">
                    {dummyData.security.active_threats > 0 ? (
                      <AlertTriangle className="w-4 h-4 text-red-400" />
                    ) : (
                      <CheckCircle className="w-4 h-4 text-green-400" />
                    )}
                    <span className={`font-semibold ${
                      dummyData.security.active_threats > 0 
                        ? 'text-red-400' 
                        : 'text-green-400'
                    }`}>
                      {dummyData.security.active_threats}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-400">Last Scan</span>
                  <span className="text-xs font-medium text-white">
                    {formatDate(dummyData.security.last_scan_date)}
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-slate-700/40 border border-slate-600/30">
                  <p className="text-xs text-slate-300">
                    {dummyData.security.status_message}
                  </p>
                </div>

                <button className="w-full py-2.5 px-5 rounded-2xl font-semibold text-sm transition-all duration-300 relative overflow-hidden backdrop-blur-sm bg-gradient-to-br from-white-500 to-gray-600 text-gray-900 dark:text-white border dark:border-white/40 hover:bg-white/60 dark:hover:bg-gray-700/60">
                  View Details
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Card 3: Web Vitals - Extended */}
        <motion.div 
          variants={itemVariants}
          whileHover={{ 
            scale: 1.01,
            boxShadow: "0 20px 40px rgba(0, 0, 0, 0.3)"
          }}
          className="md:col-span-2 lg:col-span-3"
        >
          <div className="relative p-6 rounded-[30px] h-[300px] w-full max-w-[760px] mx-auto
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
                <h3 className="text-xl font-bold text-white">Web Vitals Scores</h3>
              </div>

              <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="space-y-4">
                  <select
                    value={selectedWebsite}
                    onChange={(e) => setSelectedWebsite(parseInt(e.target.value))}
                    className="w-full p-2 text-sm rounded-xl bg-slate-700/50 border border-slate-600/30 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {Object.entries(dummyData.performance.websites).map(([id, data]) => (
                      <option key={id} value={id} className="bg-slate-800">
                        {data.name}
                      </option>
                    ))}
                  </select>

                  {selectedWebsiteData && (
                    <div className="text-center">
                      <div className={`inline-flex items-center gap-2 px-4 py-3 rounded-full ${getPerformanceScore(selectedWebsiteData.overall_score).bg} border border-slate-600/30`}>
                        <span className={`text-3xl font-bold ${getPerformanceScore(selectedWebsiteData.overall_score).color}`}>
                          {selectedWebsiteData.overall_score}
                        </span>
                        {getTrendIcon(selectedWebsiteData.trend)}
                      </div>
                      <p className="text-sm text-slate-400 mt-2">Overall Score</p>
                    </div>
                  )}
                </div>

                <div className="space-y-3">
                  {selectedWebsiteData && (
                    <>
                      <div className="p-3 rounded-xl bg-slate-700/40 border border-slate-600/30">
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-slate-400">LCP</span>
                          <span className="text-sm font-medium text-white">
                            {(selectedWebsiteData.lcp_ms / 1000).toFixed(1)}s
                          </span>
                        </div>
                      </div>
                      <div className="p-3 rounded-xl bg-slate-700/40 border border-slate-600/30">
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-slate-400">INP</span>
                          <span className="text-sm font-medium text-white">
                            {selectedWebsiteData.inp_ms}ms
                          </span>
                        </div>
                      </div>
                      <div className="p-3 rounded-xl bg-slate-700/40 border border-slate-600/30">
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-slate-400">CLS</span>
                          <span className="text-sm font-medium text-white">
                            {selectedWebsiteData.cls.toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </>
                  )}
                </div>

                <div className="bg-slate-700/20 border border-slate-600/30 rounded-xl p-4 flex items-center justify-center">
                  <div className="text-center">
                    <Activity className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                    <p className="text-sm text-slate-400">Performance Graph</p>
                    <p className="text-xs text-slate-500 mt-1">Coming Soon</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Card 4: Guardian Log */}
        <motion.div 
          variants={itemVariants}
          whileHover={{ 
            scale: 1.005,
            boxShadow: "0 20px 40px rgba(0, 0, 0, 0.3)"
          }}
          className="md:col-span-2 lg:col-span-4"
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
            
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent pointer-events-none" />
            
            <div className="relative z-10 h-full flex flex-col">
              <div className="flex items-center gap-2 mb-4">
                <Clock className="w-5 h-5 text-purple-400" />
                <h3 className="text-xl font-bold text-white">Guardian Log</h3>
              </div>

              <div className="flex-1 overflow-y-auto scrollbar-hide">
                <div className="space-y-3">
                  {dummyData.activities.map((activity) => (
                    <motion.div
                      key={activity.id}
                      whileHover={{ scale: 1.01 }}
                      className="flex items-start gap-3 p-3 rounded-xl bg-slate-700/40 border border-slate-600/30"
                    >
                      <div className="mt-0.5">
                        {getActivityIcon(activity.log_type)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-white">
                          {activity.message}
                        </p>
                        <p className="text-xs text-slate-400">
                          {formatDate(activity.timestamp)}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}
