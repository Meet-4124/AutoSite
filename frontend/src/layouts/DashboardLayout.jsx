// layouts/DashboardLayout.jsx - PRODUCTION VERSION
import React, { useState, useEffect } from "react"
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
    }
  ]

  const handleLogout = () => {
    localStorage.removeItem("access_token")
    localStorage.removeItem("refresh_token")
    localStorage.removeItem("user")
    navigate("/login")
  }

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
      <div className={`relative z-40 lg:flex lg:w-50 lg:flex-col lg:fixed lg:inset-y-0 ${sidebarOpen ? 'flex' : 'hidden'}`}>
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
                        ? "bg-gradient-to-br from-blue-500 to-white-600 text-white shadow-lg hover:shadow-xl border border-white/40"
                        : "backdrop-blur-sm bg-gradient-to-br from-white-500 to-gray-600 text-gray-900 dark:text-white border dark:border-white/40 hover:bg-white/60 dark:hover:bg-gray-700/60"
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
          {/* <div className="p-3 border-t border-white/20 dark:border-gray-700/30">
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
          </div> */}
          {/* Profile section - PRODUCTION (No Testing Indicator) */}
<div className="p-3 border-t border-white/20 dark:border-gray-700/30">

  {/* Profile Button */}
  <motion.button
    onClick={() => navigate("/dashboard/profile")}
    whileHover={{ scale: 1.02 }}
    whileTap={{ scale: 0.98 }}
    className="w-full flex items-center justify-start gap-3 mb-3 px-3 py-2.5 text-sm font-medium rounded-[18px] transition-all duration-300 
    backdrop-blur-sm bg-gradient-to-br from-white-500 to-gray-600 text-gray-900 dark:text-white border dark:border-white/40 hover:bg-white/60 dark:hover:bg-gray-700/60"
  >
    <User className="w-4 h-4 flex-shrink-0" />
    <span className="truncate">Profile</span>
  </motion.button>

  {/* User Info */}
  {/* <div className="flex items-center gap-2 my-3 p-2 rounded-lg 
    bg-white/30 dark:bg-gray-800/30 
    border border-white/20 dark:border-gray-700/20"
  >
    <div className="w-6 h-6 bg-gradient-to-br from-gray-400 to-gray-600 
      rounded-full flex items-center justify-center 
      text-white text-xs font-medium"
    >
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
  </div> */}

  {/* Sign Out Button */}
  <motion.button
    onClick={handleLogout}
    whileHover={{ scale: 1.02 }}
    whileTap={{ scale: 0.98 }}
    className="w-full flex items-center justify-start gap-3 px-3 py-2.5 text-sm font-medium rounded-[18px] transition-all duration-300 
    backdrop-blur-sm bg-gradient-to-br from-red-400 to-white-600 text-gray-900 dark:text-white border dark:border-white/40 hover:bg-white/60 dark:hover:bg-gray-700/60"
  >
    <LogOut className="w-4 h-4 flex-shrink-0" />
    <span className="truncate">Sign Out</span>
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
        <main className="p-3 lg:p-6 relative z-10 h-[calc(100vh-4rem)] overflow-hidden">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
