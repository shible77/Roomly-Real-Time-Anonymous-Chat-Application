import { motion, AnimatePresence } from 'framer-motion'
import { Users } from 'lucide-react'
import { Avatar } from '@/components/ui/Avatar'
import { useChatStore } from '@/store/chatStore'
import { useAuthStore } from '@/store/authStore'

export function OnlineUsersPanel() {
  const { activeUsers, activeRoom } = useChatStore()
  const { user } = useAuthStore()

  if (!activeRoom) return null

  const sorted = [...activeUsers].sort((a, b) => {
    if (a === user?.username) return -1
    if (b === user?.username) return 1
    return a.localeCompare(b)
  })

  return (
    <aside
      className="flex w-full shrink-0 flex-col border-t border-white/[0.05] bg-[#090b18]
                 xl:h-full xl:w-52 xl:min-w-[13rem] xl:border-l xl:border-t-0"
    >
      {/* Header */}
      <div className="flex shrink-0 items-center gap-2 border-b border-white/[0.05] px-4 py-3">
        <Users className="h-3.5 w-3.5 text-ink-400" />
        <span className="text-[10px] font-semibold uppercase tracking-widest text-ink-300">
          Online
        </span>
        <span className="ml-auto flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-green-500/12 px-1.5 text-[10px] font-medium text-green-400">
          {activeUsers.length}
        </span>
      </div>

      {/* User list */}
      <div className="flex-1 overflow-y-auto p-2 xl:flex-1">
        {sorted.length === 0 ? (
          <p className="py-6 text-center text-xs text-ink-400">No one online</p>
        ) : (
          /* Mobile: horizontal wrap · Desktop: vertical list */
          <div className="flex flex-wrap gap-1 xl:flex-col xl:gap-0.5">
            <AnimatePresence initial={false}>
              {sorted.map((username, idx) => (
                <motion.div
                  key={username}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: idx * 0.02, duration: 0.15 }}
                  className="flex min-w-0 items-center gap-2 rounded-lg px-2 py-1.5
                             hover:bg-white/[0.04] transition-colors xl:w-full"
                >
                  <div className="relative shrink-0">
                    <Avatar username={username} size="xs" />
                    <div className="absolute -bottom-px -right-px h-2 w-2 rounded-full border border-[#090b18] bg-green-500" />
                  </div>
                  <span className="hidden max-w-[7rem] truncate text-xs text-surface-200 xl:block">
                    {username}
                    {username === user?.username && (
                      <span className="text-ink-500"> (you)</span>
                    )}
                  </span>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </aside>
  )
}