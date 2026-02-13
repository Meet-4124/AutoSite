// pages/Auth/AcceptInvitationPage.jsx
import React, { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
    Mail,
    Users,
    Globe,
    Calendar,
    Clock,
    CheckCircle,
    AlertCircle,
    Loader2,
    ExternalLink,
    Shield
} from "lucide-react"
import organizationService from "@/services/organizationService"
import authService from "@/services/authService"

export default function AcceptInvitationPage() {
    const { token } = useParams()
    const navigate = useNavigate()

    const [loading, setLoading] = useState(true)
    const [claiming, setClaiming] = useState(false)
    const [error, setError] = useState("")
    const [invitation, setInvitation] = useState(null)
    const [isAuthenticated, setIsAuthenticated] = useState(false)
    const [user, setUser] = useState(null)

    useEffect(() => {
        // Check if user is authenticated
        const checkAuth = () => {
            const authenticated = authService.isAuthenticated()
            setIsAuthenticated(authenticated)
            if (authenticated) {
                const userData = authService.getCurrentUser()
                setUser(userData)
            }
        }

        checkAuth()
        loadInvitation()
    }, [token])

    const loadInvitation = async () => {
        try {
            setLoading(true)
            setError("")

            const data = await organizationService.getInvitationPublic(token)
            if (data) {
                setInvitation(data)
            } else {
                setError("Invitation not found or has expired.")
            }
        } catch (err) {
            setError(err?.message || "Failed to load invitation details.")
        } finally {
            setLoading(false)
        }
    }

    const handleClaimInvitation = async () => {
        if (!isAuthenticated) {
            // Redirect to login with return URL
            navigate(`/login?redirect=/accept-invitation/${token}`)
            return
        }

        try {
            setClaiming(true)
            setError("")

            const result = await organizationService.claimInvitation(token)
            if (result?.success) {
                // Success! Redirect to dashboard
                navigate("/dashboard")
            } else {
                setError("Failed to claim invitation. Please try again.")
            }
        } catch (err) {
            setError(err?.message || "Failed to claim invitation.")
        } finally {
            setClaiming(false)
        }
    }

    const handleLogin = () => {
        navigate(`/login?redirect=/accept-invitation/${token}`)
    }

    const handleRegister = () => {
        navigate(`/register?redirect=/accept-invitation/${token}`)
    }

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
                <div className="text-center">
                    <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-blue-500" />
                    <p className="text-gray-600 dark:text-gray-400">Loading invitation...</p>
                </div>
            </div>
        )
    }

    if (error && !invitation) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
                <div className="text-center max-w-md mx-auto p-6">
                    <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
                    <h1 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Invitation Error</h1>
                    <p className="text-gray-600 dark:text-gray-400 mb-6">{error}</p>
                    <Button onClick={() => navigate("/")} variant="outline">
                        Return Home
                    </Button>
                </div>
            </div>
        )
    }

    if (!invitation) {
        return null
    }

    const isExpired = invitation.expires_at && new Date(invitation.expires_at) < new Date()
    const canUse = invitation.uses_remaining !== 0

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 py-12 px-4">
            <div className="max-w-2xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    {/* Header */}
                    <div className="text-center mb-8">
                        <div className="w-16 h-16 bg-blue-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Mail className="w-8 h-8 text-blue-500" />
                        </div>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                            {invitation.title || "Organization Invitation"}
                        </h1>
                        <p className="text-gray-600 dark:text-gray-400">
                            You've been invited to join an organization
                        </p>
                    </div>

                    {/* Invitation Details Card */}
                    <Card className="p-6 mb-6 bg-white/70 dark:bg-gray-900/70 border border-white/20 dark:border-gray-700/30 backdrop-blur-xl shadow-2xl">
                        <div className="space-y-4">
                            {/* Organization Info */}
                            <div className="flex items-center gap-3 p-3 rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-700">
                                <Users className="w-5 h-5 text-blue-500" />
                                <div>
                                    <div className="font-medium text-gray-900 dark:text-white">
                                        {invitation.organization?.name || "Organization"}
                                    </div>
                                    <div className="text-sm text-gray-600 dark:text-gray-400">
                                        Invited by {invitation.invited_by}
                                    </div>
                                </div>
                            </div>

                            {/* Invitation Type & Details */}
                            <div className="grid grid-cols-2 gap-4">
                                <div className="p-3 rounded-lg bg-gray-50 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700">
                                    <div className="text-sm text-gray-500 dark:text-gray-400">Type</div>
                                    <div className="font-medium text-gray-900 dark:text-white capitalize">
                                        {invitation.invitation_type}
                                    </div>
                                </div>
                                <div className="p-3 rounded-lg bg-gray-50 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700">
                                    <div className="text-sm text-gray-500 dark:text-gray-400">Role</div>
                                    <div className="font-medium text-gray-900 dark:text-white capitalize">
                                        {invitation.default_role}
                                    </div>
                                </div>
                            </div>

                            {/* Email-specific info */}
                            {invitation.invitation_type === 'email' && invitation.email && (
                                <div className="p-3 rounded-lg bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-700">
                                    <div className="flex items-center gap-2">
                                        <Mail className="w-4 h-4 text-yellow-600" />
                                        <span className="text-sm text-yellow-800 dark:text-yellow-200">
                                            This invitation is specifically for: <strong>{invitation.email}</strong>
                                        </span>
                                    </div>
                                </div>
                            )}

                            {/* Website Permissions */}
                            {invitation.websites && invitation.websites.length > 0 && (
                                <div>
                                    <div className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                        Website Access
                                    </div>
                                    <div className="space-y-2">
                                        {invitation.websites.map((website, index) => (
                                            <div key={index} className="flex items-center justify-between p-2 rounded-lg bg-gray-50 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700">
                                                <div className="flex items-center gap-2">
                                                    <Globe className="w-4 h-4 text-gray-500" />
                                                    <span className="text-sm text-gray-900 dark:text-white">
                                                        {website.website_id}
                                                    </span>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <Shield className="w-3 h-3 text-gray-400" />
                                                    <span className="text-xs text-gray-600 dark:text-gray-400 capitalize">
                                                        {website.permission_level}
                                                    </span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Expiry & Usage */}
                            <div className="grid grid-cols-2 gap-4">
                                <div className="p-3 rounded-lg bg-gray-50 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700">
                                    <div className="flex items-center gap-2 mb-1">
                                        <Calendar className="w-4 h-4 text-gray-400" />
                                        <span className="text-sm text-gray-500 dark:text-gray-400">Expires</span>
                                    </div>
                                    <div className="font-medium text-gray-900 dark:text-white">
                                        {invitation.expires_at ? new Date(invitation.expires_at).toLocaleDateString() : 'Never'}
                                    </div>
                                </div>
                                <div className="p-3 rounded-lg bg-gray-50 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700">
                                    <div className="flex items-center gap-2 mb-1">
                                        <Clock className="w-4 h-4 text-gray-400" />
                                        <span className="text-sm text-gray-500 dark:text-gray-400">Uses Left</span>
                                    </div>
                                    <div className="font-medium text-gray-900 dark:text-white">
                                        {invitation.uses_remaining === -1 ? 'Unlimited' : invitation.uses_remaining}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Card>

                    {/* Status Messages */}
                    {isExpired && (
                        <div className="mb-6 p-4 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-700">
                            <div className="flex items-center gap-2 text-red-800 dark:text-red-200">
                                <AlertCircle className="w-5 h-5" />
                                <span className="font-medium">This invitation has expired.</span>
                            </div>
                        </div>
                    )}

                    {!canUse && (
                        <div className="mb-6 p-4 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-700">
                            <div className="flex items-center gap-2 text-red-800 dark:text-red-200">
                                <AlertCircle className="w-5 h-5" />
                                <span className="font-medium">This invitation has no uses remaining.</span>
                            </div>
                        </div>
                    )}

                    {/* Action Buttons */}
                    {!isExpired && canUse && (
                        <div className="space-y-4">
                            {isAuthenticated ? (
                                <div className="text-center">
                                    {invitation.invitation_type === 'email' && invitation.email && user?.email !== invitation.email ? (
                                        <div className="mb-4 p-4 rounded-lg bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-700">
                                            <div className="flex items-center gap-2 text-yellow-800 dark:text-yellow-200">
                                                <AlertCircle className="w-5 h-5" />
                                                <span>
                                                    This invitation is for <strong>{invitation.email}</strong>, but you're logged in as <strong>{user?.email}</strong>.
                                                </span>
                                            </div>
                                        </div>
                                    ) : (
                                        <Button
                                            onClick={handleClaimInvitation}
                                            disabled={claiming}
                                            className="w-full bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-lg font-medium"
                                        >
                                            {claiming ? (
                                                <>
                                                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                                                    Accepting Invitation...
                                                </>
                                            ) : (
                                                <>
                                                    <CheckCircle className="w-5 h-5 mr-2" />
                                                    Accept Invitation
                                                </>
                                            )}
                                        </Button>
                                    )}
                                </div>
                            ) : (
                                <div className="grid grid-cols-2 gap-4">
                                    <Button
                                        onClick={handleLogin}
                                        variant="outline"
                                        className="w-full py-3"
                                    >
                                        <ExternalLink className="w-5 h-5 mr-2" />
                                        Login & Accept
                                    </Button>
                                    <Button
                                        onClick={handleRegister}
                                        className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3"
                                    >
                                        <Users className="w-5 h-5 mr-2" />
                                        Register & Accept
                                    </Button>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Return Home */}
                    <div className="text-center mt-8">
                        <Button
                            onClick={() => navigate("/")}
                            variant="ghost"
                            className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                        >
                            Return to Home
                        </Button>
                    </div>
                </motion.div>
            </div>
        </div>
    )
}
