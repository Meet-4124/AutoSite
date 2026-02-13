// pages/Dashboard/ProfilePage.jsx - FIXED EDGE ISSUES
import React, { useState, useEffect } from "react"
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
  Check
} from "lucide-react"
import organizationService from "@/services/organizationService"

export default function ProfilePage() {
  const navigate = useNavigate()
  const [isEditing, setIsEditing] = useState(false)
  const [loading, setLoading] = useState(false)
  const [orgLoading, setOrgLoading] = useState(false)
  const [orgError, setOrgError] = useState("")
  const [organization, setOrganization] = useState(null)

  // User data - replace with real API call
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem('user')
    return storedUser ? JSON.parse(storedUser) : {
      id: 1,
      email: "user@example.com",
      full_name: "John Doe",
      is_verified: true,
      organization_role: "admin",
      two_factor_enabled: false,
      login_notifications: true,
      last_login: new Date().toISOString()
    }
  })

  // Load organization data
  useEffect(() => {
    const loadOrganization = async () => {
      try {
        const orgData = await organizationService.getOrganization()
        if (orgData) {
          setOrganization(orgData)
          setOrgError("")
        } else {
          setOrganization({ name: "Demo Organization", slug: "demo-org" })
          setOrgError("")
        }
      } catch (err) {
        setOrganization({ name: "Demo Organization", slug: "demo-org" })
        setOrgError("")
      }
    }
    loadOrganization()
  }, [])

  const handleOrganizationNameChange = (e) => {
    setOrganization(prev => ({
      ...prev,
      name: e.target.value
    }))
  }

  const updateOrganizationName = async () => {
    if (!organization?.name?.trim()) return
    try {
      const updated = await organizationService.updateOrganization({ name: organization.name.trim() })
      setOrganization(updated)
      setOrgError("")
    } catch (err) {
      setOrgError("Failed to update organization name. This feature may not be available yet.")
    }
  }

  const [editForm, setEditForm] = useState({
    full_name: user.full_name,
    phone: user.phone,
    timezone: user.timezone,
    organization_name: user.organization_name,
  })

  // Fetch organization details on mount
  useEffect(() => {
    const fetchOrg = async () => {
      try {
        setOrgLoading(true)
        setOrgError("")
        const data = await organizationService.getOrganization()
        setOrganization(data)
        // Sync organization name into editForm if available
        if (data?.name) {
          setEditForm(prev => ({ ...prev, organization_name: data.name }))
        }
      } catch (err) {
        setOrgError(err.message || "Failed to load organization")
      } finally {
        setOrgLoading(false)
      }
    }
    fetchOrg()
  }, [])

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
      // TODO: Replace with real API call for user profile
      const updatedUser = { ...user, full_name: editForm.full_name, phone: editForm.phone, timezone: editForm.timezone }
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
      timezone: user.timezone,
      organization_name: organization?.name || user.organization_name,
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-indigo-900 relative">
      {/* Fixed Background Pattern - Removed overflow-hidden */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-blue-900/40 to-indigo-900/60"></div>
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
          className="absolute top-1/4 right-1/4 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl"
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
          className="absolute bottom-1/4 left-1/4 w-52 h-52 bg-purple-500/20 rounded-full blur-3xl"
        />
      </div>

      <div className="relative z-10 w-full max-w-6xl mx-auto p-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 text-center"
        >
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Profile Settings
          </h1>
          <p className="text-gray-300 text-lg">
            Manage your account settings and preferences
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Main Profile Card - TRUE APPLE LIQUID GLASS */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-2"
          >
            <div className="relative group h-fit w-full">
              {/* True Apple Liquid Glass Card - Fixed dimensions */}
              <div className="relative p-8 rounded-[30px] w-full
                backdrop-blur-[25px] saturate-[180%]
                bg-gradient-to-br from-white/15 via-white/10 to-white/5
                border border-white/20
                shadow-[inset_0_1px_0_rgba(255,255,255,0.4),inset_0_-1px_0_rgba(255,255,255,0.2),0_8px_32px_rgba(31,38,135,0.2)]
                transition-all duration-500 ease-out
                hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.5),inset_0_-1px_0_rgba(255,255,255,0.3),0_16px_48px_rgba(31,38,135,0.4)]
                hover:bg-gradient-to-br hover:from-white/20 hover:via-white/15 hover:to-white/10
                before:absolute before:inset-0 before:rounded-[30px] before:pointer-events-none
                before:bg-gradient-to-b before:from-white/10 before:via-transparent before:to-transparent
                before:opacity-30"
              >
                <div className="relative z-10">
                  {/* Profile Header */}
                  <div className="flex items-start justify-between mb-8">
                    <div className="flex items-center gap-6">
                      <div className="relative">
                        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                          {user.avatar_url ? (
                            <img src={user.avatar_url} alt="Profile" className="w-full h-full rounded-full object-cover" />
                          ) : (
                            user.full_name?.charAt(0) || 'U'
                          )}
                        </div>
                        {/* <button className="absolute -bottom-1 -right-1 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white hover:bg-blue-600 transition-colors shadow-lg">
                          <Camera className="w-3 h-3" />
                        </button> */}
                      </div>

                      <div>
                        {isEditing ? (
                          <input
                            type="text"
                            name="full_name"
                            value={editForm.full_name}
                            onChange={handleInputChange}
                            className="text-2xl font-semibold bg-white/10 border border-white/20 rounded-xl px-3 py-2 text-white placeholder-gray-300 focus:outline-none focus:border-blue-400 focus:bg-white/15 backdrop-blur-sm"
                            placeholder="Full Name"
                          />
                        ) : (
                          <h2 className="text-2xl font-semibold text-white">{user.full_name}</h2>
                        )}
                        <p className="text-blue-200 flex items-center gap-2 mt-2 opacity-90">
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
                            className="p-2 text-gray-300 hover:text-white hover:bg-white/10 rounded-xl transition-all duration-300"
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

                  {/* Profile Information */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    <div className="space-y-6">
                      <div>
                        <label className="text-sm text-gray-300 mb-2 block font-medium opacity-80">Organization</label>
                        <div className="flex items-center gap-3 text-white">
                          <div className="p-2 bg-white/10 rounded-lg backdrop-blur-sm">
                            <Building className="w-4 h-4" />
                          </div>
                          {orgLoading ? (
                            <span className="text-gray-300">Loading...</span>
                          ) : (
                            <span>{organization?.name || editForm.organization_name || user.organization_name}</span>
                          )}
                        </div>
                        {orgError && (
                          <p className="mt-2 text-sm text-red-300">{orgError}</p>
                        )}
                        {user.organization_role === 'admin' && (
                          <div className="mt-3 flex gap-2">
                            <input
                              type="text"
                              name="organization_name"
                              value={editForm.organization_name || ''}
                              onChange={handleInputChange}
                              placeholder="Organization name"
                              className="flex-1 bg-white/10 border border-white/20 rounded-xl px-3 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-blue-400 focus:bg-white/15 backdrop-blur-sm"
                            />
                            <button
                              onClick={updateOrganizationName}
                              disabled={orgLoading || !editForm.organization_name?.trim()}
                              className="px-4 py-2 bg-blue-500/20 backdrop-blur-sm border border-blue-400/30 rounded-xl text-blue-300 hover:bg-blue-500/30 transition-all duration-300 flex items-center gap-2"
                            >
                              <Save className="w-4 h-4" />
                              {orgLoading ? 'Saving...' : 'Save'}
                            </button>
                          </div>
                        )}
                      </div>

                      <div>
                        <label className="text-sm text-gray-300 mb-2 block font-medium opacity-80">Role</label>
                        <div className="flex items-center gap-3 text-white">
                          <div className="p-2 bg-white/10 rounded-lg backdrop-blur-sm">
                            <Shield className="w-4 h-4" />
                          </div>
                          <span className="capitalize">{user.organization_role}</span>
                        </div>
                      </div>

                      <div>
                        <label className="text-sm text-gray-300 mb-2 block font-medium opacity-80">Phone</label>
                        {isEditing ? (
                          <input
                            type="tel"
                            name="phone"
                            value={editForm.phone}
                            onChange={handleInputChange}
                            className="w-full bg-white/10 border border-white/20 rounded-xl px-3 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-blue-400 focus:bg-white/15 backdrop-blur-sm"
                            placeholder="Phone number"
                          />
                        ) : (
                          <div className="text-white">{user.phone || 'Not provided'}</div>
                        )}
                      </div>
                    </div>

                    <div className="space-y-6">
                      <div>
                        <label className="text-sm text-gray-300 mb-2 block font-medium opacity-80">Member Since</label>
                        <div className="flex items-center gap-3 text-white">
                          <div className="p-2 bg-white/10 rounded-lg backdrop-blur-sm">
                            <Calendar className="w-4 h-4" />
                          </div>
                          {formatDate(user.created_at)}
                        </div>
                      </div>

                      <div>
                        <label className="text-sm text-gray-300 mb-2 block font-medium opacity-80">Last Login</label>
                        <div className="flex items-center gap-3 text-white">
                          <div className="p-2 bg-white/10 rounded-lg backdrop-blur-sm">
                            <Clock className="w-4 h-4" />
                          </div>
                          {formatDate(user.last_login)}
                        </div>
                      </div>

                      <div>
                        <label className="text-sm text-gray-300 mb-2 block font-medium opacity-80">Timezone</label>
                        {isEditing ? (
                          <select
                            name="timezone"
                            value={editForm.timezone}
                            onChange={handleInputChange}
                            className="w-full bg-white/10 border border-white/20 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-blue-400 focus:bg-white/15 backdrop-blur-sm"
                          >
                            <option value="Asia/Kolkata" className="bg-gray-800">Asia/Kolkata (IST)</option>
                            <option value="America/New_York" className="bg-gray-800">America/New_York (EST)</option>
                            <option value="Europe/London" className="bg-gray-800">Europe/London (GMT)</option>
                            <option value="Asia/Tokyo" className="bg-gray-800">Asia/Tokyo (JST)</option>
                          </select>
                        ) : (
                          <div className="text-white">{user.timezone}</div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Account Actions */}
                  <div className="border-t border-white/10 pt-6">
                    <div className="flex flex-wrap gap-3">
                      {/* <button className="px-4 py-2 bg-yellow-500/20 backdrop-blur-sm border border-yellow-400/30 rounded-xl text-yellow-300 hover:bg-yellow-500/30 transition-all duration-300 flex items-center gap-2"> */}
                        {/* <Settings className="w-4 h-4" />
                        Settings
                      </button> */}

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
            </div>
          </motion.div>

          {/* Side Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >

            {/* Security Settings Card */}
            <div className="relative group w-full">
              <div className="relative p-6 rounded-[30px] w-full
                backdrop-blur-[25px] saturate-[180%]
                bg-gradient-to-br from-white/15 via-white/10 to-white/5
                border border-white/20
                shadow-[inset_0_1px_0_rgba(255,255,255,0.4),inset_0_-1px_0_rgba(255,255,255,0.2),0_8px_32px_rgba(31,38,135,0.2)]
                transition-all duration-500 ease-out
                hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.5),inset_0_-1px_0_rgba(255,255,255,0.3),0_16px_48px_rgba(31,38,135,0.4)]
                hover:bg-gradient-to-br hover:from-white/20 hover:via-white/15 hover:to-white/10
                before:absolute before:inset-0 before:rounded-[30px] before:pointer-events-none
                before:bg-gradient-to-b before:from-white/10 before:via-transparent before:to-transparent
                before:opacity-30"
              >
                <div className="relative z-10">
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-3 text-white">
                    <div className="p-2 bg-white/10 rounded-lg backdrop-blur-sm">
                      <Shield className="w-5 h-5" />
                    </div>
                    Security
                  </h3>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-300 font-medium opacity-90">Two-Factor Authentication</span>
                      <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium backdrop-blur-sm ${user.two_factor_enabled
                        ? 'bg-green-500/20 text-green-300 border border-green-400/30'
                        : 'bg-gray-500/20 text-gray-300 border border-gray-400/30'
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
                      <span className="text-sm text-gray-300 font-medium opacity-90">Login Notifications</span>
                      <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium bg-blue-500/20 text-blue-300 border border-blue-400/30 backdrop-blur-sm">
                        <Check className="w-3 h-3" />
                        Enabled
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Activity Card */}
            {/* <div className="relative group w-full">
              <div className="relative p-6 rounded-[30px] w-full
                backdrop-blur-[25px] saturate-[180%]
                bg-gradient-to-br from-white/15 via-white/10 to-white/5
                border border-white/20
                shadow-[inset_0_1px_0_rgba(255,255,255,0.4),inset_0_-1px_0_rgba(255,255,255,0.2),0_8px_32px_rgba(31,38,135,0.2)]
                transition-all duration-500 ease-out
                hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.5),inset_0_-1px_0_rgba(255,255,255,0.3),0_16px_48px_rgba(31,38,135,0.4)]
                hover:bg-gradient-to-br hover:from-white/20 hover:via-white/15 hover:to-white/10
                before:absolute before:inset-0 before:rounded-[30px] before:pointer-events-none
                before:bg-gradient-to-b before:from-white/10 before:via-transparent before:to-transparent
                before:opacity-30"
              >
                <div className="relative z-10">
                  <h3 className="text-lg font-semibold mb-4 text-white">Recent Activity</h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-green-400 rounded-full shadow-lg"></div>
                      <span className="text-sm text-gray-300 font-medium opacity-90">Profile updated</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-blue-400 rounded-full shadow-lg"></div>
                      <span className="text-sm text-gray-300 font-medium opacity-90">Password changed</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-purple-400 rounded-full shadow-lg"></div>
                      <span className="text-sm text-gray-300 font-medium opacity-90">Login from new device</span>
                    </div>
                  </div>
                </div>
              </div>
            </div> */}
          </motion.div>
        </div>
      </div>
    </div>
  )
}
