
import React, { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { 
  Shield, 
  Eye, 
  Wrench, 
  FileText, 
  Zap, 
  Lock,
  Activity,
  Bell
} from "lucide-react"

export function Features() {
  const [activeIndex, setActiveIndex] = useState(0)
  
  const features = [
    {
      icon: Shield,
      title: "Integrity Engine",
      description: "Advanced AI-powered system that continuously monitors your website's core functionality and detects anomalies before they become problems.",
    },
    {
      icon: Eye,
      title: "24/7 Sentinel",
      description: "Round-the-clock monitoring system that keeps watch over your website, instantly detecting threats, downtime, and performance issues.",
    },
    {
      icon: Wrench,
      title: "Auto Corrector",
      description: "Automated repair system that fixes common issues, applies security patches, and maintains optimal site performance without manual intervention.",
    },
    {
      icon: FileText,
      title: "Guardian's Log",
      description: "Comprehensive reporting system that tracks all activities, changes, and security events with detailed analytics and actionable insights.",
    },
    {
      icon: Zap,
      title: "Performance Optimizer",
      description: "Intelligent optimization engine that improves loading speeds, enhances user experience, and boosts SEO rankings automatically.",
    },
    {
      icon: Lock,
      title: "Security Shield",
      description: "Multi-layered security protection against malware, DDoS attacks, and unauthorized access attempts with real-time threat detection.",
    },
    {
      icon: Activity,
      title: "Health Monitor",
      description: "Real-time health checks that monitor server performance, database status, and application responsiveness across all endpoints.",
    },
    {
      icon: Bell,
      title: "Smart Alerts",
      description: "Intelligent notification system that sends contextual alerts only when action is needed, reducing noise and focusing on what matters.",
    },
  ]

  // Auto-cycle through features
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % features.length)
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  // Calculate circle positions with responsive radius
  const getCirclePosition = (index, isMobile = false, isTablet = false) => {
    const angle = (index * 360) / features.length - 90
    let radius = 238 // desktop
    
    if (isMobile) {
      radius = 140
    } else if (isTablet) {
      radius = 180
    }
    
    const x = Math.cos((angle * Math.PI) / 180) * radius
    const y = Math.sin((angle * Math.PI) / 180) * radius
    return { x, y, angle }
  }

  // Calculate progress for ring glow
  const getProgressPercentage = () => {
    const degreesPerStep = 360 / features.length
    const targetDegrees = activeIndex * degreesPerStep
    return (targetDegrees / 360) * 100
  }

  // Animation variants for transformation with responsive sizes
  const getShapeVariants = (isMobile = false) => ({
    circle: {
      width: isMobile ? 48 : 64,
      height: isMobile ? 48 : 64,
      borderRadius: "50%",
    },
    card: {
      width: isMobile ? 200 : 280,
      height: isMobile ? 48 : 64,
      borderRadius: isMobile ? "24px" : "32px",
    }
  })

  // Conditional transition: smooth for activation, instant for deactivation
  const getTransition = (isActive) => {
    return isActive 
      ? { duration: 0.5, ease: "easeInOut" }  // Smooth transition when becoming active
      : { duration: 0 }                       // Instant transition when becoming inactive
  }

  return (
    <section id="features" className="py-16 sm:py-20 md:py-24 bg-white dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-center mb-8 sm:mb-10 md:mb-12"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-3 sm:mb-4 tracking-tight">
            Everything You Need
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed px-4">
            Comprehensive website protection and optimization tools that work together 
            seamlessly to keep your site running at peak performance.
          </p>
        </motion.div>

        {/* Circular Ring Animation - Responsive */}
        <div className="relative flex items-center justify-center min-h-[350px] sm:min-h-[450px] md:min-h-[600px] mb-12 sm:mb-16 md:mb-20">
          
          {/* Base Ring - Responsive sizes */}
          <div className="absolute w-[300px] h-[300px] sm:w-[380px] sm:h-[380px] md:w-[480px] md:h-[480px] rounded-full border-2 border-gray-200 dark:border-gray-700"></div>
          
          {/* Progress Ring - Responsive */}
          <svg className="absolute w-[300px] h-[300px] sm:w-[380px] sm:h-[380px] md:w-[480px] md:h-[480px] -rotate-90">
            <circle
              cx="150"
              cy="150"
              r="148"
              fill="none"
              stroke="white"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray={`${(getProgressPercentage() * 930) / 100} 930`}
              className="transition-all duration-300 sm:hidden"
              style={{
                filter: 'drop-shadow(0 0 4px rgba(255, 255, 255, 0.4)) drop-shadow(0 0 8px rgba(255, 255, 255, 0.2))',
                opacity: 1
              }}
            />
            <circle
              cx="190"
              cy="190"
              r="188"
              fill="none"
              stroke="white"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray={`${(getProgressPercentage() * 1181) / 100} 1181`}
              className="transition-all duration-300 hidden sm:block md:hidden"
              style={{
                filter: 'drop-shadow(0 0 4px rgba(255, 255, 255, 0.4)) drop-shadow(0 0 8px rgba(255, 255, 255, 0.2))',
                opacity: 1
              }}
            />
            <circle
              cx="240"
              cy="240"
              r="238"
              fill="none"
              stroke="white"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray={`${(getProgressPercentage() * 1494) / 100} 1494`}
              className="transition-all duration-300 hidden md:block"
              style={{
                filter: 'drop-shadow(0 0 4px rgba(255, 255, 255, 0.4)) drop-shadow(0 0 8px rgba(255, 255, 255, 0.2))',
                opacity: 1
              }}
            />
          </svg>

          {/* Feature Elements with Responsive Positioning */}
          {features.map((feature, index) => {
            const IconComponent = feature.icon
            const isActive = index === activeIndex
            
            return (
              <React.Fragment key={index}>
                {/* Mobile Layout */}
                <motion.div
                  className="absolute sm:hidden"
                  style={{
                    left: `calc(50% + ${getCirclePosition(index, true).x}px - 24px)`,
                    top: `calc(50% + ${getCirclePosition(index, true).y}px - 24px)`,
                    transformOrigin: 'left center',
                  }}
                  animate={{
                    scale: isActive ? 1.1 : 1,
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <motion.div
                    variants={getShapeVariants(true)}
                    animate={isActive ? "card" : "circle"}
                    transition={getTransition(isActive)}
                    className={`
                      flex items-center overflow-hidden
                      backdrop-blur-[12px] border transition-all duration-300 relative
                      ${isActive 
                        ? 'bg-white/30 dark:bg-gray-800/40 border-white/50 dark:border-gray-600/50' 
                        : 'bg-white/20 dark:bg-gray-950/30 border-white/30 dark:border-gray-700/30 justify-center'
                      }
                    `}
                    style={isActive ? {
                      boxShadow: 'inset 0 0 20px rgba(255, 255, 255, 0.3), 0 8px 32px rgba(96, 165, 250, 0.25)'
                    } : {
                      boxShadow: '0 4px 16px rgba(31, 38, 135, 0.1)'
                    }}
                  >
                    {isActive ? (
                      <>
                        <div className="flex-shrink-0 w-10 h-10 bg-white/60 dark:bg-gray-800/60 rounded-full flex items-center justify-center ml-1">
                          <IconComponent 
                            className="h-5 w-5 text-white"
                            style={{
                              filter: 'drop-shadow(0 0 8px rgba(255, 255, 255, 0.6))'
                            }}
                          />
                        </div>
                        <motion.div
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -10 }}
                          transition={{ delay: 0.2, duration: 0.3 }}
                          className="ml-2 pr-2 flex-1"
                        >
                          <h3 className="text-sm font-semibold text-gray-900 dark:text-white whitespace-nowrap">
                            {feature.title}
                          </h3>
                        </motion.div>
                      </>
                    ) : (
                      <IconComponent className="h-5 w-5 text-gray-700 dark:text-gray-300" />
                    )}
                  </motion.div>
                </motion.div>

                {/* Tablet Layout */}
                <motion.div
                  className="absolute hidden sm:block md:hidden"
                  style={{
                    left: `calc(50% + ${getCirclePosition(index, false, true).x}px - 32px)`,
                    top: `calc(50% + ${getCirclePosition(index, false, true).y}px - 32px)`,
                    transformOrigin: 'left center',
                  }}
                  animate={{
                    scale: isActive ? 1.15 : 1,
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <motion.div
                    variants={getShapeVariants(false)}
                    animate={isActive ? "card" : "circle"}
                    transition={getTransition(isActive)}
                    className={`
                      flex items-center overflow-hidden
                      backdrop-blur-[12px] border transition-all duration-300 relative
                      ${isActive 
                        ? 'bg-white/30 dark:bg-gray-800/40 border-white/50 dark:border-gray-600/50' 
                        : 'bg-white/20 dark:bg-gray-950/30 border-white/30 dark:border-gray-700/30 justify-center'
                      }
                    `}
                    style={isActive ? {
                      boxShadow: 'inset 0 0 20px rgba(255, 255, 255, 0.3), 0 8px 32px rgba(96, 165, 250, 0.25)'
                    } : {
                      boxShadow: '0 4px 16px rgba(31, 38, 135, 0.1)'
                    }}
                  >
                    {isActive ? (
                      <>
                        <div className="flex-shrink-0 w-11 h-11 bg-white/60 dark:bg-gray-800/60 rounded-full flex items-center justify-center ml-1.5">
                          <IconComponent 
                            className="h-5.5 w-5.5 text-white"
                            style={{
                              filter: 'drop-shadow(0 0 8px rgba(255, 255, 255, 0.6))'
                            }}
                          />
                        </div>
                        <motion.div
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -10 }}
                          transition={{ delay: 0.2, duration: 0.3 }}
                          className="ml-3 pr-3 flex-1"
                        >
                          <h3 className="text-base font-semibold text-gray-900 dark:text-white whitespace-nowrap">
                            {feature.title}
                          </h3>
                        </motion.div>
                      </>
                    ) : (
                      <IconComponent className="h-6 w-6 text-gray-700 dark:text-gray-300" />
                    )}
                  </motion.div>
                </motion.div>

                {/* Desktop Layout */}
                <motion.div
                  className="absolute hidden md:block"
                  style={{
                    left: `calc(50% + ${getCirclePosition(index).x}px - 32px)`,
                    top: `calc(50% + ${getCirclePosition(index).y}px - 32px)`,
                    transformOrigin: 'left center',
                  }}
                  animate={{
                    scale: isActive ? 1.2 : 1,
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <motion.div
                    variants={getShapeVariants(false)}
                    animate={isActive ? "card" : "circle"}
                    transition={getTransition(isActive)}
                    className={`
                      flex items-center overflow-hidden
                      backdrop-blur-[12px] border transition-all duration-300 relative
                      ${isActive 
                        ? 'bg-white/30 dark:bg-gray-800/40 border-white/50 dark:border-gray-600/50' 
                        : 'bg-white/20 dark:bg-gray-950/30 border-white/30 dark:border-gray-700/30 justify-center'
                      }
                    `}
                    style={isActive ? {
                      boxShadow: 'inset 0 0 20px rgba(255, 255, 255, 0.3), 0 8px 32px rgba(96, 165, 250, 0.25)'
                    } : {
                      boxShadow: '0 4px 16px rgba(31, 38, 135, 0.1)'
                    }}
                  >
                    {isActive ? (
                      <>
                        <div className="flex-shrink-0 w-12 h-12 bg-white/60 dark:bg-gray-800/60 rounded-full flex items-center justify-center ml-2">
                          <IconComponent 
                            className="h-6 w-6 text-white"
                            style={{
                              filter: 'drop-shadow(0 0 8px rgba(255, 255, 255, 0.6))'
                            }}
                          />
                        </div>
                        <motion.div
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -10 }}
                          transition={{ delay: 0.2, duration: 0.3 }}
                          className="ml-4 pr-4 flex-1"
                        >
                          <h3 className="text-lg font-semibold text-gray-900 dark:text-white whitespace-nowrap">
                            {feature.title}
                          </h3>
                        </motion.div>
                      </>
                    ) : (
                      <IconComponent className="h-7 w-7 text-gray-700 dark:text-gray-300" />
                    )}
                  </motion.div>
                </motion.div>
              </React.Fragment>
            )
          })}
        </div>

        {/* Bottom CTA - Commented out as in original */}
        {/* <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-center mt-20"
        >
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Ready to protect your website with all these features?
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gray-900 hover:bg-gray-800 dark:bg-white dark:hover:bg-gray-100 dark:text-gray-900 text-white px-8 py-3 rounded-lg font-medium transition-all duration-300 shadow-sm hover:shadow-lg"
          >
            Start Free Trial
          </motion.button>
        </motion.div> */}
      </div>
    </section>
  )
}
