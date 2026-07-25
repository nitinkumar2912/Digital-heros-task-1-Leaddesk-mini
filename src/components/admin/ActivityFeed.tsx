'use client'

import { StatusBadge } from '@/components/admin/StatusBadge'
import { relativeTime } from '@/lib/utils'
import { UserPlus } from 'lucide-react'
import type { Lead } from '@/types'

interface ActivityFeedProps {
  leads: Pick<Lead, 'id' | 'name' | 'email' | 'status' | 'createdAt'>[]
}

export function ActivityFeed({ leads }: ActivityFeedProps) {
  return (
    <div className="p-6 rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm">
      <h3 className="text-lg font-semibold mb-1">Recent Activity</h3>
      <p className="text-sm text-muted-foreground mb-6">Latest lead submissions</p>

      {leads.length === 0 ? (
        <div className="text-center py-8 text-sm text-muted-foreground">
          No recent activity
        </div>
      ) : (
        <div className="space-y-4">
          {leads.map((lead) => (
            <div
              key={lead.id}
              className="flex items-start gap-3 p-3 rounded-xl hover:bg-accent/50 transition-colors"
            >
              <div className="p-2 rounded-lg bg-blue-500/10 shrink-0 mt-0.5">
                <UserPlus className="w-4 h-4 text-blue-400" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-medium text-sm truncate">{lead.name}</span>
                  <StatusBadge status={lead.status} />
                </div>
                <p className="text-xs text-muted-foreground truncate">{lead.email}</p>
              </div>
              <span className="text-xs text-muted-foreground shrink-0">
                {relativeTime(lead.createdAt)}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
