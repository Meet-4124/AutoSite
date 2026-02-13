// HeroValuationSection.jsx
import React, { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
// import { Apple, Windows } from "lucide-react"
import { useNavigate } from "react-router-dom"

export function HeroValuationSection() {
  const [activeTextIndex, setActiveTextIndex] = useState(0)
  const navigate = useNavigate()
  
  const middleTexts = [
    "Broken Links.",
    "Fake Content.",
    "Hacks.",
    "Performance drops.",
    "Everything."
  ]

  // Rotate through texts every 2.5 seconds for smoother experience
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTextIndex((prev) => (prev + 1) % middleTexts.length)
    }, 2500)

    return () => clearInterval(interval)
  }, [])

  return (
    <section 
      id="hero-valuation" 
      className="h-screen flex items-start justify-center bg-white dark:bg-gray-950 relative overflow-hidden px-4 pt-8 pb-8"
      style={{ fontFamily: "'Host Grotesk', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" }}
    >
      
      {/* Same Background from Features Section */}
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
          className="absolute top-1/4 right-1/4 w-96 h-96 bg-gradient-to-br from-blue-100/30 to-purple-100/30 dark:from-blue-900/20 dark:to-purple-900/20 rounded-full blur-3xl"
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
          className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-gradient-to-br from-gray-100/40 to-blue-100/40 dark:from-gray-800/30 dark:to-blue-800/30 rounded-full blur-3xl"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full mt-8">
        
        {/* Main Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-left"
        >
          
          {/* Header - Minimized top space */}
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
            viewport={{ once: true }}
            className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white mb-12"
          >
            It's time to make your Site Alive
          </motion.h3>

          {/* Typography Display - Slightly Bigger Text with Subtle Animation */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            viewport={{ once: true }}
            className="mb-20 leading-tight space-y-4"
          >
            {/* Line 1: "Broken Links." + "Fake Content." */}
            <div className="flex items-baseline flex-wrap gap-4">
              <motion.span
                animate={{
                  opacity: activeTextIndex === 0 ? 1 : 0.7,
                  y: activeTextIndex === 0 ? 0 : 3,
                  scale: activeTextIndex === 0 ? 1.02 : 1,
                }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
                className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-gray-900 dark:text-white"
              >
                Broken Links.
              </motion.span>
              <motion.span
                animate={{
                  opacity: activeTextIndex === 1 ? 1 : 0.7,
                  y: activeTextIndex === 1 ? 0 : 3,
                  scale: activeTextIndex === 1 ? 1.02 : 1,
                }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
                className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-gray-900 dark:text-white"
              >
                Fake Content.
              </motion.span>
            </div>

            {/* Line 2: "Hacks." + "Performance drops." */}
            <div className="flex items-baseline flex-wrap gap-4">
              <motion.span
                animate={{
                  opacity: activeTextIndex === 2 ? 1 : 0.7,
                  y: activeTextIndex === 2 ? 0 : 3,
                  scale: activeTextIndex === 2 ? 1.02 : 1,
                }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
                className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-gray-900 dark:text-white"
              >
                Hacks.
              </motion.span>
              <motion.span
                animate={{
                  opacity: activeTextIndex === 3 ? 1 : 0.7,
                  y: activeTextIndex === 3 ? 0 : 3,
                  scale: activeTextIndex === 3 ? 1.02 : 1,
                }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
                className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-gray-900 dark:text-white"
              >
                Performance drops.
              </motion.span>
            </div>

            {/* Line 3: "Everything." */}
            <div className="flex items-baseline">
              <motion.span
                animate={{
                  opacity: activeTextIndex === 4 ? 1 : 0.7,
                  y: activeTextIndex === 4 ? 0 : 3,
                  scale: activeTextIndex === 4 ? 1.02 : 1,
                }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
                className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-gray-900 dark:text-white"
              >
                Everything.
              </motion.span>
            </div>
          </motion.div>

          {/* Buttons - Matching Hero Section Style */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row gap-4 mb-4"
          >
            {/* Primary Button - Matching Hero "Get Started for Free" Style */}
            <motion.button
            onClick={() => {navigate('/login')
                setIsMobileMenuOpen(false)
              }} 
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 20px 25px -5px rgba(60, 130, 230, 0.35), 0 10px 10px -5px rgba(60, 130, 230, 0.35)"
              }}
              whileTap={{ scale: 0.95 }}
              className="
               relative flex items-center gap-2 
              px-8 py-4 text-base font-medium rounded-[22px] 
              bg-white 
              text-gray-700
              border border-blue-200/60
              shadow-[0_2px_16px_0_rgba(96,165,250,0.12)]
              transition-all duration-300
              before:absolute before:inset-0 before:rounded-[22px] before:bg-gradient-to-br before:from-blue-400/15 before:to-blue-600/10 before:pointer-events-none
              after:absolute after:top-1 after:left-1 after:right-1 after:h-5 after:rounded-t-[18px] after:bg-gradient-to-r after:from-white/70 after:to-white/20 after:pointer-events-none
              focus:outline-none focus:ring-2 focus:ring-blue-400/60
              overflow-hidden
              group
              "
            >
              {/* <Apple className="h-5 w-5" /> */}
              <span>Start Monitoring Free</span>
            </motion.button>

            {/* Secondary Button - Same Hero Style */}
            <motion.button
            onClick={() => {navigate('/login')
                setIsMobileMenuOpen(false)
              }} 
            
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 20px 25px -5px rgba(60, 130, 230, 0.35), 0 10px 10px -5px rgba(60, 130, 230, 0.35)"
              }}
              whileTap={{ scale: 0.95 }}
              className="
                relative flex items-center gap-2 
              px-8 py-4 text-base font-medium rounded-[22px] 
              bg-black 
              text-white-700
              border border-blue-200/60
              shadow-[0_2px_16px_0_rgba(96,165,250,0.12)]
              transition-all duration-300
              before:absolute before:inset-0 before:rounded-[22px] before:bg-gradient-to-br before:from-blue-400/15 before:to-blue-600/10 before:pointer-events-none
              after:absolute after:top-1 after:left-1 after:right-1 after:h-5 after:rounded-t-[18px] after:bg-gradient-to-r after:from-gray/30 after:to-white/9 after:pointer-events-none
              focus:outline-none focus:ring-2 focus:ring-blue-400/60
              overflow-hidden
              group
              "
            >
              {/* <Windows className="h-5 w-5" /> */}
              <span>Book a Demo</span>
            </motion.button>
          </motion.div>
        </motion.div>

      </div>
    </section>
  )
}
