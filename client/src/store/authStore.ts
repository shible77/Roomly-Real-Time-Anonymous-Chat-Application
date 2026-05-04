import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { User } from '@/types'

interface AuthStore {
  sessionToken: string | null
  user: User | null
  isAuthenticated: boolean
  setAuth: (token: string, user: User) => void
  clearAuth: () => void
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      sessionToken: null,
      user: null,
      isAuthenticated: false,

      setAuth: (token, user) => {
        localStorage.setItem('sessionToken', token)
        set({ sessionToken: token, user, isAuthenticated: true })
      },

      clearAuth: () => {
        localStorage.removeItem('sessionToken')
        set({ sessionToken: null, user: null, isAuthenticated: false })
      },
    }),
    {
      name: 'anon-chat-auth',
    }
  )
)
