import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getAvatarColor(username: string): string {
  const colors = [
    'from-brand-600 to-brand-400',
    'from-purple-600 to-pink-500',
    'from-emerald-600 to-teal-400',
    'from-amber-500 to-orange-400',
    'from-rose-600 to-pink-400',
    'from-cyan-600 to-sky-400',
    'from-violet-600 to-purple-400',
    'from-lime-600 to-green-400',
  ]
  let hash = 0
  for (let i = 0; i < username.length; i++) {
    hash = username.charCodeAt(i) + ((hash << 5) - hash)
  }
  return colors[Math.abs(hash) % colors.length]
}

export function getInitials(username: string): string {
  return username.slice(0, 2).toUpperCase()
}

export function formatTime(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

/** Returns midnight (00:00:00.000) of the given date in local time */
function toMidnight(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

export function formatDate(dateString: string): string {
  const msgMidnight   = toMidnight(new Date(dateString))
  const todayMidnight = toMidnight(new Date())

  // Difference in whole calendar days
  const diffDays = Math.round(
    (todayMidnight.getTime() - msgMidnight.getTime()) / (1000 * 60 * 60 * 24)
  )

  if (diffDays === 0) return 'Today'
  if (diffDays === 1) return 'Older'

  return msgMidnight.toLocaleDateString([], { month: 'short', day: 'numeric', year: diffDays > 365 ? 'numeric' : undefined })
}

export function shouldShowDateSeparator(
  current: string,
  previous?: string
): boolean {
  if (!previous) return true

  // Compare calendar dates, not timestamps
  const a = toMidnight(new Date(current))
  const b = toMidnight(new Date(previous))
  return a.getTime() !== b.getTime()
}