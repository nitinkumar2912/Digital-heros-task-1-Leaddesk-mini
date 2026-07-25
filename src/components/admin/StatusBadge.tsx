import { cn } from '@/lib/utils'

type Status = 'NEW' | 'CONTACTED' | 'CLOSED'

const statusConfig: Record<Status, { label: string; className: string }> = {
  NEW: {
    label: 'New',
    className: 'bg-blue-500/15 text-blue-400 border-blue-500/25',
  },
  CONTACTED: {
    label: 'Contacted',
    className: 'bg-amber-500/15 text-amber-400 border-amber-500/25',
  },
  CLOSED: {
    label: 'Closed',
    className: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/25',
  },
}

export function StatusBadge({ status }: { status: Status }) {
  const config = statusConfig[status]

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border',
        config.className
      )}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current" />
      {config.label}
    </span>
  )
}
