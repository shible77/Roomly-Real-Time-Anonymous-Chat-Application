import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Hash, LogOut, Search, MessageSquareText } from 'lucide-react'
import { useAuthStore } from '@/store/authStore'
import { useChatStore } from '@/store/chatStore'
import { Avatar } from '@/components/ui/Avatar'
import { Button } from '@/components/ui/Button'
import { RoomSkeleton } from '@/components/ui/Skeleton'
import { CreateRoomModal } from '@/components/rooms/CreateRoomModal'
import { cn } from '@/utils/cn'
import type { Room } from '@/types'

interface RoomListProps {
  rooms: Room[]
  loading: boolean
  onSelectRoom: (room: Room) => void
}

export function RoomList({ rooms, loading, onSelectRoom }: RoomListProps) {
  const { user, clearAuth } = useAuthStore()
  const { activeRoom } = useChatStore()
  const [search, setSearch] = useState('')
  const [showCreateModal, setShowCreateModal] = useState(false)

  const filtered = rooms.filter((r) =>
    r.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <aside className="flex h-full w-full flex-col bg-[#090b18] border-r border-white/[0.05]">
      {/* ── Brand header ── */}
      <div className="flex shrink-0 items-center justify-between px-4 py-4 border-b border-white/[0.05]">
        <div className="flex items-center gap-2.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-brand shadow-glow-sm">
            <MessageSquareText className="h-3.5 w-3.5 text-white" />
          </div>
          <span className="text-sm font-semibold text-surface-50 tracking-tight">AnonChat</span>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          title="Create room"
          className="flex h-7 w-7 items-center justify-center rounded-lg text-ink-300
                     hover:bg-white/8 hover:text-brand-400 transition-all duration-150"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>

      {/* ── Search ── */}
      <div className="shrink-0 px-3 pt-3 pb-2">
        <div className="relative">
          <Search className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-400 pointer-events-none" />
          <input
            type="text"
            placeholder="Search rooms…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg bg-white/[0.04] border border-white/[0.07]
                       pl-8 pr-3 py-2 text-xs text-surface-100 placeholder-ink-400
                       focus:outline-none focus:border-brand-500/40 focus:bg-white/[0.06]
                       transition-all duration-150"
          />
        </div>
      </div>

      {/* ── Room list (scrollable) ── */}
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
        <div className="shrink-0 px-4 pb-1.5 pt-1">
          <span className="sidebar-section-title">
            Rooms {filtered.length > 0 && `· ${filtered.length}`}
          </span>
        </div>

        <div className="flex-1 overflow-y-auto px-2 pb-2">
          {loading ? (
            <RoomSkeleton />
          ) : filtered.length === 0 ? (
            <div className="flex flex-col items-center gap-2.5 py-10 text-center">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.04]">
                <Hash className="h-5 w-5 text-ink-400" />
              </div>
              <p className="text-xs text-ink-300">
                {search ? 'No rooms match your search' : 'No rooms yet — create one!'}
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-0.5">
              <AnimatePresence initial={false}>
                {filtered.map((room) => (
                  <RoomItem
                    key={room.id}
                    room={room}
                    isActive={activeRoom?.id === room.id}
                    onClick={() => onSelectRoom(room)}
                  />
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>

      {/* ── User footer ── */}
      <div className="shrink-0 border-t border-white/[0.05] p-2">
        <div className="group flex items-center gap-2.5 rounded-xl px-2.5 py-2 hover:bg-white/[0.05] transition-colors">
          <Avatar username={user?.username || '?'} size="sm" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-medium text-surface-100">{user?.username}</p>
            <div className="flex items-center gap-1 mt-0.5">
              <div className="h-1.5 w-1.5 rounded-full bg-green-500" />
              <span className="text-[10px] text-ink-300">Online</span>
            </div>
          </div>
          <button
            onClick={clearAuth}
            title="Sign out"
            className="rounded-lg p-1.5 text-ink-400 transition-all duration-150
                       hover:bg-red-500/10 hover:text-red-400
                       opacity-0 group-hover:opacity-100 focus:opacity-100"
          >
            <LogOut className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <CreateRoomModal
        open={showCreateModal}
        onClose={() => setShowCreateModal(false)}
      />
    </aside>
  )
}

function RoomItem({
  room,
  isActive,
  onClick,
}: {
  room: Room
  isActive: boolean
  onClick: () => void
}) {
  return (
    <motion.button
      initial={{ opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -8 }}
      onClick={onClick}
      className={cn(
        'group w-full flex items-center gap-2.5 rounded-xl px-2.5 py-2.5 text-left',
        'transition-all duration-150 outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40',
        isActive
          ? 'bg-brand-500/12 text-surface-100'
          : 'text-ink-200 hover:bg-white/[0.05] hover:text-surface-100'
      )}
    >
      {/* Icon */}
      <div
        className={cn(
          'flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-colors',
          isActive ? 'bg-brand-500/20' : 'bg-white/[0.05] group-hover:bg-white/8'
        )}
      >
        <Hash
          className={cn(
            'h-3.5 w-3.5',
            isActive ? 'text-brand-400' : 'text-ink-300'
          )}
        />
      </div>

      {/* Text */}
      <div className="min-w-0 flex-1">
        <p className="truncate text-xs font-medium leading-none">{room.name}</p>
        {room.activeUsers > 0 && (
          <p className="mt-1 flex items-center gap-1 text-[10px] text-ink-400">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-green-500" />
            {room.activeUsers} online
          </p>
        )}
      </div>

      {/* Active indicator */}
      {isActive && (
        <div className="h-4 w-[3px] shrink-0 rounded-full bg-brand-500" />
      )}
    </motion.button>
  )
}