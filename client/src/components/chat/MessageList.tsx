import { useRef, useEffect, useCallback, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, Loader2 } from 'lucide-react'
import { MessageBubble, DateSeparator } from './MessageBubble'
import { MessageSkeleton } from '@/components/ui/Skeleton'
import { useChatStore } from '@/store/chatStore'
import { useAuthStore } from '@/store/authStore'
import { formatDate, shouldShowDateSeparator } from '@/utils/cn'

interface MessageListProps {
  onLoadMore: () => void
}

export function MessageList({ onLoadMore }: MessageListProps) {
  const { messages, hasMoreMessages, isLoadingMessages } = useChatStore()
  const { user } = useAuthStore()
  const bottomRef = useRef<HTMLDivElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const prevLengthRef = useRef(0)
  const isAtBottomRef = useRef(true)

  const scrollToBottom = useCallback((smooth = true) => {
    bottomRef.current?.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto' })
  }, [])

  // Auto-scroll when new messages arrive (only if already at bottom)
  useEffect(() => {
    const newMessages = messages.length > prevLengthRef.current
    if (newMessages && isAtBottomRef.current) {
      scrollToBottom(prevLengthRef.current === 0)
    }
    prevLengthRef.current = messages.length
  }, [messages, scrollToBottom])

  // Track scroll position for auto-scroll gate
  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const handleScroll = () => {
      isAtBottomRef.current =
        el.scrollHeight - el.scrollTop - el.clientHeight < 100
    }
    el.addEventListener('scroll', handleScroll, { passive: true })
    return () => el.removeEventListener('scroll', handleScroll)
  }, [])

  // Group messages for avatar / username visibility
  const groupedMessages = messages.map((msg, idx) => {
    const prev = messages[idx - 1]
    const next = messages[idx + 1]
    const isFirst = !prev || prev.username !== msg.username
    const isLast  = !next || next.username !== msg.username
    return { msg, isFirst, isLast }
  })

  return (
    <div className="relative min-h-0 flex-1 overflow-hidden">
      <div
        ref={containerRef}
        className="flex h-full flex-col overflow-y-auto px-3 py-4 sm:px-5"
      >
        {/* Load-older button */}
        {hasMoreMessages && (
          <div className="mb-4 flex justify-center">
            <button
              onClick={onLoadMore}
              disabled={isLoadingMessages}
              className="flex items-center gap-2 rounded-full bg-brand-500/10 px-4 py-1.5
                         text-xs text-brand-400 transition-all duration-150
                         hover:bg-brand-500/15 hover:text-brand-300
                         disabled:opacity-50"
            >
              {isLoadingMessages ? (
                <Loader2 className="h-3 w-3 animate-spin" />
              ) : (
                <ChevronDown className="h-3 w-3 rotate-180" />
              )}
              Load older messages
            </button>
          </div>
        )}

        {/* Content */}
        {isLoadingMessages && messages.length === 0 ? (
          <MessageSkeleton />
        ) : messages.length === 0 ? (
          <EmptyMessages />
        ) : (
          <div className="flex flex-col gap-0.5">
            {groupedMessages.map(({ msg, isFirst, isLast }, idx) => {
              const prev = messages[idx - 1]
              const showDate = shouldShowDateSeparator(msg.createdAt, prev?.createdAt)
              return (
                <div key={msg.id}>
                  {showDate && <DateSeparator date={formatDate(msg.createdAt)} />}
                  <div className={isLast ? 'mb-2' : 'mb-0.5'}>
                    <MessageBubble
                      message={msg}
                      isOwn={msg.username === user?.username}
                      showAvatar={isLast}
                      isFirst={isFirst}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        )}

        <div ref={bottomRef} className="h-px shrink-0" />
      </div>

      {/* Scroll-to-bottom FAB */}
      <ScrollToBottomButton onClick={() => scrollToBottom()} containerRef={containerRef} />
    </div>
  )
}

function EmptyMessages() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center py-16 text-center">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.35 }}
        className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-500/8"
      >
        <span className="text-3xl">💬</span>
      </motion.div>
      <p className="text-sm font-medium text-surface-200">No messages yet</p>
      <p className="mt-1 text-xs text-ink-300">Be the first to say something!</p>
    </div>
  )
}

function ScrollToBottomButton({
  onClick,
  containerRef,
}: {
  onClick: () => void
  containerRef: React.RefObject<HTMLDivElement>
}) {
  const { messages } = useChatStore()
  const [show, setShow] = useState(false)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const handleScroll = () => {
      setShow(el.scrollHeight - el.scrollTop - el.clientHeight > 200)
    }
    el.addEventListener('scroll', handleScroll, { passive: true })
    return () => el.removeEventListener('scroll', handleScroll)
  }, [containerRef, messages])

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.15 }}
          onClick={onClick}
          className="absolute bottom-4 right-4 flex h-8 w-8 items-center justify-center rounded-full
                     glass border border-white/10 text-ink-200 shadow-card
                     hover:border-white/20 hover:text-surface-100 transition-colors"
        >
          <ChevronDown className="h-4 w-4" />
        </motion.button>
      )}
    </AnimatePresence>
  )
}