export interface User {
  id: string
  username: string
  createdAt: string
}

export interface Room {
  id: string
  name: string
  createdBy: string
  activeUsers: number
  createdAt: string
}

export interface Message {
  id: string
  roomId: string
  username: string
  content: string
  createdAt: string
}

export interface MessagesPage {
  messages: Message[]
  hasMore: boolean
  nextCursor: string | null
}

export interface AuthState {
  sessionToken: string | null
  user: User | null
  isAuthenticated: boolean
}

export interface SocketEvent {
  type: 'message:new' | 'room:joined' | 'room:user_joined' | 'room:user_left' | 'room:deleted'
}

export interface RoomJoinedEvent {
  activeUsers: string[]
}

export interface UserJoinedEvent {
  username: string
  activeUsers: string[]
}

export interface UserLeftEvent {
  username: string
  activeUsers: string[]
}

export interface NewMessageEvent {
  id: string
  username: string
  content: string
  createdAt: string
}

export interface RoomDeletedEvent {
  roomId: string
}

export type ConnectionStatus = 'disconnected' | 'connecting' | 'connected' | 'error'
