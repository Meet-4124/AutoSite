// pages/Auth/ForgotPassword.jsx
import React, { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Lock,
  Mail,
  CheckCircle,
  AlertCircle,
  Loader2,
  ArrowRight,
  ArrowLeft
} from "lucide-react"
import { useTheme } from "@/pages/Landing/theme-provider"
import { useNavigate } from "react-router-dom"
import authService from "@/services/authService"

export default function ForgotPassword() {
  const { theme } = useTheme()
  const navigate = useNavigate()
  const [email, setEmail] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [errors, setErrors] = useState({})
  const [successMessage, setSuccessMessage] = useState("")

  // Handle input changes
  const handleInputChange = (e) => {
    const { value } = e.target
    setEmail(value)

    // Clear error when user starts typing
    if (errors.email) {
      setErrors(prev => ({ ...prev, email: "" }))
    }
  }

  // Validate form
  const validateForm = () => {
    const newErrors = {}

    // Email validation
    if (!email) {
      newErrors.email = "Email is required"
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Please enter a valid email address"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!validateForm()) return

    setIsLoading(true)
    setErrors({})
    setSuccessMessage("")

    try {
      // Note: This endpoint needs to be implemented in your Django backend
      // For now, we'll show a placeholder message
      setSuccessMessage("Password reset functionality coming soon! Please contact support for now.")

      // TODO: Implement when backend endpoint is ready
      // const response = await authService.resetPassword(email)
      // if (response.success) {
      //   setSuccessMessage("Password reset email sent! Please check your inbox.")
      // }
    } catch (error) {
      console.error("Password reset error:", error)
      setErrors({ general: error.message || "Failed to send password reset email" })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Hero-style Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Subtle gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/30 via-transparent to-purple-50/20 dark:from-blue-900/20 dark:via-transparent dark:to-purple-900/10" />

        {/* Floating geometric shapes */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-r from-blue-400/10 to-purple-400/10 rounded-full blur-xl" />
        <div className="absolute top-40 right-20 w-20 h-20 bg-gradient-to-r from-purple-400/10 to-pink-400/10 rounded-full blur-lg" />
        <div className="absolute bottom-32 left-20 w-28 h-28 bg-gradient-to-r from-indigo-400/10 to-blue-400/10 rounded-full blur-xl" />
        <div className="absolute bottom-20 right-32 w-16 h-16 bg-gradient-to-r from-pink-400/10 to-purple-400/10 rounded-full blur-lg" />

        {/* Grid pattern overlay */}
        <div className="absolute inset-0 opacity-[0.02] dark:opacity-[0.05]">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)`,
            backgroundSize: '24px 24px'
          }} />
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative p-6 rounded-[30px] h-[450px] w-full max-w-[450px] mx-auto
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
        <Card className="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border border-white/20 dark:border-gray-700/30 shadow-2xl">
          <CardHeader className="text-center space-y-4">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="mx-auto w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-xl"
            >
              <Lock className="w-6 h-6" />
            </motion.div>

            <div>
              <CardTitle className="text-2xl font-bold text-gray-900 dark:text-white">
                Reset Password
              </CardTitle>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Enter your email address and we'll send you a link to reset your password
              </p>
            </div>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* Success Message */}
            <AnimatePresence>
              {successMessage && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="flex items-center gap-2 p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-700 rounded-lg text-green-700 dark:text-green-300"
                >
                  <CheckCircle className="w-4 h-4" />
                  <span className="text-sm">{successMessage}</span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Error Message */}
            <AnimatePresence>
              {errors.general && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="flex items-center gap-2 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-700 rounded-lg text-red-700 dark:text-red-300"
                >
                  <AlertCircle className="w-4 h-4" />
                  <span className="text-sm">{errors.general}</span>
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Email Field */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={handleInputChange}
                    className={`w-full pl-10 pr-4 py-3 rounded-lg border bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors ${errors.email ? "border-red-300 dark:border-red-600" : "border-gray-300 dark:border-gray-600"
                      }`}
                    placeholder="Enter your email"
                    autoComplete="email"
                  />
                </div>
                {errors.email && (
                  <p className="text-sm text-red-600 dark:text-red-400">{errors.email}</p>
                )}
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={isLoading}
                className="w-full relative flex items-center justify-center py-3 text-sm font-medium rounded-lg bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white transition-all duration-300 transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Reset Link
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </>
                )}
              </Button>
            </form>

            {/* Back to Login */}
            <div className="text-center">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Remember your password?{" "}
                <a
                  href="/login"
                  className="font-medium text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300 transition-colors"
                >
                  Sign in
                </a>
              </p>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
