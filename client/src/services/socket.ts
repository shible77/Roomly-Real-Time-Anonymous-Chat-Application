import { io, Socket } from 'socket.io-client'

const BASE_URL = import.meta.env.VITE_API_URL || "https://anon-chat-srzw.onrender.com"

let socket: Socket | null = null
let pendingDisconnect: ReturnType<typeof setTimeout> | null = null
let currentConnection: { token: string; roomId: string } | null = null

export const connectSocket = (token: string, roomId: string): Socket => {
  if (pendingDisconnect) {
    clearTimeout(pendingDisconnect)
    pendingDisconnect = null
  }

  if (
    socket &&
    currentConnection?.token === token &&
    currentConnection?.roomId === roomId
  ) {
    return socket
  }

  if (socket) {
    socket.disconnect()
  }

  socket = io(`${BASE_URL}/chat`, {
    query: { token, roomId },
    transports: ['websocket', 'polling'],
    reconnectionAttempts: 5,
    reconnectionDelay: 1000,
  })
  currentConnection = { token, roomId }

  return socket
}

export const disconnectSocket = (): void => {
  if (socket) {
    const socketToClose = socket

    pendingDisconnect = setTimeout(() => {
      socketToClose.emit('room:leave')
      socketToClose.disconnect()

      if (socket === socketToClose) {
        socket = null
        currentConnection = null
      }

      pendingDisconnect = null
    }, 0)
  }
}

export const getSocket = (): Socket | null => socket
