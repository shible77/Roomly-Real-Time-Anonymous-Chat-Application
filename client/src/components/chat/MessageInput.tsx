import { useState, useRef, useCallback } from 'react'
import { motion } from 'framer-motion'
import { Send } from 'lucide-react'
import { cn } from '@/utils/cn'

interface MessageInputProps {
  onSend: (content: string) => Promise<void>
  disabled?: boolean
  placeholder?: string
}

const MAX_LENGTH = 1000

export function MessageInput({ onSend, disabled, placeholder }: MessageInputProps) {
  const [value, setValue] = useState('')
  const [sending, setSending] = useState(false)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const resize = useCallback(() => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${Math.min(el.scrollHeight, 140)}px`
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setValue(e.target.value)
    resize()
  }

  const handleSend = async () => {
    const content = value.trim()
    if (!content || sending || disabled) return
    setSending(true)
    try {
      await onSend(content)
      setValue('')
      if (textareaRef.current) textareaRef.current.style.height = 'auto'
    } finally {
      setSending(false)
      textareaRef.current?.focus()
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const charCount = value.length
  const isNearLimit = charCount > MAX_LENGTH * 0.85
  const isAtLimit = charCount >= MAX_LENGTH

  return (
    <div className="shrink-0 border-t border-white/[0.05] bg-[#090b18]/40 px-3 py-3 sm:px-4 sm:py-4">
      <div
        className={cn(
          'flex items-end gap-2 rounded-xl px-3 py-2.5',
          'bg-white/[0.04] border transition-colors duration-200',
          isAtLimit
            ? 'border-red-500/40'
            : 'border-white/[0.07] focus-within:border-brand-500/30 focus-within:bg-white/[0.06]'
        )}
      >
        <textarea
          ref={textareaRef}
          value={value}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder={placeholder || 'Type a message…'}
          disabled={disabled || sending}
          maxLength={MAX_LENGTH}
          rows={1}
          className="min-h-0 max-h-36 flex-1 resize-none bg-transparent py-0.5 text-sm
                     text-surface-100 leading-relaxed placeholder-ink-400
                     focus:outline-none disabled:opacity-50"
          style={{ scrollbarWidth: 'thin' }}
        />

        <div className="flex shrink-0 items-center gap-2 pb-0.5">
          {isNearLimit && (
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className={cn(
                'font-mono text-[10px]',
                isAtLimit ? 'text-red-400' : 'text-ink-400'
              )}
            >
              {MAX_LENGTH - charCount}
            </motion.span>
          )}

          <motion.button
            whileTap={{ scale: 0.88 }}
            onClick={handleSend}
            disabled={!value.trim() || sending || disabled}
            className={cn(
              'flex h-8 w-8 items-center justify-center rounded-lg transition-all duration-150',
              value.trim() && !sending && !disabled
                ? 'bg-gradient-brand text-white hover:opacity-90'
                : 'cursor-not-allowed bg-white/[0.06] text-ink-400'
            )}
          >
            <Send className="h-3.5 w-3.5" />
          </motion.button>
        </div>
      </div>

      <p className="mt-1.5 pl-1 text-[10px] text-ink-500 select-none">
        Enter to send · Shift+Enter for new line
      </p>
    </div>
  )
}