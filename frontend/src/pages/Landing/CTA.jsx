import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRight, CheckCircle2 } from "lucide-react"
import CountUp from 'react-countup'
import { useState } from 'react'
import { useNavigate } from "react-router-dom"

export function CTA() {
  const [startCounter, setStartCounter] = useState(false)
  const navigate = useNavigate()
  return (
    <section className="py-24 bg-white dark:bg-gray-950 relative overflow-hidden">
      {/* Subtle Background Elements - Very minimal like Cluely */}
      <div className="absolute inset-0">
        <motion.div
          animate={{ 
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ 
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-1/4 right-1/4 w-96 h-96 bg-gradient-to-br from-gray-100/50 to-blue-100/50 dark:from-gray-800/30 dark:to-blue-800/30 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.4, 0.2]
          }}
          transition={{ 
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
          className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-gradient-to-br from-gray-100/40 to-purple-100/40 dark:from-gray-800/20 dark:to-purple-800/20 rounded-full blur-3xl"
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center">
        
        {/* Main CTA Content - Clean and focused like Cluely */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6 tracking-tight leading-tight">
            Ready to Protect
            <br />
            Your Website?
          </h2>
          
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed mb-8">
            Join thousands of website owners who trust AutoSite to monitor, 
            protect, and optimize their online presence automatically.
          </p>
        </motion.div>

        {/* Primary CTA Button - Hero Section Style */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          viewport={{ once: true }}
          className="mb-12 flex justify-center"
        >
          <motion.button
          onClick={() => {navigate('/login')
                setIsMobileMenuOpen(false)
              }} 
            whileHover={{
              scale: 1.05,
              boxShadow: "0 20px 25px -5px rgba(60, 130, 230, 0.35), 0 10px 10px -5px rgba(60, 130, 230, 0.35)"
            }}
            whileTap={{ scale: 0.95 }}
            className="relative flex items-center gap-2 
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
              group"
          >
            <span className="flex items-center gap-3">
              Start Free Trial
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-200" />
            </span>
          </motion.button>
        </motion.div>

        {/* Trust Indicators - Minimal and clean */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="text-sm text-gray-500 dark:text-gray-500 mb-6">
            No credit card required • 14-day free trial • Cancel anytime
          </p>
          
          {/* Feature highlights */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 lg:gap-8">
            {[
              "99.9% Uptime Guarantee",
              "24/7 Monitoring",
              "Instant Setup"
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-center gap-2"
              >
                <CheckCircle2 className="h-4 w-4 text-green-500" />
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {feature}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Social Proof with Scroll-Triggered CountUp */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ 
            opacity: 1, 
            y: 0,
            transition: {
              duration: 0.8,
              delay: 0.8,
              ease: "easeOut",
              onComplete: () => setStartCounter(true) // Trigger counter when animation completes
            }
          }}
          viewport={{ once: true }}
          className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-8 border border-gray-100 dark:border-gray-800"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {[
              {
                number: 1000,
                suffix: "+",
                label: "Websites Protected",
                description: "Growing daily"
              },
              {
                number: 99.9,
                suffix: "%",
                label: "Uptime Achieved",
                description: "Last 12 months"
              },
              {
                number: 24,
                suffix: "/7",
                label: "Monitoring Active", 
                description: "Never sleeps"
              }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1 + index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white mb-1">
                  {startCounter ? (
                    <CountUp
                      start={0}
                      end={stat.number}
                      duration={2.5}
                      delay={index * 0.2} // Stagger the animations
                      decimals={stat.number % 1 !== 0 ? 1 : 0}
                      useEasing={true}
                      separator=","
                    />
                  ) : (
                    "0"
                  )}
                  {stat.suffix}
                </div>
                <div className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  {stat.label}
                </div>
                <div className="text-xs text-gray-500 dark:text-gray-500">
                  {stat.description}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Secondary CTA - Subtle alternative */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          viewport={{ once: true }}
          className="mt-8"
        >
          <p className="text-sm text-gray-500 dark:text-gray-500">
            Need more information?{" "}
            <motion.a
              href="#contact"
              whileHover={{ y: -1 }}
              className="text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white font-medium underline underline-offset-2 transition-colors duration-200"
            >
              Schedule a demo
            </motion.a>
          </p>
        </motion.div>

      </div>
    </section>
  )
}
