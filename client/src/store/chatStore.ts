import { create } from 'zustand'
import type { Room, Message, ConnectionStatus } from '@/types'

interface ChatStore {
  rooms: Room[]
  activeRoom: Room | null
  messages: Message[]
  activeUsers: string[]
  connectionStatus: ConnectionStatus
  hasMoreMessages: boolean
  nextCursor: string | null
  isLoadingMessages: boolean

  setRooms: (rooms: Room[]) => void
  addRoom: (room: Room) => void
  removeRoom: (roomId: string) => void
  updateRoomUsers: (roomId: string, delta: number) => void
  setActiveRoom: (room: Room | null) => void
  setMessages: (messages: Message[]) => void
  prependMessages: (messages: Message[]) => void
  appendMessage: (message: Message) => void
  setActiveUsers: (users: string[]) => void
  addActiveUser: (username: string) => void
  removeActiveUser: (username: string) => void
  setConnectionStatus: (status: ConnectionStatus) => void
  setHasMore: (hasMore: boolean, cursor: string | null) => void
  setLoadingMessages: (loading: boolean) => void
  clearChat: () => void
}

export const useChatStore = create<ChatStore>((set) => ({
  rooms: [],
  activeRoom: null,
  messages: [],
  activeUsers: [],
  connectionStatus: 'disconnected',
  hasMoreMessages: false,
  nextCursor: null,
  isLoadingMessages: false,

  setRooms: (rooms) => set({ rooms }),
  addRoom: (room) => set((s) => ({ rooms: [...s.rooms, room] })),
  removeRoom: (roomId) =>
    set((s) => ({ rooms: s.rooms.filter((r) => r.id !== roomId) })),
  updateRoomUsers: (roomId, delta) =>
    set((s) => ({
      rooms: s.rooms.map((r) =>
        r.id === roomId ? { ...r, activeUsers: Math.max(0, r.activeUsers + delta) } : r
      ),
    })),
  setActiveRoom: (room) => set({ activeRoom: room }),
  setMessages: (messages) => set({ messages }),
  prependMessages: (older) =>
    set((s) => ({ messages: [...older, ...s.messages] })),
  appendMessage: (message) =>
    set((s) => ({
      messages: s.messages.some((m) => m.id === message.id)
        ? s.messages
        : [...s.messages, message],
    })),
  setActiveUsers: (users) => set({ activeUsers: users }),
  addActiveUser: (username) =>
    set((s) => ({
      activeUsers: s.activeUsers.includes(username)
        ? s.activeUsers
        : [...s.activeUsers, username],
    })),
  removeActiveUser: (username) =>
    set((s) => ({ activeUsers: s.activeUsers.filter((u) => u !== username) })),
  setConnectionStatus: (status) => set({ connectionStatus: status }),
  setHasMore: (hasMore, cursor) =>
    set({ hasMoreMessages: hasMore, nextCursor: cursor }),
  setLoadingMessages: (loading) => set({ isLoadingMessages: loading }),
  clearChat: () =>
    set({
      activeRoom: null,
      messages: [],
      activeUsers: [],
      connectionStatus: 'disconnected',
      hasMoreMessages: false,
      nextCursor: null,
    }),
}))
