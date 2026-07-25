'use client'

import { useEffect, useState, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Search, Command } from 'lucide-react'
import { cn } from '@/lib/utils'

interface CommandItem {
  id: string
  label: string
  action: () => void
  shortcut?: string
}

export function CommandPalette() {
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState('')
  const router = useRouter()

  const items: CommandItem[] = [
    { id: 'dashboard', label: 'Go to Dashboard', action: () => router.push('/admin'), shortcut: 'D' },
    { id: 'leads', label: 'Go to Leads', action: () => router.push('/admin/leads'), shortcut: 'L' },
    { id: 'home', label: 'Go to Home Page', action: () => router.push('/') },
    { id: 'export', label: 'Export Leads CSV', action: () => window.open('/api/leads/export', '_blank') },
  ]

  const filtered = items.filter((item) =>
    item.label.toLowerCase().includes(search.toLowerCase())
  )

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
      e.preventDefault()
      setOpen((prev) => !prev)
    }
    if (e.key === 'Escape') setOpen(false)
  }, [])

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyDown])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={() => setOpen(false)}
      />
      <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-full max-w-lg">
        <motion.div
          initial={{ opacity: 0, y: -20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.15 }}
          className="mx-4 rounded-2xl border border-border bg-card shadow-2xl overflow-hidden"
        >
          <div className="flex items-center gap-3 px-4 border-b border-border">
            <Search className="w-5 h-5 text-muted-foreground shrink-0" />
            <input
              autoFocus
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Type a command..."
              className="w-full py-4 bg-transparent outline-none text-sm"
            />
            <kbd className="hidden sm:flex items-center gap-1 px-2 py-1 rounded bg-muted text-xs text-muted-foreground shrink-0">
              <Command className="w-3 h-3" />K
            </kbd>
          </div>
          <div className="max-h-64 overflow-y-auto p-2">
            {filtered.length === 0 ? (
              <div className="py-8 text-center text-sm text-muted-foreground">
                No results found.
              </div>
            ) : (
              filtered.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    item.action()
                    setOpen(false)
                    setSearch('')
                  }}
                  className={cn(
                    'w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm',
                    'hover:bg-accent transition-colors text-left'
                  )}
                >
                  <span>{item.label}</span>
                  {item.shortcut && (
                    <kbd className="px-2 py-0.5 rounded bg-muted text-xs text-muted-foreground">
                      {item.shortcut}
                    </kbd>
                  )}
                </button>
              ))
            )}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
