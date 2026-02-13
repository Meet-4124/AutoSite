import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
    AlertTriangle,
    CheckCircle,
    X,
    Clock,
    Shield,
    Code,
    FileText,
    ExternalLink,
    RefreshCw,
    AlertCircle
} from "lucide-react"
import sentinelService from "@/services/sentinelService"

export default function AlertManagement({ websiteId, onAlertUpdate }) {
    const [alerts, setAlerts] = useState([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    useEffect(() => {
        if (websiteId) {
            fetchAlerts()
        }
    }, [websiteId])

    const fetchAlerts = async () => {
        try {
            setLoading(true)
            setError(null)

            // For now, we'll use a placeholder since GuardianLogEntry integration
            // would require additional backend setup
            const alertSummary = await sentinelService.getAlertSummary(websiteId)

            // Mock alerts for demonstration - replace with real API call
            const mockAlerts = [
                {
                    id: 1,
                    alert_type: 'EXTERNAL_SCRIPT',
                    message: 'New external script detected: https://cdn.example.com/script.js',
                    severity: 'warning',
                    timestamp: new Date().toISOString(),
                    website: { name: 'Example Website' },
                    related_object: { script_url: 'https://cdn.example.com/script.js' }
                },
                {
                    id: 2,
                    alert_type: 'WORD_COUNT',
                    message: 'Significant word count change detected: +25% increase',
                    severity: 'info',
                    timestamp: new Date(Date.now() - 3600000).toISOString(),
                    website: { name: 'Example Website' },
                    related_object: null
                }
            ]

            setAlerts(mockAlerts)
        } catch (error) {
            console.error('Failed to fetch alerts:', error)
            setError('Failed to fetch alerts')
        } finally {
            setLoading(false)
        }
    }

    const handleAlertAction = async (alertId, action) => {
        try {
            setError(null)

            // Call the real API
            await sentinelService.handleAlertAction(alertId, action)

            // Remove the alert from the list
            setAlerts(prevAlerts => prevAlerts.filter(alert => alert.id !== alertId))

            // Notify parent component
            if (onAlertUpdate) {
                onAlertUpdate()
            }

            // Show success message
            const actionText = action === 'approve' ? 'approved' : 'ignored'
            console.log(`Alert ${actionText} successfully`)

        } catch (error) {
            console.error('Failed to handle alert action:', error)
            setError(`Failed to ${action} alert`)
        }
    }

    const getAlertIcon = (alertType) => {
        switch (alertType) {
            case 'EXTERNAL_SCRIPT':
                return <Code className="w-5 h-5 text-blue-500" />
            case 'WORD_COUNT':
                return <FileText className="w-5 h-5 text-green-500" />
            case 'INLINE_SCRIPT':
                return <Code className="w-5 h-5 text-purple-500" />
            default:
                return <AlertTriangle className="w-5 h-5 text-orange-500" />
        }
    }

    const getAlertSeverityColor = (severity) => {
        switch (severity) {
            case 'critical':
                return 'border-red-500 bg-red-50'
            case 'warning':
                return 'border-yellow-500 bg-yellow-50'
            case 'info':
                return 'border-blue-500 bg-blue-50'
            default:
                return 'border-gray-500 bg-gray-50'
        }
    }

    const getAlertSeverityText = (severity) => {
        switch (severity) {
            case 'critical':
                return 'Critical'
            case 'warning':
                return 'Warning'
            case 'info':
                return 'Info'
            default:
                return 'Unknown'
        }
    }

    const formatDate = (dateString) => {
        if (!dateString) return 'Unknown'
        return new Date(dateString).toLocaleString()
    }

    if (loading) {
        return (
            <div className="flex items-center justify-center h-32">
                <RefreshCw className="w-6 h-6 animate-spin text-blue-500" />
                <span className="ml-2 text-gray-600">Loading alerts...</span>
            </div>
        )
    }

    if (error) {
        return (
            <div className="flex items-center justify-center h-32">
                <AlertCircle className="w-6 h-6 text-red-500" />
                <span className="ml-2 text-red-600">{error}</span>
                <Button
                    onClick={fetchAlerts}
                    className="ml-4"
                    variant="outline"
                    size="sm"
                >
                    Retry
                </Button>
            </div>
        )
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center">
                        <Shield className="w-5 h-5 mr-2" />
                        Active Alerts
                    </div>
                    <Button
                        onClick={fetchAlerts}
                        variant="outline"
                        size="sm"
                    >
                        <RefreshCw className="w-4 h-4 mr-2" />
                        Refresh
                    </Button>
                </CardTitle>
            </CardHeader>
            <CardContent>
                {alerts.length > 0 ? (
                    <div className="space-y-4">
                        {alerts.map((alert) => (
                            <div
                                key={alert.id}
                                className={`p-4 border-l-4 rounded-r-lg ${getAlertSeverityColor(alert.severity)}`}
                            >
                                <div className="flex items-start justify-between">
                                    <div className="flex items-start space-x-3 flex-1">
                                        <div className="mt-1">
                                            {getAlertIcon(alert.alert_type)}
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex items-center space-x-2 mb-2">
                                                <span className={`px-2 py-1 rounded text-xs font-medium ${alert.severity === 'critical' ? 'bg-red-100 text-red-800' :
                                                        alert.severity === 'warning' ? 'bg-yellow-100 text-yellow-800' :
                                                            'bg-blue-100 text-blue-800'
                                                    }`}>
                                                    {getAlertSeverityText(alert.severity)}
                                                </span>
                                                <span className="text-xs text-gray-500">
                                                    {alert.alert_type.replace('_', ' ')}
                                                </span>
                                            </div>

                                            <p className="text-sm text-gray-700 mb-2">
                                                {alert.message}
                                            </p>

                                            <div className="flex items-center space-x-4 text-xs text-gray-500">
                                                <span>{formatDate(alert.timestamp)}</span>
                                                {alert.website && (
                                                    <span>Website: {alert.website.name}</span>
                                                )}
                                            </div>

                                            {alert.related_object && (
                                                <div className="mt-2 p-2 bg-gray-100 rounded text-xs">
                                                    <strong>Details:</strong> {alert.related_object.script_url || 'N/A'}
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    <div className="flex space-x-2 ml-4">
                                        <Button
                                            size="sm"
                                            onClick={() => handleAlertAction(alert.id, 'approve')}
                                            className="bg-green-600 hover:bg-green-700 text-white"
                                        >
                                            <CheckCircle className="w-4 h-4 mr-1" />
                                            Approve
                                        </Button>
                                        <Button
                                            size="sm"
                                            onClick={() => handleAlertAction(alert.id, 'ignore')}
                                            variant="outline"
                                            className="text-gray-600 border-gray-600 hover:bg-gray-50"
                                        >
                                            <X className="w-4 h-4 mr-1" />
                                            Ignore
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-8 text-gray-500">
                        <CheckCircle className="w-12 h-12 mx-auto mb-3 text-green-500" />
                        <p className="text-lg font-medium">No active alerts</p>
                        <p className="text-sm">Your website is running smoothly!</p>
                    </div>
                )}
            </CardContent>
        </Card>
    )
}
