'use client'

import { useEffect, useState } from 'react'

export function LiveClock() {
  const [time, setTime] = useState<string>('')

  useEffect(() => {
    const update = () => {
      setTime(
        new Date().toLocaleTimeString('en-GB', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        })
      )
    }
    update()
    const interval = setInterval(update, 1000)
    return () => clearInterval(interval)
  }, [])

  if (!time) return null

  return (
    <div className="px-4 py-2 rounded-lg bg-muted/50 text-center">
      <span className="text-xs text-muted-foreground">Local Time</span>
      <div className="text-sm font-mono font-medium tabular-nums">{time}</div>
    </div>
  )
}
