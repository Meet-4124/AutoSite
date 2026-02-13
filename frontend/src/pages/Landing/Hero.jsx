import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { useNavigate } from "react-router-dom"

export function Hero() {
  const navigate = useNavigate()
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gray-50 dark:bg-gray-950">
      {/* Subtle Background Elements */}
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

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Headline - Left-aligned with subtle underline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-left mb-4 sm:mb-6"
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-gray-900 dark:text-white tracking-tight leading-tight relative">
            <span className="block">Make Your Website</span>
            <span className="block text-gray-700 dark:text-gray-300">Alive</span>
            {/* Subtle underline */}
            <div className="absolute bottom-0 left-0 w-20 sm:w-24 md:w-28 lg:w-32 h-0.5 bg-gradient-to-r from-gray-300/60 to-transparent dark:from-gray-600/60 mt-2"></div>
          </h1>
        </motion.div>

        {/* Subtitle - Left-aligned */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-left text-base sm:text-lg md:text-xl text-gray-600 dark:text-gray-400 mb-8 sm:mb-10 md:mb-12 max-w-full sm:max-w-xl md:max-w-2xl leading-relaxed"
        >
          AutoSite monitors your website 24/7, automatically fixes issues, 
          and keeps everything running smoothly without you having to worry.
        </motion.p>

        {/* CTA Button - Apple Blue Glass with White Background */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="flex flex-col items-start gap-4" 
        >
          <motion.button
          onClick={() => {navigate('/login')
                setIsMobileMenuOpen(false)
              }} 
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0 6px 24px 0 rgba(60, 130, 230, 0.35)" 
            }}
            whileTap={{ scale: 0.95 }}
            className="
              relative flex items-center gap-2 
              px-6 py-3 sm:px-7 sm:py-3.5 md:px-8 md:py-4 text-sm sm:text-base font-medium rounded-[22px] 
              bg-white 
              text-gray-700
              border border-blue-200/60
              shadow-[0_2px_16px_0_rgba(96,165,250,0.12)]
              transition-all duration-300
              before:absolute before:inset-0 before:rounded-[22px] before:bg-gradient-to-br before:from-blue-400/15 before:to-blue-600/10 before:pointer-events-none
              after:absolute after:top-1 after:left-1 after:right-1 after:h-4 sm:after:h-5 after:rounded-t-[18px] after:bg-gradient-to-r after:from-white/70 after:to-white/20 after:pointer-events-none
              focus:outline-none focus:ring-2 focus:ring-blue-400/60
              overflow-hidden
              group
              min-h-[44px]
            "
          >
            <span className="relative z-10 flex items-center gap-1.5 sm:gap-2">
              Get Started for Free
              <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 group-hover:translate-x-1 transition-transform duration-200" />
            </span>
          </motion.button>
        </motion.div>

      </div>
    </section>
  )
}
