import { motion } from "framer-motion"
import { Github, Twitter, Linkedin, Mail, Heart } from "lucide-react"

export function Footer() {
  const footerSections = {
    Product: [
      { name: "Features", href: "#features" },
      { name: "How it Works", href: "#how-it-works" },
      { name: "Pricing", href: "#pricing" },
      { name: "Security", href: "#security" },
      { name: "Updates", href: "#updates" }
    ],
    Company: [
      { name: "About Us", href: "#about" },
      { name: "Blog", href: "#blog" },
      { name: "Careers", href: "#careers" },
      { name: "Contact", href: "#contact" },
      { name: "Press Kit", href: "#press" }
    ],
    Resources: [
      { name: "Documentation", href: "#docs" },
      { name: "Help Center", href: "#help" },
      { name: "Community", href: "#community" },
      { name: "API Reference", href: "#api" },
      { name: "Status Page", href: "#status" }
    ],
    Legal: [
      { name: "Privacy Policy", href: "#privacy" },
      { name: "Terms of Service", href: "#terms" },
      { name: "Cookie Policy", href: "#cookies" },
      { name: "Compliance", href: "#compliance" },
      { name: "GDPR", href: "#gdpr" }
    ]
  }

  const socialLinks = [
    { 
      name: "Twitter", 
      href: "https://twitter.com/autosite", 
      icon: Twitter,
      hoverColor: "hover:text-blue-500 dark:hover:text-blue-400"
    },
    { 
      name: "GitHub", 
      href: "https://github.com/autosite", 
      icon: Github,
      hoverColor: "hover:text-gray-900 dark:hover:text-white"
    },
    { 
      name: "LinkedIn", 
      href: "https://linkedin.com/company/autosite", 
      icon: Linkedin,
      hoverColor: "hover:text-blue-600 dark:hover:text-blue-400"
    },
    { 
      name: "Email", 
      href: "mailto:hello@autosite.com", 
      icon: Mail,
      hoverColor: "hover:text-green-600 dark:hover:text-green-400"
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  }

  return (
    <footer className="bg-white dark:bg-gray-950 border-t border-gray-100 dark:border-gray-800 relative overflow-hidden">
      
      {/* Same Background from Hero Section */}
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

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-16">
        
        {/* Main Footer Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-6 gap-12"
        >
          
          {/* Brand Section - Clean like Cluely */}
          <motion.div variants={itemVariants} className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-8 h-8 bg-gray-900 dark:bg-white rounded-lg flex items-center justify-center">
                <span className="text-white dark:text-gray-900 font-bold text-sm">A</span>
              </div>
              <span className="text-xl font-semibold text-gray-900 dark:text-white">
                AutoSite
              </span>
            </div>
            
            <p className="text-gray-600 dark:text-gray-400 mb-8 leading-relaxed max-w-sm">
              The digital guardian for your website. Protecting, monitoring, 
              and optimizing your online presence with advanced AI technology.
            </p>
            
            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => {
                const IconComponent = social.icon
                return (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className={`w-10 h-10 bg-white dark:bg-gray-800 rounded-lg flex items-center justify-center text-gray-600 dark:text-gray-400 ${social.hoverColor} transition-all duration-200 shadow-sm hover:shadow-md`}
                    aria-label={social.name}
                  >
                    <IconComponent className="h-5 w-5" />
                  </motion.a>
                )
              })}
            </div>
          </motion.div>

          {/* Navigation Links - Clean grid layout */}
          {Object.entries(footerSections).map(([category, links], categoryIndex) => (
            <motion.div
              key={category}
              variants={itemVariants}
              className="lg:col-span-1"
            >
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 tracking-wide uppercase">
                {category}
              </h3>
              <ul className="space-y-3">
                {links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <motion.a
                      href={link.href}
                      whileHover={{ x: 4 }}
                      className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors duration-200 text-sm"
                    >
                      {link.name}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        {/* Newsletter Signup - Optional but clean */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 pt-8 border-t border-gray-200 dark:border-gray-700"
        >
          <div className="max-w-md">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Stay Updated
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
              Get the latest updates on new features and security improvements.
            </p>
            <div className="flex gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-500 dark:focus:ring-gray-400 focus:border-transparent"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="relative flex items-center gap-2 
              px-6 py-1 text-base font-medium rounded-[22px] 
              bg-white 
              text-gray-900
              border border-blue-200/60
              shadow-[0_2px_16px_0_rgba(96,165,250,0.12)]
              transition-all duration-300
              before:absolute before:inset-0 before:rounded-[22px] before:bg-gradient-to-br before:from-blue-400/15 before:to-blue-600/10 before:pointer-events-none
              after:absolute after:top-1 after:left-1 after:right-1 after:h-3 after:rounded-t-[18px] after:bg-gradient-to-r after:from-white/70 after:to-white/20 after:pointer-events-none
              focus:outline-none focus:ring-2 focus:ring-blue-400/60
              overflow-hidden
              group"
              >
                Subscribe
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Bottom Bar - Clean and minimal */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-700 flex flex-col sm:flex-row justify-between items-center gap-4"
        >
          <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-500">
            <span>© 2024 AutoSite. All rights reserved.</span>
          </div>
          
          <div className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-500">
            <span>Built with</span>
            <Heart className="h-4 w-4 text-red-500 fill-current" />
            <span>for website security</span>
          </div>
        </motion.div>

      </div>
    </footer>
  )
}
