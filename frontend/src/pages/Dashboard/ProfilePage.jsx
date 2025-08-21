// pages/Dashboard/ProfilePage.jsx - MATCHING DASHBOARD THEME
import React, { useState } from "react"
import { motion } from "framer-motion"
import { useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import {
  User,
  Settings,
  LogOut,
  Edit3,
  Mail,
  Building,
  Calendar,
  Clock,
  Shield,
  Camera,
  Save,
  X,
  Check,
  Bell,
  Smartphone,
  Globe
} from "lucide-react"

export default function ProfilePage() {
  const navigate = useNavigate()
  const [isEditing, setIsEditing] = useState(false)
  const [loading, setLoading] = useState(false)
  
  // User data - replace with real API call
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem('user')
    return storedUser ? JSON.parse(storedUser) : {
      id: 1,
      email: "developer@autosite.com",
      full_name: "Frontend Developer",
      organization_role: "admin",
      organization_name: "AutoSite Development",
      avatar_url: null,
      created_at: "2023-01-15T10:30:00Z",
      last_login: "2025-08-21T01:00:00Z",
      phone: "+1 (555) 123-4567",
      timezone: "Asia/Kolkata",
      two_factor_enabled: true
    }
  })

  const [editForm, setEditForm] = useState({
    full_name: user.full_name,
    phone: user.phone,
    timezone: user.timezone
  })

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setEditForm(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const updateProfile = async () => {
    try {
      setLoading(true)
      // TODO: Replace with real API call
      const updatedUser = { ...user, ...editForm }
      setUser(updatedUser)
      localStorage.setItem('user', JSON.stringify(updatedUser))
      setIsEditing(false)
    } catch (error) {
      console.error('Failed to update profile:', error)
    } finally {
      setLoading(false)
    }
  }

  const cancelEdit = () => {
    setEditForm({
      full_name: user.full_name,
      phone: user.phone,
      timezone: user.timezone
    })
    setIsEditing(false)
  }

  const handleLogout = () => {
    localStorage.removeItem("access_token")
    localStorage.removeItem("refresh_token")
    localStorage.removeItem("user")
    navigate("/login")
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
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
      className="space-y-6 w-full"
    >
      {/* Header */}
      <motion.div 
        variants={itemVariants}
        className="text-center mb-8"
      >
        <h1 className="text-4xl lg:text-2xl font-bold text-white mb-4">
          Profile Settings
        </h1>
        {/* <p className="text-slate-300 text-lg">
          Manage your account settings and preferences
        </p> */}
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Main Profile Card - Left Side */}
        <motion.div 
          variants={itemVariants}
          className="lg:col-span-8"
        >
          <div className="relative p-6 rounded-[30px] w-full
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
            
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent pointer-events-none" />
            
            <div className="relative z-10">
              {/* Profile Header */}
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                      {user.avatar_url ? (
                        <img src={user.avatar_url} alt="Profile" className="w-full h-full rounded-full object-cover" />
                      ) : (
                        user.full_name?.charAt(0) || 'U'
                      )}
                    </div>
                    <button className="absolute -bottom-1 -right-1 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white hover:bg-blue-600 transition-colors shadow-lg">
                      <Camera className="w-3 h-3" />
                    </button>
                  </div>
                  
                  <div>
                    {isEditing ? (
                      <input
                        type="text"
                        name="full_name"
                        value={editForm.full_name}
                        onChange={handleInputChange}
                        className="text-2xl font-semibold bg-slate-700/50 border border-slate-600/30 rounded-xl px-3 py-2 text-white placeholder-slate-300 focus:outline-none focus:border-blue-500 focus:bg-slate-700/70 backdrop-blur-sm"
                        placeholder="Full Name"
                      />
                    ) : (
                      <h2 className="text-2xl font-semibold text-white">{user.full_name}</h2>
                    )}
                    <p className="text-blue-300 flex items-center gap-2 mt-2 opacity-90">
                      <Mail className="w-4 h-4" />
                      {user.email}
                    </p>
                  </div>
                </div>
                
                <div className="flex gap-2">
                  {isEditing ? (
                    <>
                      <button
                        onClick={updateProfile}
                        disabled={loading}
                        className="px-4 py-2 bg-green-500/20 backdrop-blur-sm border border-green-400/30 rounded-xl text-green-300 hover:bg-green-500/30 transition-all duration-300 flex items-center gap-2"
                      >
                        <Save className="w-4 h-4" />
                        {loading ? 'Saving...' : 'Save'}
                      </button>
                      <button
                        onClick={cancelEdit}
                        className="p-2 text-slate-300 hover:text-white hover:bg-white/10 rounded-xl transition-all duration-300"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </>
                  ) : (
                    <button
                      onClick={() => setIsEditing(true)}
                      className="px-4 py-2 bg-blue-500/20 backdrop-blur-sm border border-blue-400/30 rounded-xl text-blue-300 hover:bg-blue-500/30 transition-all duration-300 flex items-center gap-2"
                    >
                      <Edit3 className="w-4 h-4" />
                      Edit
                    </button>
                  )}
                </div>
              </div>

              {/* Profile Information Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="space-y-4">
                  <div>
                    <label className="text-sm text-slate-400 mb-2 block font-medium opacity-80">Organization</label>
                    <div className="flex items-center gap-3 text-white p-3 rounded-xl bg-slate-700/40 border border-slate-600/30">
                      <div className="p-2 bg-blue-500/20 rounded-lg backdrop-blur-sm">
                        <Building className="w-4 h-4 text-blue-400" />
                      </div>
                      <span className="text-sm">{user.organization_name}</span>
                    </div>
                  </div>
                  
                  <div>
                    <label className="text-sm text-slate-400 mb-2 block font-medium opacity-80">Role</label>
                    <div className="flex items-center gap-3 text-white p-3 rounded-xl bg-slate-700/40 border border-slate-600/30">
                      <div className="p-2 bg-purple-500/20 rounded-lg backdrop-blur-sm">
                        <Shield className="w-4 h-4 text-purple-400" />
                      </div>
                      <span className="text-sm capitalize">{user.organization_role}</span>
                    </div>
                  </div>

                  <div>
                    <label className="text-sm text-slate-400 mb-2 block font-medium opacity-80">Phone</label>
                    {isEditing ? (
                      <input
                        type="tel"
                        name="phone"
                        value={editForm.phone}
                        onChange={handleInputChange}
                        className="w-full bg-slate-700/50 border border-slate-600/30 rounded-xl px-3 py-2 text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:bg-slate-700/70 backdrop-blur-sm"
                        placeholder="Phone number"
                      />
                    ) : (
                      <div className="flex items-center gap-3 text-white p-3 rounded-xl bg-slate-700/40 border border-slate-600/30">
                        <div className="p-2 bg-green-500/20 rounded-lg backdrop-blur-sm">
                          <Smartphone className="w-4 h-4 text-green-400" />
                        </div>
                        <span className="text-sm">{user.phone || 'Not provided'}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="text-sm text-slate-400 mb-2 block font-medium opacity-80">Member Since</label>
                    <div className="flex items-center gap-3 text-white p-3 rounded-xl bg-slate-700/40 border border-slate-600/30">
                      <div className="p-2 bg-orange-500/20 rounded-lg backdrop-blur-sm">
                        <Calendar className="w-4 h-4 text-orange-400" />
                      </div>
                      <span className="text-sm">{formatDate(user.created_at)}</span>
                    </div>
                  </div>
                  
                  <div>
                    <label className="text-sm text-slate-400 mb-2 block font-medium opacity-80">Last Login</label>
                    <div className="flex items-center gap-3 text-white p-3 rounded-xl bg-slate-700/40 border border-slate-600/30">
                      <div className="p-2 bg-blue-500/20 rounded-lg backdrop-blur-sm">
                        <Clock className="w-4 h-4 text-blue-400" />
                      </div>
                      <span className="text-sm">{formatDate(user.last_login)}</span>
                    </div>
                  </div>

                  <div>
                    <label className="text-sm text-slate-400 mb-2 block font-medium opacity-80">Timezone</label>
                    {isEditing ? (
                      <select
                        name="timezone"
                        value={editForm.timezone}
                        onChange={handleInputChange}
                        className="w-full bg-slate-700/50 border border-slate-600/30 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-blue-500 focus:bg-slate-700/70 backdrop-blur-sm"
                      >
                        <option value="Asia/Kolkata" className="bg-slate-800">Asia/Kolkata (IST)</option>
                        <option value="America/New_York" className="bg-slate-800">America/New_York (EST)</option>
                        <option value="Europe/London" className="bg-slate-800">Europe/London (GMT)</option>
                        <option value="Asia/Tokyo" className="bg-slate-800">Asia/Tokyo (JST)</option>
                      </select>
                    ) : (
                      <div className="flex items-center gap-3 text-white p-3 rounded-xl bg-slate-700/40 border border-slate-600/30">
                        <div className="p-2 bg-purple-500/20 rounded-lg backdrop-blur-sm">
                          <Globe className="w-4 h-4 text-purple-400" />
                        </div>
                        <span className="text-sm">{user.timezone}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Account Actions */}
              <div className="border-t border-slate-600/30 pt-4">
                <div className="flex flex-wrap gap-3">
                  <button className="px-4 py-2 bg-yellow-500/20 backdrop-blur-sm border border-yellow-400/30 rounded-xl text-yellow-300 hover:bg-yellow-500/30 transition-all duration-300 flex items-center gap-2">
                    <Settings className="w-4 h-4" />
                    Settings
                  </button>
                  
                  <button
                    onClick={handleLogout}
                    className="px-4 py-2 bg-red-500/20 backdrop-blur-sm border border-red-400/30 rounded-xl text-red-300 hover:bg-red-500/30 transition-all duration-300 flex items-center gap-2"
                  >
                    <LogOut className="w-4 h-4" />
                    Sign Out
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Side Cards */}
        <motion.div 
          variants={itemVariants}
          className="lg:col-span-4 space-y-6"
        >
          
          {/* Security Settings Card */}
          <div className="relative p-6 rounded-[30px] w-full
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
            
            <div className="relative z-10">
              <h3 className="text-xl font-semibold mb-6 flex items-center gap-3 text-white">
                <div className="p-2 bg-orange-500/20 rounded-lg backdrop-blur-sm">
                  <Shield className="w-6 h-6 text-orange-400" />
                </div>
                Security
              </h3>
              
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-300 font-medium opacity-90">Two-Factor Authentication</span>
                  <div className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium backdrop-blur-sm ${
                    user.two_factor_enabled 
                      ? 'bg-green-500/20 text-green-300 border border-green-400/30' 
                      : 'bg-slate-500/20 text-slate-300 border border-slate-400/30'
                  }`}>
                    {user.two_factor_enabled ? (
                      <>
                        <Check className="w-3 h-3" />
                        Enabled
                      </>
                    ) : (
                      'Disabled'
                    )}
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-300 font-medium opacity-90">Login Notifications</span>
                  <div className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium bg-blue-500/20 text-blue-300 border border-blue-400/30 backdrop-blur-sm">
                    <Check className="w-3 h-3" />
                    Enabled
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Activity Card */}
          <div className="relative p-6 rounded-[30px] w-full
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
            
            <div className="relative z-10">
              <h3 className="text-xl font-semibold mb-6 text-white">Recent Activity</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-700/40 border border-slate-600/30">
                  <div className="w-3 h-3 bg-green-400 rounded-full shadow-lg"></div>
                  <span className="text-sm text-slate-300 font-medium opacity-90">Profile updated</span>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-700/40 border border-slate-600/30">
                  <div className="w-3 h-3 bg-blue-400 rounded-full shadow-lg"></div>
                  <span className="text-sm text-slate-300 font-medium opacity-90">Password changed</span>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-700/40 border border-slate-600/30">
                  <div className="w-3 h-3 bg-purple-400 rounded-full shadow-lg"></div>
                  <span className="text-sm text-slate-300 font-medium opacity-90">Login from new device</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}
