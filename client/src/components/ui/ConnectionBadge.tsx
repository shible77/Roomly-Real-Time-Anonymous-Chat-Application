import { motion } from 'framer-motion'
import { cn } from '@/utils/cn'
import type { ConnectionStatus } from '@/types'

interface ConnectionBadgeProps {
  status: ConnectionStatus
}

const statusConfig = {
  connected: { label: 'Live', color: 'bg-green-500', ring: 'bg-green-400' },
  connecting: { label: 'Connecting', color: 'bg-amber-500', ring: 'bg-amber-400' },
  disconnected: { label: 'Offline', color: 'bg-ink-300', ring: 'bg-ink-200' },
  error: { label: 'Error', color: 'bg-red-500', ring: 'bg-red-400' },
}

export function ConnectionBadge({ status }: ConnectionBadgeProps) {
  const { label, color, ring } = statusConfig[status]
  const isConnected = status === 'connected'

  return (
    <div className="flex items-center gap-1.5 text-xs text-ink-200">
      <div className="relative w-2 h-2">
        <div className={cn('w-2 h-2 rounded-full', color)} />
        {isConnected && (
          <motion.div
            className={cn('absolute inset-0 rounded-full', ring)}
            animate={{ scale: [1, 2], opacity: [0.5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        )}
      </div>
      <span>{label}</span>
    </div>
  )
}
