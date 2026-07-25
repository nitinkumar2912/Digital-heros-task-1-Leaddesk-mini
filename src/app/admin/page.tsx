'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { StatsCards } from '@/components/admin/StatsCards'
import { MonthlyChart, StatusPieChart } from '@/components/admin/Charts'
import { ActivityFeed } from '@/components/admin/ActivityFeed'
import { StatsSkeleton } from '@/components/shared/LoadingSkeleton'
import { Skeleton } from '@/components/shared/LoadingSkeleton'
import type { DashboardStats, MonthlyData, StatusData, Lead } from '@/types'
import { Command } from 'lucide-react'

interface StatsResponse {
  stats: DashboardStats
  monthlyData: MonthlyData[]
  statusData: StatusData[]
  recentLeads: Pick<Lead, 'id' | 'name' | 'email' | 'status' | 'createdAt'>[]
}

export default function AdminDashboard() {
  const [data, setData] = useState<StatsResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchStats() {
      try {
        const res = await fetch('/api/leads/stats')
        const result = await res.json()
        if (result.success) {
          setData(result.data)
        } else {
          setError(result.error)
        }
      } catch {
        setError('Failed to load dashboard data')
      } finally {
        setLoading(false)
      }
    }
    fetchStats()
  }, [])

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Welcome back! Here&apos;s an overview of your leads.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground bg-muted/50 px-3 py-2 rounded-lg">
          <Command className="w-3 h-3" />
          <span>Press <kbd className="px-1.5 py-0.5 rounded bg-background border border-border font-mono">⌘K</kbd> for commands</span>
        </div>
      </motion.div>

      {/* Stats */}
      {loading ? (
        <StatsSkeleton />
      ) : error ? (
        <div className="p-6 rounded-2xl border border-red-500/20 bg-red-500/5 text-red-400 text-sm">
          {error}
        </div>
      ) : data ? (
        <>
          <StatsCards stats={data.stats} />

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <MonthlyChart data={data.monthlyData} />
            <StatusPieChart data={data.statusData} />
          </div>

          {/* Activity Feed */}
          <ActivityFeed leads={data.recentLeads} />
        </>
      ) : null}
    </div>
  )
}
