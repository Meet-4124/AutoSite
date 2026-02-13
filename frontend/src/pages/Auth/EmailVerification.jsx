// pages/Auth/EmailVerification.jsx
import React, { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Mail,
  CheckCircle,
  AlertCircle,
  Loader2,
  ArrowRight,
  RefreshCw
} from "lucide-react"
import { useTheme } from "@/pages/Landing/theme-provider"
import { useSearchParams, useNavigate } from "react-router-dom"
import authService from "@/services/authService"

export default function EmailVerification() {
  const { theme } = useTheme()
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const [verificationCode, setVerificationCode] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isResending, setIsResending] = useState(false)
  const [errors, setErrors] = useState({})
  const [successMessage, setSuccessMessage] = useState("")
  const [email, setEmail] = useState("")

  // Get email and redirect from URL params
  useEffect(() => {
    const emailParam = searchParams.get('email')
    if (emailParam) {
      setEmail(decodeURIComponent(emailParam))
    }
  }, [searchParams])

  // Get redirect URL from query params (for invitations)
  const redirectTo = searchParams.get('redirect')

  // Handle verification code input
  const handleCodeChange = (e) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 6) // Only numbers, max 6 digits
    setVerificationCode(value)

    // Clear error when user starts typing
    if (errors.code) {
      setErrors(prev => ({ ...prev, code: "" }))
    }
  }

  // Handle verification submission
  const handleVerifyEmail = async (e) => {
    e.preventDefault()

    if (!verificationCode || verificationCode.length !== 6) {
      setErrors({ code: "Please enter the 6-digit verification code" })
      return
    }

    setIsLoading(true)
    setErrors({})
    setSuccessMessage("")

    try {
      const response = await authService.verifyEmail(email, verificationCode)

      if (response.success) {
        setSuccessMessage("Email verified successfully! Redirecting...")

        // Redirect to login or invitation after 2 seconds
        setTimeout(() => {
          if (redirectTo) {
            navigate(redirectTo)
          } else {
            navigate("/login")
          }
        }, 2000)
      }
    } catch (error) {
      console.error("Verification error:", error)
      setErrors({ general: error.message || "Verification failed. Please try again." })
    } finally {
      setIsLoading(false)
    }
  }

  // Handle resend verification
  const handleResendVerification = async () => {
    if (!email) {
      setErrors({ general: "Email address is required" })
      return
    }

    setIsResending(true)
    setErrors({})

    try {
      const response = await authService.resendVerification(email)

      if (response.success) {
        setSuccessMessage("Verification email sent! Please check your inbox.")
      }
    } catch (error) {
      console.error("Resend error:", error)
      setErrors({ general: error.message || "Failed to send verification email" })
    } finally {
      setIsResending(false)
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
        className="relative p-6 rounded-[30px] h-[500px] w-full max-w-[450px] mx-auto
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
              <Mail className="w-6 h-6" />
            </motion.div>
            
            <div>
              <CardTitle className="text-2xl font-bold text-gray-900 dark:text-white">
                Verify Your Email
              </CardTitle>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                {email ? `We've sent a verification code to ${email}` : "Enter the verification code sent to your email"}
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

            <form onSubmit={handleVerifyEmail} className="space-y-4">
              {/* Verification Code Input */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Verification Code
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={verificationCode}
                    onChange={handleCodeChange}
                    className={`w-full px-4 py-3 rounded-lg border bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors text-center text-lg font-mono ${errors.code ? "border-red-300 dark:border-red-600" : "border-gray-300 dark:border-gray-600"
                      }`}
                    placeholder="000000"
                    maxLength={6}
                  />
                </div>
                {errors.code && (
                  <p className="text-sm text-red-600 dark:text-red-400">{errors.code}</p>
                )}
              </div>

              {/* Verify Button */}
              <Button
                type="submit"
                disabled={isLoading || verificationCode.length !== 6}
                className="w-full relative flex items-center justify-center py-3 text-sm font-medium rounded-lg bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white transition-all duration-300 transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Verifying...
                  </>
                ) : (
                  <>
                    Verify Email
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </>
                )}
              </Button>
            </form>

            {/* Resend Verification */}
            <div className="text-center">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                Didn't receive the code?
              </p>
            <Button 
                type="button"
                onClick={handleResendVerification}
                disabled={isResending || !email}
                variant="outline"
                className="w-full flex items-center justify-center gap-2 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 transition-colors"
              >
                {isResending ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <RefreshCw className="w-4 h-4" />
                    Resend Code
                  </>
                )}
            </Button>
            </div>

            {/* Back to Login */}
            <div className="text-center">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Already verified?{" "}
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
