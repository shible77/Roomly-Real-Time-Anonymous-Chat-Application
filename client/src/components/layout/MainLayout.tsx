import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { RoomList } from '@/components/rooms/RoomList'
import { ChatRoom } from '@/components/chat/ChatRoom'
import { WelcomeState } from '@/components/chat/WelcomeState'
import { useChatStore } from '@/store/chatStore'
import { useAuthStore } from '@/store/authStore'
import { listRooms } from '@/services/api'
import type { Room } from '@/types'
import toast from 'react-hot-toast'

export function MainLayout() {
  const { rooms, setRooms, setActiveRoom, activeRoom, clearChat } = useChatStore()
  const { sessionToken } = useAuthStore()
  const [loadingRooms, setLoadingRooms] = useState(true)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  useEffect(() => {
    const fetchRooms = async () => {
      try {
        const data = await listRooms()
        setRooms(data.rooms)
      } catch {
        if(!sessionToken) return
        toast.error('Failed to load rooms')
      } finally {
        setLoadingRooms(false)
      }
    }

    fetchRooms()
    const interval = setInterval(fetchRooms, 15000)
    return () => clearInterval(interval)
  }, [sessionToken, setRooms])

  const handleSelectRoom = (room: Room) => {
    if (activeRoom?.id === room.id) return
    clearChat()
    setActiveRoom(room)
    setSidebarOpen(false)
  }

  return (
    <div className="layout-main">
      {/* Mobile backdrop */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-30 bg-black/60 backdrop-blur-sm md:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <div
        className={[
          'fixed inset-y-0 left-0 z-40 w-[var(--sidebar-width)] transition-transform duration-300 ease-in-out md:static md:translate-x-0 md:z-auto',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full',
        ].join(' ')}
      >
        <RoomList
          rooms={rooms}
          loading={loadingRooms}
          onSelectRoom={handleSelectRoom}
        />
      </div>

      {/* Main content */}
      <main className="chat-area">
        <div className="flex items-center gap-3 border-b border-white/5 bg-surface-950/80 px-4 py-3 md:hidden">
          <button
            onClick={() => setSidebarOpen(true)}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-ink-300 hover:bg-white/8 hover:text-surface-100 transition-colors"
            aria-label="Open rooms"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M2 4h12M2 8h12M2 12h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
          <span className="text-sm font-semibold text-surface-100">
            {activeRoom ? `#${activeRoom.name}` : 'AnonChat'}
          </span>
        </div>

        <AnimatePresence mode="wait">
          {activeRoom ? (
            <ChatRoom key={activeRoom.id} />
          ) : (
            <WelcomeState key="welcome" />
          )}
        </AnimatePresence>
      </main>
    </div>
  )
}
