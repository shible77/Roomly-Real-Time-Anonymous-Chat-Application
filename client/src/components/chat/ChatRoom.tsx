import { useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import { ChatHeader } from './ChatHeader'
import { MessageList } from './MessageList'
import { MessageInput } from './MessageInput'
import { OnlineUsersPanel } from './OnlineUsersPanel'
import { useChatStore } from '@/store/chatStore'
import { useAuthStore } from '@/store/authStore'
import { connectSocket, disconnectSocket } from '@/services/socket'
import { getMessages, sendMessage as apiSendMessage } from '@/services/api'
import type {
  RoomJoinedEvent,
  UserJoinedEvent,
  UserLeftEvent,
  NewMessageEvent,
  RoomDeletedEvent,
} from '@/types'
import toast from 'react-hot-toast'

export function ChatRoom() {
  const {
    activeRoom,
    setMessages,
    prependMessages,
    appendMessage,
    setActiveUsers,
    setConnectionStatus,
    setHasMore,
    setLoadingMessages,
    nextCursor,
    clearChat,
  } = useChatStore()

  const { sessionToken } = useAuthStore()

  const loadMessages = useCallback(async (before?: string) => {
    if (!activeRoom) return
    setLoadingMessages(true)
    try {
      const data = await getMessages(activeRoom.id, 50, before)
      if (before) {
        prependMessages(data.messages)
      } else {
        setMessages(data.messages)
      }
      setHasMore(data.hasMore, data.nextCursor)
    } catch {
      toast.error('Failed to load messages')
    } finally {
      setLoadingMessages(false)
    }
  }, [activeRoom, prependMessages, setHasMore, setLoadingMessages, setMessages])

  useEffect(() => {
    if (!activeRoom || !sessionToken) return

    loadMessages()
    setConnectionStatus('connecting')

    const socket = connectSocket(sessionToken, activeRoom.id)

    socket.on('connect', () => setConnectionStatus('connected'))
    socket.on('disconnect', () => setConnectionStatus('disconnected'))
    socket.on('connect_error', () => setConnectionStatus('error'))

    socket.on('room:joined', (data: RoomJoinedEvent) => {
      setActiveUsers(data.activeUsers)
    })

    socket.on('room:user_joined', (data: UserJoinedEvent) => {
      setActiveUsers(data.activeUsers)
      toast(`${data.username} joined`, { icon: '👋', duration: 2000 })
    })

    socket.on('room:user_left', (data: UserLeftEvent) => {
      setActiveUsers(data.activeUsers)
    })

    socket.on('message:new', (data: NewMessageEvent) => {
      appendMessage({
        id: data.id,
        roomId: activeRoom.id,
        username: data.username,
        content: data.content,
        createdAt: data.createdAt,
      })
    })

    socket.on('room:deleted', (_data: RoomDeletedEvent) => {
      clearChat()
      toast.error('This room was deleted')
    })

    return () => {
      disconnectSocket()
      setConnectionStatus('disconnected')
    }
  }, [activeRoom?.id, appendMessage, clearChat, loadMessages, sessionToken, setActiveUsers, setConnectionStatus])

  const handleSend = async (content: string) => {
    if (!activeRoom) return
    try {
      await apiSendMessage(activeRoom.id, content)
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to send')
      throw err
    }
  }

  const handleLoadMore = () => {
    if (nextCursor) loadMessages(nextCursor)
  }

  if (!activeRoom) return null

  return (
    <motion.div
      key={activeRoom.id}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.18 }}
      className="flex min-h-0 flex-1 flex-col xl:flex-row overflow-hidden"
    >
      {/* ── Chat column ── */}
      <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
        <ChatHeader />
        <MessageList onLoadMore={handleLoadMore} />
        <MessageInput
          onSend={handleSend}
          placeholder={`Message #${activeRoom.name}`}
        />
      </div>

      {/* ── Online users sidebar ── */}
      <OnlineUsersPanel />
    </motion.div>
  )
}