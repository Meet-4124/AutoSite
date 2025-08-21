// // layouts/DashboardLayout.jsx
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

//   // Load user data on mount
//   useEffect(() => {
//     const userData = localStorage.getItem("user")
//     if (userData) {
//       setUser(JSON.parse(userData))
//     } else {
//       navigate("/login")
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
//   }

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
//                 {user.full_name?.charAt(0) || user.email.charAt(0)}
//               </div>
//               <div className="flex-1 min-w-0">
//                 <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
//                   {user.full_name || user.email}
//                 </p>
//                 <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
//                   {user.organization_role}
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
//                 {user.organization_name || "AutoSite Dashboard"}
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


// 2nd with Duplicate sidebars
// // layouts/DashboardLayout.jsx - TESTING MODE FIX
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
  
//   // 🧪 TESTING MODE: Initialize with dummy data directly
//   const [user, setUser] = useState({
//     id: 1,
//     email: "test@example.com",
//     full_name: "Test User",
//     organization_role: "admin",
//     organization_name: "Test Organization"
//   })

//   // 🧪 TESTING MODE: Load user data or keep dummy data
//   useEffect(() => {
//     const userData = localStorage.getItem("user")
//     if (userData) {
//       setUser(JSON.parse(userData))
//     }
//     // If no userData, we already have dummy data from useState above
    
//     // PRODUCTION: Uncomment this for real authentication
//     // if (userData) {
//     //   setUser(JSON.parse(userData))
//     // } else {
//     //   navigate("/login")
//     // }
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

//   // 🧪 TESTING MODE: Always show content (no loading state needed)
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



// Before connection
// layouts/DashboardLayout.jsx - STEP 2: NARROWER SIDEBAR FOR MORE CONTENT SPACE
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
//   User
// } from "lucide-react"
// import { useTheme } from "@/pages/Landing/theme-provider"

// export default function DashboardLayout() {
//   const { theme, setTheme } = useTheme()
//   const navigate = useNavigate()
//   const location = useLocation()
//   const [sidebarOpen, setSidebarOpen] = useState(false)
  
//   // 🧪 TESTING MODE: Initialize with dummy data directly
//   const [user, setUser] = useState({
//     id: 1,
//     email: "test@example.com",
//     full_name: "Test User",
//     organization_role: "admin",
//     organization_name: "Test Organization"
//   })

//   // Navigation items - centered in sidebar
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

//   const handleLogout = () => {
//     localStorage.removeItem("access_token")
//     localStorage.removeItem("refresh_token")
//     localStorage.removeItem("user")
//     navigate("/login")
//   }

//   return (
//     <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 relative overflow-hidden flex">
//       {/* EXACT Landing Page Background Elements */}
//       <div className="absolute inset-0">
//         <motion.div
//           animate={{ 
//             rotate: [0, 360],
//             scale: [1, 1.1, 1],
//           }}
//           transition={{ 
//             duration: 20,
//             repeat: Infinity,
//             ease: "linear"
//           }}
//           className="absolute top-1/4 right-1/4 w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 bg-gradient-to-br from-blue-100/30 to-purple-100/30 dark:from-blue-900/20 dark:to-purple-900/20 rounded-full blur-3xl"
//         />
//         <motion.div
//           animate={{ 
//             rotate: [360, 0],
//             scale: [1, 1.2, 1],
//           }}
//           transition={{ 
//             duration: 25,
//             repeat: Infinity,
//             ease: "linear"
//           }}
//           className="absolute bottom-1/4 left-1/4 w-40 h-40 sm:w-52 sm:h-52 md:w-64 md:h-64 lg:w-80 lg:h-80 bg-gradient-to-br from-gray-100/40 to-blue-100/40 dark:from-gray-800/30 dark:to-blue-800/30 rounded-full blur-3xl"
//         />
//       </div>

//       {/* Narrower Sidebar - Fixed width 220px (was 240px) */}
//       <div className={`relative z-40 lg:flex lg:w-56 lg:flex-col lg:fixed lg:inset-y-0 ${sidebarOpen ? 'flex' : 'hidden'}`}>
//         {/* Mobile backdrop */}
//         {sidebarOpen && (
//           <div
//             className="fixed inset-0 bg-black/50 backdrop-blur-sm lg:hidden"
//             onClick={() => setSidebarOpen(false)}
//           />
//         )}

//         {/* Sidebar content - EXACT Landing Page Glass */}
//         <div className="relative flex flex-col h-full w-56 bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border-r border-white/20 dark:border-gray-700/30 shadow-2xl">
          
//           {/* Logo - Same as Landing Header */}
//           <div className="flex items-center gap-3 px-4 py-4 border-b border-white/20 dark:border-gray-700/30">
//             <div className="w-7 h-7 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">
//               A
//             </div>
//             <span className="text-lg font-bold text-gray-900 dark:text-white">AutoSite</span>
            
//             <Button
//               onClick={() => setSidebarOpen(false)}
//               variant="ghost"
//               size="sm"
//               className="ml-auto lg:hidden"
//             >
//               <X className="w-4 h-4" />
//             </Button>
//           </div>

//           {/* Centered Navigation - Landing Page Button Style */}
//           <div className="flex-1 flex flex-col justify-center px-3">
//             <nav className="space-y-1.5">
//               {navigationItems.map((item) => {
//                 const Icon = item.icon
//                 return (
//                   <motion.button
//                     key={item.name}
//                     onClick={() => {
//                       navigate(item.href)
//                       setSidebarOpen(false)
//                     }}
//                     whileHover={{ 
//                       scale: 1.02, 
//                       boxShadow: "0 0 15px rgba(0, 0, 0, 0.2)" 
//                     }}
//                     whileTap={{ scale: 0.98 }}
//                     className={`w-full flex items-center justify-start gap-3 px-3 py-2.5 text-sm font-medium rounded-[18px] transition-all duration-300 ${
//                       item.current
//                         ? "bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-[0_2px_16px_0_rgba(96,165,250,0.3)]"
//                         : "bg-white/50 dark:bg-gray-800/50 text-gray-700 dark:text-gray-300 border border-white/40 dark:border-gray-600/40 shadow-[0_2px_16px_0_rgba(96,165,250,0.08)] hover:bg-white/70 dark:hover:bg-gray-700/70"
//                     } before:absolute before:inset-0 before:rounded-[18px] before:bg-gradient-to-br before:from-blue-400/10 before:to-blue-600/5 before:pointer-events-none overflow-hidden relative`}
//                     style={!item.current ? {
//                       boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.1), 0 1px 3px rgba(0, 0, 0, 0.1)"
//                     } : {}}
//                   >
//                     <Icon className="w-4 h-4" />
//                     {item.name}
//                   </motion.button>
//                 )
//               })}
//             </nav>
//           </div>

//           {/* Profile section - Landing Page Style - Compact */}
//           <div className="p-3 border-t border-white/20 dark:border-gray-700/30">
//             {/* 🧪 TESTING MODE indicator */}
//             <div className="mb-2 p-1.5 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
//               <p className="text-xs text-yellow-700 dark:text-yellow-300 text-center">
//                 🧪 Testing Mode
//               </p>
//             </div>

//             <motion.button
//               onClick={() => navigate("/dashboard/profile")}
//               whileHover={{ scale: 1.02 }}
//               whileTap={{ scale: 0.98 }}
//               className="w-full flex items-center justify-start gap-2 mb-2 px-2 py-1.5 text-sm font-medium rounded-[14px] bg-white/50 dark:bg-gray-800/50 text-gray-700 dark:text-gray-300 border border-white/40 dark:border-gray-600/40 hover:bg-white/70 dark:hover:bg-gray-700/70 transition-all duration-300"
//             >
//               <User className="w-4 h-4" />
//               Profile
//             </motion.button>
            
//             <div className="flex items-center gap-2 mb-2 p-2 rounded-lg bg-white/30 dark:bg-gray-800/30 border border-white/20 dark:border-gray-700/20">
//               <div className="w-6 h-6 bg-gradient-to-br from-gray-400 to-gray-600 rounded-full flex items-center justify-center text-white text-xs font-medium">
//                 {user?.full_name?.charAt(0) || 'T'}
//               </div>
//               <div className="flex-1 min-w-0">
//                 <p className="text-xs font-medium text-gray-900 dark:text-white truncate">
//                   {user?.full_name || 'Test User'}
//                 </p>
//                 <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
//                   {user?.organization_role || 'admin'}
//                 </p>
//               </div>
//             </div>
            
//             <motion.button
//               onClick={handleLogout}
//               whileHover={{ scale: 1.02 }}
//               whileTap={{ scale: 0.98 }}
//               className="w-full flex items-center justify-start gap-2 px-2 py-1.5 text-sm font-medium rounded-[14px] bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-800 hover:bg-red-100 dark:hover:bg-red-900/30 transition-all duration-300"
//             >
//               <LogOut className="w-4 h-4" />
//               Sign Out
//             </motion.button>
//           </div>
//         </div>
//       </div>

//       {/* Main content - More space (adjusted for narrower sidebar) */}
//       <div className="flex-1 lg:pl-56">
//         {/* Top header - Landing Page Glass */}
//         <header className="sticky top-0 z-30 bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border-b border-white/20 dark:border-gray-700/30 shadow-sm">
//           <div className="flex items-center justify-between px-4 lg:px-6 py-3">
//             <Button
//               onClick={() => setSidebarOpen(true)}
//               variant="ghost"
//               size="sm"
//               className="lg:hidden"
//             >
//               <Menu className="w-5 h-5" />
//             </Button>

//             <div className="flex-1 lg:flex-initial">
//               <h1 className="text-base font-semibold text-gray-900 dark:text-white">
//                 {user?.organization_name || "Test Organization"}
//               </h1>
//             </div>

//             <div className="flex items-center gap-2">
//               <Button variant="ghost" size="sm" className="relative">
//                 <Bell className="w-4 h-4" />
//                 <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
//               </Button>

//               <Button
//                 onClick={() => setTheme(theme === "light" ? "dark" : "light")}
//                 variant="ghost"
//                 size="sm"
//                 className="text-gray-700 dark:text-gray-300"
//               >
//                 {theme === "light" ? (
//                   <Moon className="w-4 h-4" />
//                 ) : (
//                   <Sun className="w-4 h-4" />
//                 )}
//               </Button>
//             </div>
//           </div>
//         </header>

//         {/* Page content - Optimized spacing */}
//         <main className="p-3 lg:p-6 relative z-10 h-[calc(100vh-4rem)] overflow-hidden">
//           <Outlet />
//         </main>
//       </div>
//     </div>
//   )
// }

// layouts/DashboardLayout.jsx - PRODUCTION VERSION
import React, { useState, useEffect } from "react"
import apiService from "@/services/api";
import { Outlet, useNavigate, useLocation } from "react-router-dom"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import {
  LayoutDashboard,
  Shield,
  Eye,
  Settings,
  LogOut,
  Menu,
  X,
  Sun,
  Moon,
  Bell,
  User
} from "lucide-react"
import { useTheme } from "@/pages/Landing/theme-provider"

export default function DashboardLayout() {
  const { theme, setTheme } = useTheme()
  const navigate = useNavigate()
  const location = useLocation()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  
  // Production: Get user data from localStorage/context
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem('user')
    return storedUser ? JSON.parse(storedUser) : {
      id: null,
      email: "",
      full_name: "User",
      organization_role: "member",
      organization_name: "Organization"
    }
  })

  // Navigation items
  const navigationItems = [
    {
      name: "Dashboard",
      href: "/dashboard",
      icon: LayoutDashboard,
      current: location.pathname === "/dashboard"
    },
    {
      name: "Integrity",
      href: "/dashboard/integrity",
      icon: Shield,
      current: location.pathname.startsWith("/dashboard/integrity")
    },
    {
      name: "Sentinel",
      href: "/dashboard/sentinel",
      icon: Eye,
      current: location.pathname.startsWith("/dashboard/sentinel")
    },
    {
      name: "CMS",
      href: "/dashboard/cms",
      icon: Settings,
      current: location.pathname.startsWith("/dashboard/cms")
    },
    {
      name: "Settings",
      href: "/dashboard/settings",
      icon: Settings,
      current: location.pathname.startsWith("/dashboard/settings")
    }
  ]


// ... (keep the rest of the importsi do not remove this)


  const handleLogout = async () => {
    try {
      await apiService.logout();
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      localStorage.removeItem("access_token");
      localStorage.removeItem("refresh_token");
      localStorage.removeItem("user");
      navigate("/login");
    }
  };




  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 relative overflow-hidden flex">
      {/* Landing Page Background Elements */}
      <div className="absolute inset-0">
        <motion.div
          animate={{ 
            rotate: [0, 360],
            scale: [1, 1.1, 1],
          }}
          transition={{ 
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute top-1/4 right-1/4 w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 bg-gradient-to-br from-blue-100/30 to-purple-100/30 dark:from-blue-900/20 dark:to-purple-900/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ 
            rotate: [360, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{ 
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute bottom-1/4 left-1/4 w-40 h-40 sm:w-52 sm:h-52 md:w-64 md:h-64 lg:w-80 lg:h-80 bg-gradient-to-br from-gray-100/40 to-blue-100/40 dark:from-gray-800/30 dark:to-blue-800/30 rounded-full blur-3xl"
        />
      </div>

      {/* Sidebar */}
      <div className={`relative z-40 lg:flex lg:w-56 lg:flex-col lg:fixed lg:inset-y-0 ${sidebarOpen ? 'flex' : 'hidden'}`}>
        {/* Mobile backdrop */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar content */}
        <div className="relative flex flex-col h-full w-56 bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border-r border-white/20 dark:border-gray-700/30 shadow-2xl">
          
          {/* Logo */}
          <div className="flex items-center gap-3 px-4 py-4 border-b border-white/20 dark:border-gray-700/30">
            <div className="w-7 h-7 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">
              A
            </div>
            <span className="text-lg font-bold text-gray-900 dark:text-white">AutoSite</span>
            
            <Button
              onClick={() => setSidebarOpen(false)}
              variant="ghost"
              size="sm"
              className="ml-auto lg:hidden"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>

          {/* Navigation */}
          <div className="flex-1 flex flex-col justify-center px-3">
            <nav className="space-y-1.5">
              {navigationItems.map((item) => {
                const Icon = item.icon
                return (
                  <motion.button
                    key={item.name}
                    onClick={() => {
                      navigate(item.href)
                      setSidebarOpen(false)
                    }}
                    whileHover={{ 
                      scale: 1.02, 
                      boxShadow: "0 0 15px rgba(0, 0, 0, 0.2)" 
                    }}
                    whileTap={{ scale: 0.98 }}
                    className={`w-full flex items-center justify-start gap-3 px-3 py-2.5 text-sm font-medium rounded-[18px] transition-all duration-300 ${
                      item.current
                        ? "bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-[0_2px_16px_0_rgba(96,165,250,0.3)]"
                        : "bg-white/50 dark:bg-gray-800/50 text-gray-700 dark:text-gray-300 border border-white/40 dark:border-gray-600/40 shadow-[0_2px_16px_0_rgba(96,165,250,0.08)] hover:bg-white/70 dark:hover:bg-gray-700/70"
                    } before:absolute before:inset-0 before:rounded-[18px] before:bg-gradient-to-br before:from-blue-400/10 before:to-blue-600/5 before:pointer-events-none overflow-hidden relative`}
                    style={!item.current ? {
                      boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.1), 0 1px 3px rgba(0, 0, 0, 0.1)"
                    } : {}}
                  >
                    <Icon className="w-4 h-4" />
                    {item.name}
                  </motion.button>
                )
              })}
            </nav>
          </div>

          {/* Profile section - PRODUCTION (No Testing Indicator) */}
          <div className="p-3 border-t border-white/20 dark:border-gray-700/30">
            <motion.button
              onClick={() => navigate("/dashboard/profile")}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full flex items-center justify-start gap-2 mb-3 px-2 py-1.5 text-sm font-medium rounded-[14px] bg-white/50 dark:bg-gray-800/50 text-gray-700 dark:text-gray-300 border border-white/40 dark:border-gray-600/40 hover:bg-white/70 dark:hover:bg-gray-700/70 transition-all duration-300"
            >
              <User className="w-4 h-4" />
              Profile
            </motion.button>
            
            <div className="flex items-center gap-2 mb-3 p-2 rounded-lg bg-white/30 dark:bg-gray-800/30 border border-white/20 dark:border-gray-700/20">
              <div className="w-6 h-6 bg-gradient-to-br from-gray-400 to-gray-600 rounded-full flex items-center justify-center text-white text-xs font-medium">
                {user?.full_name?.charAt(0) || 'U'}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-gray-900 dark:text-white truncate">
                  {user?.full_name || 'User'}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                  {user?.organization_role || 'member'}
                </p>
              </div>
            </div>
            
            <motion.button
              onClick={handleLogout}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full flex items-center justify-start gap-2 px-2 py-1.5 text-sm font-medium rounded-[14px] bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-800 hover:bg-red-100 dark:hover:bg-red-900/30 transition-all duration-300"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </motion.button>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 lg:pl-56">
        {/* Header */}
        <header className="sticky top-0 z-30 bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border-b border-white/20 dark:border-gray-700/30 shadow-sm">
          <div className="flex items-center justify-between px-4 lg:px-6 py-3">
            <Button
              onClick={() => setSidebarOpen(true)}
              variant="ghost"
              size="sm"
              className="lg:hidden"
            >
              <Menu className="w-5 h-5" />
            </Button>

            <div className="flex-1 lg:flex-initial">
              <h1 className="text-base font-semibold text-gray-900 dark:text-white">
                {user?.organization_name || "AutoSite Dashboard"}
              </h1>
            </div>

            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" className="relative">
                <Bell className="w-4 h-4" />
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </Button>

              <Button
                onClick={() => setTheme(theme === "light" ? "dark" : "light")}
                variant="ghost"
                size="sm"
                className="text-gray-700 dark:text-gray-300"
              >
                {theme === "light" ? (
                  <Moon className="w-4 h-4" />
                ) : (
                  <Sun className="w-4 h-4" />
                )}
              </Button>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="p-3 lg:p-6 relative z-10">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
