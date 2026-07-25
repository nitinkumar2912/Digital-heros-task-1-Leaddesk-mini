const rateLimitMap = new Map<string, number>()

export function rateLimit(key: string, windowMs: number = 30000): boolean {
  const now = Date.now()
  const lastSubmission = rateLimitMap.get(key)

  if (lastSubmission && now - lastSubmission < windowMs) {
    return false
  }

  rateLimitMap.set(key, now)

  // Clean up old entries
  if (rateLimitMap.size > 1000) {
    const cutoff = now - windowMs
    for (const [k, v] of rateLimitMap.entries()) {
      if (v < cutoff) rateLimitMap.delete(k)
    }
  }

  return true
}
