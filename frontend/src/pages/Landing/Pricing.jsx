// Pricing.jsx
import React from "react"
import { motion } from "framer-motion"
import { Check, Star } from "lucide-react"

export function Pricing() {
  
  const plans = [
    {
      name: "Starter",
      price: "$29",
      period: "/month",
      description: "Perfect for small websites and personal projects",
      features: [
        "Up to 3 websites",
        "24/7 monitoring",
        "Basic alerts",
        "SSL monitoring",
        "Performance tracking",
        "Email support"
      ],
      buttonText: "Start Free Trial",
      popular: false
    },
    {
      name: "Professional",
      price: "$79",
      period: "/month",
      description: "Ideal for growing businesses and agencies",
      features: [
        "Up to 15 websites",
        "Advanced monitoring",
        "Custom alerts",
        "API access",
        "Auto-fix features",
        "Priority support",
        "Advanced analytics",
        "Team collaboration"
      ],
      buttonText: "Start Free Trial",
      popular: true
    },
    {
      name: "Enterprise",
      price: "$199",
      period: "/month",
      description: "For large organizations with complex needs",
      features: [
        "Unlimited websites",
        "White-label solution",
        "Custom integrations",
        "SLA guarantee",
        "Dedicated support",
        "Advanced security",
        "Custom reporting",
        "Multiple team support"
      ],
      buttonText: "Contact Sales",
      popular: false
    }
  ]

  return (
    <section id="pricing" className="py-16 bg-white dark:bg-gray-950 relative overflow-hidden">
      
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

      <div className="relative z-10 max-w-7xl mx-auto px-4 lg:px-6">
        
        {/* Section Header - Reduced Size */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-3 tracking-tight">
            Simple, Transparent Pricing
          </h2>
          <p className="text-base md:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Choose the perfect plan for your needs. All plans include our core monitoring features with 30-day money-back guarantee.
          </p>
        </motion.div>

        {/* Pricing Cards - Optimized for Screen Fit */}
        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: "easeOut" }}
              viewport={{ once: true }}
              className="relative"
            >
              {/* Popular Badge - Smaller */}
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 z-20">
                  <div className="
                    px-3 py-1.5 bg-gradient-to-r from-blue-500 to-purple-600 text-white text-xs font-semibold rounded-full
                    flex items-center gap-1.5 shadow-lg
                  ">
                    <Star className="h-3 w-3" />
                    Most Popular
                  </div>
                </div>
              )}

              {/* Enhanced Apple Liquid Glass Card - 510px height with responsive scaling */}
              <div className={`
                relative p-6 rounded-[30px] h-[510px] w-full max-w-[380px] mx-auto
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
                overflow-hidden group
                ${plan.popular ? 'ring-1 ring-blue-500/50 hover:ring-blue-500/70' : ''}
              `}>
                {/* Glass Reflection Effect */}
                <div className="
                  absolute top-0 left-0 right-0 h-[50%] rounded-t-[30px]
                  bg-gradient-to-b from-white/20 to-transparent opacity-40 pointer-events-none
                  transition-opacity duration-500 group-hover:opacity-60
                " />
                
                <div className="relative z-10 h-full flex flex-col">
                  {/* Plan Header - Compact */}
                  <div className="text-center mb-5">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      {plan.name}
                    </h3>
                    <div className="flex items-baseline justify-center mb-2">
                      <span className="text-3xl font-bold text-gray-900 dark:text-white">
                        {plan.price}
                      </span>
                      <span className="text-gray-600 dark:text-gray-400 ml-1 text-sm">
                        {plan.period}
                      </span>
                    </div>
                    <p className="text-xs text-gray-600 dark:text-gray-400 leading-tight">
                      {plan.description}
                    </p>
                  </div>

                  {/* Features List - Compact Spacing */}
                  <div className="flex-1 mb-5">
                    <ul className="space-y-2.5">
                      {plan.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center gap-2.5">
                          <Check className="h-4 w-4 text-green-500 flex-shrink-0" />
                          <span className="text-xs text-gray-700 dark:text-gray-300">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA Button - Compact */}
                  <motion.button
                  onClick={() => {navigate('/login')
                setIsMobileMenuOpen(false)
              }} 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`
                      w-full py-2.5 px-5 rounded-2xl font-semibold text-sm transition-all duration-300 relative overflow-hidden
                      ${plan.popular 
                        ? 'bg-gradient-to-br from-white-500 to-gray-600 text-white shadow-lg hover:shadow-xl border border-white/40' 
                        : 'backdrop-blur-sm bg-gradient-to-br from-white-500 to-gray-600 text-gray-900 dark:text-white border dark:border-white/40 hover:bg-white/60 dark:hover:bg-gray-700/60'
                      }
                    `}
                  >
                    {plan.buttonText}
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA - Compact */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-center mt-8"
        >
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
            All plans include 24/7 monitoring, instant alerts, and automatic backups.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 text-xs text-gray-500 dark:text-gray-500">
            <span>✓ 30-day money-back guarantee</span>
            <span>✓ No setup fees</span>
            <span>✓ Cancel anytime</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
