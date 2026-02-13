// pages/Dashboard/OrganizationPage.jsx
import React, { useEffect, useState } from "react"
import { motion } from "framer-motion"
import organizationService from "@/services/organizationService"
import websiteService from "@/services/websiteService"
import { Button } from "@/components/ui/button"
import { Building2, Users, Mail, Calendar, Save, Loader2, Plus, RefreshCw, AlertCircle, Globe } from "lucide-react"

export default function OrganizationPage() {
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")

    const [organization, setOrganization] = useState(null)
    const [members, setMembers] = useState([])
    const [invitations, setInvitations] = useState([])

    const [orgName, setOrgName] = useState("")
    const [savingOrg, setSavingOrg] = useState(false)

    const [invLoading, setInvLoading] = useState(false)
    const [inviteForm, setInviteForm] = useState({
        invitation_type: "email", // or "universal"
        email: "",
        title: "Join our organization",
        default_role: "user", // admin | manager | user (backend expects "user", not "member")
        expires_in_days: 7,
        uses: 1,
    })

    // Websites for invitation permissions
    const [websites, setWebsites] = useState([])
    // Map of websiteId -> permission_level when selected
    const [websiteSelections, setWebsiteSelections] = useState({})

    const loadAll = async () => {
        try {
            setLoading(true)
            setError("")

            try {
                const org = await organizationService.getOrganization()
                if (org) {
                    setOrganization(org)
                    setOrgName(org?.name || "")
                } else {
                    setOrganization({ name: "Demo Organization", slug: "demo-org", owner: "admin@example.com" })
                    setOrgName("Demo Organization")
                }
            } catch (err) {
                setOrganization({ name: "Demo Organization", slug: "demo-org", owner: "admin@example.com" })
                setOrgName("Demo Organization")
            }

            try {
                const memb = await organizationService.getMembers()
                setMembers(memb || [])
            } catch (err) {
                setMembers([
                    { id: 1, user: { full_name: "Admin User", email: "admin@example.com" }, role: "admin", joined_at: new Date().toISOString() }
                ])
            }

            // Load websites list for invitation permissions
            try {
                let data = await websiteService.getWebsites()
                if (!data || !Array.isArray(data)) {
                    data = await websiteService.getMyWebsites()
                }
                setWebsites(Array.isArray(data) ? data : [])
            } catch (err) {
                setWebsites([])
            }

            try {
                const invs = await organizationService.listInvitations()
                setInvitations(invs || [])
            } catch (err) {
                setInvitations([])
            }
        } catch (err) {
            setError("Failed to load organization data. Some features may not be available.")
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        loadAll()
    }, [])

    const handleSaveOrg = async () => {
        if (!orgName.trim()) return
        try {
            setSavingOrg(true)
            const updated = await organizationService.updateOrganization({ name: orgName.trim() })
            if (updated) setOrganization(updated)
        } catch (err) {
            setError("Failed to update organization. This feature may not be available yet.")
        } finally {
            setSavingOrg(false)
        }
    }

    const handleInviteChange = (e) => {
        const { name, value } = e.target
        setInviteForm(prev => ({ ...prev, [name]: value }))
    }

    const toggleWebsiteSelection = (websiteId) => {
        setWebsiteSelections(prev => {
            const next = { ...prev }
            if (next[websiteId]) {
                delete next[websiteId]
            } else {
                next[websiteId] = 'read'
            }
            return next
        })
    }

    const updateWebsitePermission = (websiteId, permission) => {
        setWebsiteSelections(prev => ({
            ...prev,
            [websiteId]: permission
        }))
    }

    const handleCreateInvitation = async (e) => {
        e.preventDefault()
        try {
            setInvLoading(true)
            setError("")

            // Validation per backend requirements
            if (inviteForm.invitation_type === 'email' && !inviteForm.email.trim()) {
                setError('Email is required for email invitations.')
                return
            }
            if (inviteForm.invitation_type === 'universal' && !inviteForm.title.trim()) {
                setError('Title is required for universal invitations.')
                return
            }

            const websitesPayload = Object.entries(websiteSelections).map(([id, permission_level]) => ({
                website_id: Number(id),
                permission_level
            }))

            if (websites.length > 0 && websitesPayload.length === 0) {
                setError('Select at least one website and permission to include in the invitation.')
                return
            }

            const payload = {
                invitation_type: inviteForm.invitation_type,
                title: inviteForm.title,
                default_role: inviteForm.default_role, // admin | manager | user
                expires_in_days: Number(inviteForm.expires_in_days) || 7,
                uses: Number(inviteForm.uses), // -1 allowed
                websites: websitesPayload
            }
            if (inviteForm.invitation_type === 'email') {
                payload.email = inviteForm.email
            }

            const created = await organizationService.createInvitation(payload)
            if (created) setInvitations(prev => [created, ...prev])
            setInviteForm({ invitation_type: 'email', email: '', title: 'Join our organization', default_role: 'user', expires_in_days: 7, uses: 1 })
            setWebsiteSelections({})
        } catch (err) {
            setError(err?.message || "Failed to create invitation. This feature may not be available yet.")
        } finally {
            setInvLoading(false)
        }
    }

    return (
        <div className="w-full">
            {/* Header */}
            <div className="mb-6 flex items-center justify-between">
                <div>
                    <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">Organization</h1>
                    <p className="text-gray-600 dark:text-gray-400">Manage organization details, members, and invitations</p>
                </div>
                <Button variant="ghost" size="sm" onClick={loadAll} className="flex items-center gap-2">
                    <RefreshCw className="w-4 h-4" /> Refresh
                </Button>
            </div>

            {error && (
                <div className="mb-4 p-3 rounded-xl bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-700 text-yellow-700 dark:text-yellow-300 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4" />
                    {error}
                </div>
            )}

            {/* Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Organization details */}
                <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="lg:col-span-1">
                    <div className="relative p-6 rounded-[24px] bg-white/70 dark:bg-gray-900/70 border border-white/20 dark:border-gray-700/30 backdrop-blur-xl shadow-2xl">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="p-2 rounded-lg bg-blue-500/10 text-blue-500">
                                <Building2 className="w-5 h-5" />
                            </div>
                            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Organization Details</h2>
                        </div>

                        {loading ? (
                            <div className="text-gray-500 dark:text-gray-400">Loading...</div>
                        ) : (
                            <>
                                <label className="text-sm text-gray-600 dark:text-gray-400 block mb-1">Organization Name</label>
                                <input
                                    type="text"
                                    value={orgName}
                                    onChange={e => setOrgName(e.target.value)}
                                    className="w-full mb-3 rounded-lg px-3 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    placeholder="Enter organization name"
                                />
                                <Button onClick={handleSaveOrg} disabled={savingOrg || !orgName.trim()} className="w-full flex items-center justify-center">
                                    {savingOrg ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
                                    {savingOrg ? 'Saving...' : 'Save Changes'}
                                </Button>

                                <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                                    <div className="p-3 rounded-lg bg-gray-50 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700">
                                        <div className="text-gray-500 dark:text-gray-400">Slug</div>
                                        <div className="font-medium text-gray-900 dark:text-white break-all">{organization?.slug || '-'}</div>
                                    </div>
                                    <div className="p-3 rounded-lg bg-gray-50 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700">
                                        <div className="text-gray-500 dark:text-gray-400">Owner</div>
                                        <div className="font-medium text-gray-900 dark:text-white break-all">{organization?.owner || '-'}</div>
                                    </div>
                                </div>
                            </>
                        )}
                    </div>
                </motion.div>

                {/* Members */}
                <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="lg:col-span-2">
                    <div className="relative p-6 rounded-[24px] bg-white/70 dark:bg-gray-900/70 border border-white/20 dark:border-gray-700/30 backdrop-blur-xl shadow-2xl">
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-3">
                                <div className="p-2 rounded-lg bg-purple-500/10 text-purple-500">
                                    <Users className="w-5 h-5" />
                                </div>
                                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Members</h2>
                            </div>
                        </div>

                        {loading ? (
                            <div className="text-gray-500 dark:text-gray-400">Loading members...</div>
                        ) : (
                            <div className="space-y-2">
                                {members.length === 0 && (
                                    <div className="text-gray-500 dark:text-gray-400">No members found.</div>
                                )}
                                {members.map((m) => (
                                    <div key={m.id} className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700">
                                        <div className="flex items-center gap-3">
                                            <div className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200">
                                                <Mail className="w-4 h-4" />
                                            </div>
                                            <div>
                                                <div className="font-medium text-gray-900 dark:text-white">{m.user?.full_name || m.user?.email}</div>
                                                <div className="text-xs text-gray-500 dark:text-gray-400 break-all">{m.user?.email}</div>
                                            </div>
                                        </div>
                                        <div className="text-sm text-gray-600 dark:text-gray-300 capitalize">{m.role}</div>
                                        <div className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1">
                                            <Calendar className="w-3 h-3" /> {m.joined_at ? new Date(m.joined_at).toLocaleDateString() : '-'}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </motion.div>
            </div>

            {/* Invitations Section */}
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mt-6">
                <div className="relative p-6 rounded-[24px] bg-white/70 dark:bg-gray-900/70 border border-white/20 dark:border-gray-700/30 backdrop-blur-xl shadow-2xl">
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                            <div className="p-2 rounded-lg bg-green-500/10 text-green-600">
                                <Plus className="w-5 h-5" />
                            </div>
                            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Create Invitation</h2>
                        </div>
                    </div>

                    <form onSubmit={handleCreateInvitation} className="grid grid-cols-1 md:grid-cols-6 gap-3">
                        <div className="md:col-span-1">
                            <label className="text-sm text-gray-600 dark:text-gray-400 block mb-1">Type</label>
                            <select name="invitation_type" value={inviteForm.invitation_type} onChange={handleInviteChange} className="w-full rounded-lg px-3 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white">
                                <option value="email" className="bg-gray-800">Email</option>
                                <option value="universal" className="bg-gray-800">Universal</option>
                            </select>
                        </div>
                        {inviteForm.invitation_type === 'email' && (
                            <div className="md:col-span-2">
                                <label className="text-sm text-gray-600 dark:text-gray-400 block mb-1">Invitee Email</label>
                                <input name="email" value={inviteForm.email} onChange={handleInviteChange} placeholder="email@example.com" className="w-full rounded-lg px-3 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white" />
                            </div>
                        )}
                        <div className="md:col-span-2">
                            <label className="text-sm text-gray-600 dark:text-gray-400 block mb-1">Title</label>
                            <input name="title" value={inviteForm.title} onChange={handleInviteChange} placeholder="Join our organization" className="w-full rounded-lg px-3 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white" />
                        </div>
                        <div className="md:col-span-1">
                            <label className="text-sm text-gray-600 dark:text-gray-400 block mb-1">Role</label>
                            <select name="default_role" value={inviteForm.default_role} onChange={handleInviteChange} className="w-full rounded-lg px-3 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white">
                                <option value="admin" className="bg-gray-800">Admin</option>
                                <option value="manager" className="bg-gray-800">Manager</option>
                                <option value="user" className="bg-gray-800">User</option>
                            </select>
                        </div>
                        <div className="md:col-span-1">
                            <label className="text-sm text-gray-600 dark:text-gray-400 block mb-1">Expires (days)</label>
                            <input type="number" min="1" name="expires_in_days" value={inviteForm.expires_in_days} onChange={handleInviteChange} placeholder="7" className="w-full rounded-lg px-3 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white" />
                        </div>
                        <div className="md:col-span-1">
                            <label className="text-sm text-gray-600 dark:text-gray-400 block mb-1">Uses</label>
                            <input type="number" min="-1" name="uses" value={inviteForm.uses} onChange={handleInviteChange} placeholder="1" className="w-full rounded-lg px-3 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white" />
                            <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">Use -1 for unlimited uses.</div>
                        </div>

                        {/* Website access selection */}
                        <div className="md:col-span-6">
                            <label className="text-sm text-gray-600 dark:text-gray-400 block mb-2">Grant Website Access</label>
                            {(!Array.isArray(websites) || websites.length === 0) ? (
                                <div className="text-sm text-gray-500 dark:text-gray-400">No websites available. Create a website first.</div>
                            ) : (
                                <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                                    {websites.map(w => (
                                        <div key={w.id} className="flex items-center justify-between p-2 rounded-lg bg-gray-50 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700">
                                            <label className="flex items-center gap-3">
                                                <input
                                                    type="checkbox"
                                                    checked={!!websiteSelections[w.id]}
                                                    onChange={() => toggleWebsiteSelection(w.id)}
                                                    className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                                                />
                                                <span className="text-sm text-gray-900 dark:text-white">{w.name}</span>
                                            </label>
                                            {!!websiteSelections[w.id] && (
                                                <select
                                                    value={websiteSelections[w.id]}
                                                    onChange={(e) => updateWebsitePermission(w.id, e.target.value)}
                                                    className="text-sm rounded-lg px-3 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white"
                                                >
                                                    <option value="read" className="bg-gray-800">Read</option>
                                                    <option value="write" className="bg-gray-800">Write</option>
                                                    <option value="manage" className="bg-gray-800">Manage</option>
                                                </select>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div className="md:col-span-1">
                            <label className="text-sm text-transparent block mb-1">Create</label>
                            <Button
                                type="submit"
                                disabled={
                                    invLoading ||
                                    (inviteForm.invitation_type === 'email' && !inviteForm.email.trim()) ||
                                    (inviteForm.invitation_type === 'universal' && !inviteForm.title.trim()) ||
                                    (Array.isArray(websites) && websites.length > 0 && Object.keys(websiteSelections).length === 0)
                                }
                                className="w-full flex items-center justify-center"
                            >
                                {invLoading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Plus className="w-4 h-4 mr-2" />}
                                {invLoading ? 'Creating...' : 'Create'}
                            </Button>
                        </div>
                    </form>
                </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mt-6">
                <div className="relative p-6 rounded-[24px] bg-white/70 dark:bg-gray-900/70 border border-white/20 dark:border-gray-700/30 backdrop-blur-xl shadow-2xl">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Active Invitations</h2>
                    </div>

                    {loading ? (
                        <div className="text-gray-500 dark:text-gray-400">Loading invitations...</div>
                    ) : (
                        <div className="space-y-4">
                            {invitations.length === 0 && (
                                <div className="text-gray-500 dark:text-gray-400">No active invitations.</div>
                            )}
                            {invitations.map(inv => (
                                <div key={inv.id} className="p-4 rounded-lg bg-gray-50 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700">
                                    <div className="flex items-start justify-between mb-3">
                                        <div className="flex items-center gap-3">
                                            <div className="p-2 rounded-lg bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200">
                                                <Mail className="w-4 h-4" />
                                            </div>
                                            <div>
                                                <div className="font-medium text-gray-900 dark:text-white">{inv.title || 'Invitation'}</div>
                                                <div className="text-xs text-gray-500 dark:text-gray-400">
                                                    {inv.invitation_type}{inv.email ? ` • ${inv.email}` : ''}
                                                </div>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-xs text-gray-500 dark:text-gray-400">
                                                Expires: {inv.expires_at ? new Date(inv.expires_at).toLocaleDateString() : '-'}
                                            </div>
                                            <div className="text-xs text-gray-500 dark:text-gray-400">
                                                Uses left: {inv.uses_remaining === -1 ? 'Unlimited' : inv.uses_remaining}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Invitation Link */}
                                    <div className="mt-3 p-3 rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-700">
                                        <div className="text-xs text-blue-700 dark:text-blue-300 mb-2">Invitation Link:</div>
                                        <div className="flex items-center gap-2">
                                            <input
                                                type="text"
                                                value={`${window.location.origin}/invitation/${inv.invitation_token}`}
                                                readOnly
                                                className="flex-1 text-xs bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded px-2 py-1 text-gray-600 dark:text-gray-300"
                                            />
                                            <Button
                                                size="sm"
                                                variant="outline"
                                                onClick={() => {
                                                    navigator.clipboard.writeText(`${window.location.origin}/invitation/${inv.invitation_token}`)
                                                    // You could add a toast notification here
                                                }}
                                                className="text-xs"
                                            >
                                                Copy
                                            </Button>
                                        </div>
                                    </div>

                                    {/* Website Permissions */}
                                    {inv.websites && inv.websites.length > 0 && (
                                        <div className="mt-3">
                                            <div className="text-xs text-gray-600 dark:text-gray-400 mb-2">Website Access:</div>
                                            <div className="flex flex-wrap gap-2">
                                                {inv.websites.map((website, index) => (
                                                    <span
                                                        key={index}
                                                        className="inline-flex items-center gap-1 px-2 py-1 text-xs bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full"
                                                    >
                                                        <Globe className="w-3 h-3" />
                                                        {website.website_id} ({website.permission_level})
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </motion.div>
        </div>
    )
}
