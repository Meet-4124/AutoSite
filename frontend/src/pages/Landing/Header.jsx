import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Sun, Moon, Menu, X } from "lucide-react"
import { useTheme } from "@/pages/Landing/theme-provider"
import { useNavigate } from "react-router-dom"

export function Header() {
  const { theme, setTheme } = useTheme()
  const navigate = useNavigate()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Close mobile menu on resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMobileMenuOpen(false)
      }
    }
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 dark:bg-gray-950/95 backdrop-blur-sm border-b border-gray-200 dark:border-gray-800"
            : "bg-white dark:bg-gray-950"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16">
            
            {/* Left Side - AutoSite Logo */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="flex items-center space-x-2 sm:space-x-3 cursor-pointer"
            >
              <div className="w-7 h-7 sm:w-8 sm:h-8 bg-black dark:bg-white rounded-lg flex items-center justify-center">
                <span className="text-white dark:text-black font-bold text-xs sm:text-sm">A</span>
              </div>
              <span className="text-base sm:text-lg font-semibold text-black dark:text-white">
                AutoSite
              </span>
            </motion.div>

            {/* Desktop Navigation - Hidden on mobile */}
            <div className="hidden md:flex items-center space-x-3 lg:space-x-4">
              
              {/* Theme Toggle Button
              // <motion.div
              //   whileHover={{ scale: 1.1 }}
              //   whileTap={{ scale: 0.95 }}
              // >
              //   <Button
              //     variant="ghost"
              //     size="icon"
              //     onClick={() => setTheme(theme === "light" ? "dark" : "light")}
              //     className="w-8 h-8 lg:w-9 lg:h-9 text-black dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              //   >
              //     {theme === "light" ? (
              //       <Moon className="h-3.5 w-3.5 lg:h-4 lg:w-4" />
              //     ) : (
              //       <Sun className="h-3.5 w-3.5 lg:h-4 lg:w-4" />
              //     )}
              //     <span className="sr-only">Toggle theme</span>
              //   </Button>
              // </motion.div> */}

              {/* Contact Us Link */}
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05, y: -1 }}
                whileTap={{ scale: 0.98 }}
                className="text-xs lg:text-sm font-medium text-black dark:text-white hover:text-gray-700 dark:hover:text-gray-300 transition-colors px-2"
              >
                Contact Us
              </motion.a>

              {/* Sign In Button */}
              <motion.button
              onClick={() => {navigate('/login')
                setIsMobileMenuOpen(false)
              }} 
                whileHover={{ 
                  scale: 1.05, 
                  boxShadow: "0 0 20px rgba(0, 0, 0, 0.3)" 
                }}
                whileTap={{ scale: 0.95 }}
                className="relative flex items-center gap-2 
                px-3 lg:px-5 py-1 text-xs lg:text-base font-medium rounded-[22px] 
                bg-white 
                text-gray-700
                border border-blue-200/60
                shadow-[0_2px_16px_0_rgba(96,165,250,0.12)]
                transition-all duration-300
                before:absolute before:inset-0 before:rounded-[22px] before:bg-gradient-to-br before:from-blue-400/15 before:to-blue-600/10 before:pointer-events-none
                after:absolute after:top-1 after:left-1 after:right-1 after:h-2 after:rounded-t-[18px] after:bg-gradient-to-r after:from-white/70 after:to-white/20 after:pointer-events-none
                focus:outline-none focus:ring-2 focus:ring-blue-400/60
                overflow-hidden
                group"
                style={{
                  boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.1), 0 1px 3px rgba(0, 0, 0, 0.2)"
                }}
              >
                Sign In
              </motion.button>

              {/* Register Button */}
              <motion.button
              onClick={() => {navigate('/register')
                setIsMobileMenuOpen(false)
              }}
                whileHover={{ 
                  scale: 1.05, 
                  boxShadow: "0 0 20px rgba(0, 0, 0, 0.3)" 
                }}
                whileTap={{ scale: 0.95 }}
                className="relative flex items-center gap-2 
                px-3 lg:px-5 py-1 text-xs lg:text-base font-medium rounded-[22px] 
                bg-white 
                text-gray-700
                border border-blue-200/60
                shadow-[0_2px_16px_0_rgba(96,165,250,0.12)]
                transition-all duration-300
                before:absolute before:inset-0 before:rounded-[22px] before:bg-gradient-to-br before:from-blue-400/15 before:to-blue-600/10 before:pointer-events-none
                after:absolute after:top-1 after:left-1 after:right-1 after:h-2 after:rounded-t-[18px] after:bg-gradient-to-r after:from-white/70 after:to-white/20 after:pointer-events-none
                focus:outline-none focus:ring-2 focus:ring-blue-400/60
                overflow-hidden
                group"
                style={{
                  boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.1), 0 1px 3px rgba(0, 0, 0, 0.2)"
                }}
              >
                Register
              </motion.button>
            </div>

            {/* Mobile Right Side - Theme Toggle + Menu Button */}
            <div className="flex items-center space-x-2 md:hidden">
              {/* Theme Toggle for Mobile */}
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setTheme(theme === "light" ? "dark" : "light")}
                  className="w-8 h-8 text-black dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                >
                  {theme === "light" ? (
                    <Moon className="h-4 w-4" />
                  ) : (
                    <Sun className="h-4 w-4" />
                  )}
                  <span className="sr-only">Toggle theme</span>
                </Button>
              </motion.div>

              {/* Mobile Menu Button */}
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  className="w-8 h-8 text-black dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                >
                  {isMobileMenuOpen ? (
                    <X className="h-4 w-4" />
                  ) : (
                    <Menu className="h-4 w-4" />
                  )}
                  <span className="sr-only">Toggle menu</span>
                </Button>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
          className={`fixed top-14 sm:top-16 left-0 right-0 z-40 md:hidden ${
            isScrolled
              ? "bg-white/95 dark:bg-gray-950/95 backdrop-blur-sm border-b border-gray-200 dark:border-gray-800"
              : "bg-white dark:bg-gray-950 border-b border-gray-200 dark:border-gray-800"
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 space-y-4">
            
            {/* Contact Us Link */}
            <motion.a
              href="#contact"
              onClick={() => setIsMobileMenuOpen(false)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="block text-center py-2 text-sm font-medium text-black dark:text-white hover:text-gray-700 dark:hover:text-gray-300 transition-colors"
            >
              Contact Us
            </motion.a>

            {/* Mobile Buttons */}
            <div className="flex flex-col space-y-3 items-center">
              {/* Sign In Button */}
              <motion.button
                onClick={() => setIsMobileMenuOpen(false)}
                whileHover={{ 
                  scale: 1.02, 
                  boxShadow: "0 0 15px rgba(0, 0, 0, 0.2)" 
                }}
                whileTap={{ scale: 0.98 }}
                className="relative flex items-center justify-center
                w-32 py-2 text-sm font-medium rounded-[22px] 
                bg-white 
                text-gray-700
                border border-blue-200/60
                shadow-[0_2px_16px_0_rgba(96,165,250,0.12)]
                transition-all duration-300
                before:absolute before:inset-0 before:rounded-[22px] before:bg-gradient-to-br before:from-blue-400/15 before:to-blue-600/10 before:pointer-events-none
                after:absolute after:top-1 after:left-1 after:right-1 after:h-2 after:rounded-t-[18px] after:bg-gradient-to-r after:from-white/70 after:to-white/20 after:pointer-events-none
                focus:outline-none focus:ring-2 focus:ring-blue-400/60
                overflow-hidden"
                style={{
                  boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.1), 0 1px 3px rgba(0, 0, 0, 0.2)"
                }}
              >
                Sign In
              </motion.button>

              {/* Register Button */}
              <motion.button
                onClick={() => setIsMobileMenuOpen(false)}
                whileHover={{ 
                  scale: 1.02, 
                  boxShadow: "0 0 15px rgba(0, 0, 0, 0.2)" 
                }}
                whileTap={{ scale: 0.98 }}
                className="relative flex items-center justify-center
                w-32 py-2 text-sm font-medium rounded-[22px] 
                bg-white 
                text-gray-700
                border border-blue-200/60
                shadow-[0_2px_16px_0_rgba(96,165,250,0.12)]
                transition-all duration-300
                before:absolute before:inset-0 before:rounded-[22px] before:bg-gradient-to-br before:from-blue-400/15 before:to-blue-600/10 before:pointer-events-none
                after:absolute after:top-1 after:left-1 after:right-1 after:h-2 after:rounded-t-[18px] after:bg-gradient-to-r after:from-white/70 after:to-white/20 after:pointer-events-none
                focus:outline-none focus:ring-2 focus:ring-blue-400/60
                overflow-hidden"
                style={{
                  boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.1), 0 1px 3px rgba(0, 0, 0, 0.2)"
                }}
              >
                Register
              </motion.button>
            </div>
          </div>
        </motion.div>
      )}
    </>
  )
}
