import axios from 'axios'
import type { Room, Message, MessagesPage, User } from '@/types'

const BASE_URL = import.meta.env.VITE_API_URL || "https://anon-chat-srzw.onrender.com"

const api = axios.create({
  baseURL: `${BASE_URL}/api/v1`,
  headers: { 'Content-Type': 'application/json' },
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('sessionToken')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (res) => res.data.data,
  (err) => {
    const message = err.response?.data?.error?.message || err.message
    return Promise.reject(new Error(message))
  }
)

// Auth
export const login = async (username: string): Promise<{ sessionToken: string; user: User }> =>
  api.post('/login', { username })

// Rooms
export const listRooms = async (): Promise<{ rooms: Room[] }> =>
  api.get('/rooms')

export const createRoom = async (name: string): Promise<Room> =>
  api.post('/rooms', { name })

export const getRoom = async (id: string): Promise<Room> =>
  api.get(`/rooms/${id}`)

export const deleteRoom = async (id: string): Promise<void> =>
  api.delete(`/rooms/${id}`)

// Messages
export const getMessages = async (
  roomId: string,
  limit = 50,
  before?: string
): Promise<MessagesPage> => {
  const params: Record<string, unknown> = { limit }
  if (before) params.before = before
  return api.get(`/rooms/${roomId}/messages`, { params })
}

export const sendMessage = async (roomId: string, content: string): Promise<Message> =>
  api.post(`/rooms/${roomId}/messages`, { content })
