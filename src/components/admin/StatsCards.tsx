'use client'

import { motion } from 'framer-motion'
import { Users, UserPlus, MessageSquare, CheckCircle2, TrendingUp } from 'lucide-react'
import type { DashboardStats } from '@/types'

const cardConfig = [
  {
    key: 'total' as const,
    label: 'Total Leads',
    icon: Users,
    gradient: 'from-blue-600 to-blue-500',
    textColor: 'text-blue-400',
    bgColor: 'bg-blue-500/10',
  },
  {
    key: 'new' as const,
    label: 'New Leads',
    icon: UserPlus,
    gradient: 'from-cyan-600 to-cyan-500',
    textColor: 'text-cyan-400',
    bgColor: 'bg-cyan-500/10',
  },
  {
    key: 'contacted' as const,
    label: 'Contacted',
    icon: MessageSquare,
    gradient: 'from-amber-600 to-amber-500',
    textColor: 'text-amber-400',
    bgColor: 'bg-amber-500/10',
  },
  {
    key: 'closed' as const,
    label: 'Closed',
    icon: CheckCircle2,
    gradient: 'from-emerald-600 to-emerald-500',
    textColor: 'text-emerald-400',
    bgColor: 'bg-emerald-500/10',
  },
]

export function StatsCards({ stats }: { stats: DashboardStats }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cardConfig.map((card, index) => (
        <motion.div
          key={card.key}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          whileHover={{ y: -2, transition: { duration: 0.2 } }}
          className="p-6 rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm hover:border-border/80 transition-all"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm text-muted-foreground">{card.label}</span>
            <div className={`p-2 rounded-lg ${card.bgColor}`}>
              <card.icon className={`w-4 h-4 ${card.textColor}`} />
            </div>
          </div>
          <div className="text-3xl font-bold mb-1">{stats[card.key]}</div>
          <div className="flex items-center gap-1 text-xs text-emerald-400">
            <TrendingUp className="w-3 h-3" />
            <span>All time</span>
          </div>
        </motion.div>
      ))}
    </div>
  )
}
