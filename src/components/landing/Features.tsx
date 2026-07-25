'use client'

import { motion } from 'framer-motion'
import { Zap, Shield, LayoutDashboard, BarChart3 } from 'lucide-react'

const features = [
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Built on Next.js 15 with server components for blazing-fast performance and instant page loads.',
    gradient: 'from-yellow-500 to-orange-500',
    iconColor: 'text-yellow-400',
    glowColor: 'shadow-yellow-500/20',
  },
  {
    icon: Shield,
    title: 'Enterprise Secure',
    description: 'Rate limiting, input sanitization, CSRF protection, and encrypted auth keep your data safe.',
    gradient: 'from-green-500 to-emerald-500',
    iconColor: 'text-green-400',
    glowColor: 'shadow-green-500/20',
  },
  {
    icon: LayoutDashboard,
    title: 'Modern Dashboard',
    description: 'A beautiful admin dashboard inspired by Linear and Vercel, with real-time data and dark mode.',
    gradient: 'from-blue-500 to-cyan-500',
    iconColor: 'text-blue-400',
    glowColor: 'shadow-blue-500/20',
  },
  {
    icon: BarChart3,
    title: 'Analytics Ready',
    description: 'Built-in charts, CSV export, status tracking, and monthly analytics to understand your leads.',
    gradient: 'from-purple-500 to-pink-500',
    iconColor: 'text-purple-400',
    glowColor: 'shadow-purple-500/20',
  },
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

export function Features() {
  return (
    <section id="features" className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-blue-400 tracking-wider uppercase">Features</span>
          <h2 className="text-4xl sm:text-5xl font-bold mt-3 mb-4">
            Everything you need to
            <br />
            <span className="gradient-text">manage leads</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Powerful features designed to help you capture, track, and convert leads into customers.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={cardVariants}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className={`group relative p-8 rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm hover:border-border hover:shadow-xl ${feature.glowColor} transition-all duration-300`}
            >
              <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${feature.gradient} mb-5 shadow-lg`}>
                <feature.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
