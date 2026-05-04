import { useState } from 'react'
import { motion } from 'framer-motion'
import { Hash, Users, Trash2, MoreVertical } from 'lucide-react'
import { useChatStore } from '@/store/chatStore'
import { useAuthStore } from '@/store/authStore'
import { ConnectionBadge } from '@/components/ui/ConnectionBadge'
import { deleteRoom } from '@/services/api'
import toast from 'react-hot-toast'

export function ChatHeader() {
  const { activeRoom, connectionStatus, activeUsers, clearChat } = useChatStore()
  const { user } = useAuthStore()
  const [showMenu, setShowMenu] = useState(false)
  const [deleting, setDeleting] = useState(false)

  if (!activeRoom) return null

  const isCreator = activeRoom.createdBy === user?.username

  const handleDelete = async () => {
    if (!confirm(`Delete #${activeRoom.name}? This cannot be undone.`)) return
    setDeleting(true)
    try {
      await deleteRoom(activeRoom.id)
      clearChat()
      toast.success(`Room #${activeRoom.name} deleted`)
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to delete room')
    } finally {
      setDeleting(false)
      setShowMenu(false)
    }
  }

  return (
    <header className="relative flex shrink-0 items-center gap-3 border-b border-white/[0.05] bg-[#090b18]/60 px-4 py-3.5">
      {/* Room info */}
      <div className="flex min-w-0 flex-1 items-center gap-2.5">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-500/12">
          <Hash className="h-4 w-4 text-brand-400" />
        </div>
        <div className="min-w-0">
          <h2 className="truncate text-sm font-semibold text-surface-100 leading-tight">
            {activeRoom.name}
          </h2>
          <p className="text-[10px] text-ink-400 leading-tight mt-0.5">
            by {activeRoom.createdBy}
          </p>
        </div>
      </div>

      {/* Right section */}
      <div className="flex shrink-0 items-center gap-3">
        {/* Online count */}
        <div className="flex items-center gap-1.5 text-xs text-ink-300">
          <div className="h-1.5 w-1.5 rounded-full bg-green-500" />
          <Users className="h-3.5 w-3.5" />
          <span>{activeUsers.length}</span>
        </div>

        {/* Connection badge */}
        <ConnectionBadge status={connectionStatus} />

        {/* Creator menu */}
        {isCreator && (
          <div className="relative">
            <button
              onClick={() => setShowMenu(!showMenu)}
              className="flex h-7 w-7 items-center justify-center rounded-lg text-ink-400
                         hover:bg-white/6 hover:text-surface-100 transition-colors"
            >
              <MoreVertical className="h-4 w-4" />
            </button>

            {showMenu && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => setShowMenu(false)}
                />
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: -4 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.12 }}
                  className="absolute right-0 top-full z-20 mt-1 w-44 overflow-hidden rounded-xl glass shadow-modal"
                >
                  <button
                    onClick={handleDelete}
                    disabled={deleting}
                    className="flex w-full items-center gap-2.5 px-3.5 py-2.5 text-xs text-red-400
                               hover:bg-red-500/10 transition-colors disabled:opacity-50"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Delete Room
                  </button>
                </motion.div>
              </>
            )}
          </div>
        )}
      </div>
    </header>
  )
}