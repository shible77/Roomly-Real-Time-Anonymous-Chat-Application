import { motion } from 'framer-motion'
import { Avatar } from '@/components/ui/Avatar'
import { cn, formatTime } from '@/utils/cn'
import type { Message } from '@/types'

interface MessageBubbleProps {
  message: Message
  isOwn: boolean
  showAvatar: boolean
  isFirst: boolean
}

export function MessageBubble({ message, isOwn, showAvatar, isFirst }: MessageBubbleProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 6, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
      className={cn('flex items-end gap-2', isOwn ? 'flex-row-reverse' : 'flex-row')}
    >
      {/* Avatar slot */}
      <div className="h-6 w-6 shrink-0">
        {showAvatar && !isOwn && <Avatar username={message.username} size="xs" />}
      </div>

      {/*
        This wrapper must carry the max-width, NOT the bubble.
        min-w-0 prevents flex children from overflowing.
        For own messages: items-end pushes everything to the right edge of this box.
      */}
      <div className={cn(
        'flex min-w-0 max-w-[78%] flex-col gap-0.5 sm:max-w-[68%]',
        isOwn ? 'items-end' : 'items-start'
      )}>
        {isFirst && !isOwn && (
          <span className="ml-1 text-[11px] font-medium text-ink-300">
            {message.username}
          </span>
        )}

        {/*
          Timestamp + bubble row.
          flex-row-reverse for own messages so timestamp sits to the left of the bubble,
          but the bubble itself is flush to the right edge.
        */}
        <div className={cn(
          'flex w-full items-end gap-1.5',
          isOwn ? 'flex-row-reverse' : 'flex-row'
        )}>
          <div className={cn(
            'min-w-0 rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed',
            isOwn
              ? 'bg-gradient-brand text-white rounded-br-sm'
              : 'bg-surface-800 text-surface-100 rounded-bl-sm'
          )}>
            <p className="break-words whitespace-pre-wrap">{message.content}</p>
          </div>

          <span className="mb-1 shrink-0 text-[10px] text-ink-500">
            {formatTime(message.createdAt)}
          </span>
        </div>
      </div>
    </motion.div>
  )
}

export function DateSeparator({ date }: { date: string }) {
  return (
    <div className="my-4 flex items-center gap-3">
      <div className="h-px flex-1 bg-white/[0.05]" />
      <span className="px-2 text-[10px] font-medium text-ink-400">{date}</span>
      <div className="h-px flex-1 bg-white/[0.05]" />
    </div>
  )
}