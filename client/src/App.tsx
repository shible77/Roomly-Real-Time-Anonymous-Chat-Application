import { Toaster } from 'react-hot-toast'
import { AnimatePresence, motion } from 'framer-motion'
import { useAuthStore } from '@/store/authStore'
import { AuthPage } from '@/components/auth/AuthPage'
import { MainLayout } from '@/components/layout/MainLayout'
import { FreeTierNoticeModal } from '@/components/ui/FreeTierNoticeModal'

export function App() {
  const { isAuthenticated } = useAuthStore()

  return (
    <>
      <FreeTierNoticeModal />

      <AnimatePresence mode="wait">
        {!isAuthenticated ? (
          <motion.div
            key="auth"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="h-full"
          >
            <AuthPage />
          </motion.div>
        ) : (
          <motion.div
            key="main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="h-full"
          >
            <MainLayout />
          </motion.div>
        )}
      </AnimatePresence>

      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: 'rgba(30, 33, 51, 0.95)',
            border: '1px solid rgba(255,255,255,0.08)',
            color: '#e4e8f3',
            fontSize: '13px',
            borderRadius: '12px',
            backdropFilter: 'blur(12px)',
          },
          success: {
            iconTheme: { primary: '#4ade80', secondary: '#1e2133' },
          },
          error: {
            iconTheme: { primary: '#f87171', secondary: '#1e2133' },
          },
          duration: 3000,
        }}
      />
    </>
  )
}
