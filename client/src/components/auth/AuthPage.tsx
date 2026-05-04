import { useState } from 'react'
import { motion } from 'framer-motion'
import { MessageSquareText, Zap, Shield, Users } from 'lucide-react'
import { useAuthStore } from '@/store/authStore'
import { login } from '@/services/api'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import toast from 'react-hot-toast'

const features = [
  { icon: Zap, label: 'Real-time messaging', color: 'text-amber-400' },
  { icon: Shield, label: 'No account needed', color: 'text-green-400' },
  { icon: Users, label: 'Group chat rooms', color: 'text-brand-400' },
]

export function AuthPage() {
  const [username, setUsername] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const { setAuth } = useAuthStore()

  const validate = (value: string): string => {
    if (value.length < 2) return 'Username must be at least 2 characters'
    if (value.length > 24) return 'Username must be 24 characters or less'
    if (!/^[a-zA-Z0-9_]+$/.test(value)) return 'Only letters, numbers, and underscores'
    return ''
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const validationError = validate(username.trim())
    if (validationError) {
      setError(validationError)
      return
    }
    setError('')
    setLoading(true)
    try {
      const { sessionToken, user } = await login(username.trim())
      setAuth(sessionToken, user)
      toast.success(`Welcome, ${user.username}!`)
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Login failed'
      setError(msg)
      toast.error(msg)
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUsername(e.target.value)
    if (error) setError('')
  }

  return (
    <div className="relative flex min-h-screen min-h-[100dvh] items-center justify-center overflow-hidden bg-surface-950 px-4 py-6 sm:py-10">
      {/* Background orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-brand-600/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-purple-600/15 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-brand-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative w-full max-w-md">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Logo */}
          <div className="text-center mb-8">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-brand shadow-glow-brand mb-4"
            >
              <MessageSquareText className="w-8 h-8 text-white" />
            </motion.div>
            <h1 className="text-3xl font-bold text-surface-50 tracking-tight">
              AnonChat
            </h1>
            <p className="mt-2 text-ink-200 text-sm">
              Jump in. No sign-up required.
            </p>
          </div>

          {/* Card */}
          <div className="glass rounded-2xl p-5 shadow-modal sm:p-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              <Input
                label="Choose a username"
                placeholder="e.g. cool_user42"
                value={username}
                onChange={handleChange}
                error={error}
                maxLength={24}
                autoFocus
                autoComplete="off"
                spellCheck={false}
              />

              <Button
                type="submit"
                loading={loading}
                className="w-full justify-center"
              >
                Enter Chat
              </Button>
            </form>

            <div className="mt-6 pt-5 border-t border-white/5">
              <div className="flex flex-col gap-2.5">
                {features.map(({ icon: Icon, label, color }) => (
                  <div key={label} className="flex items-center gap-2.5 text-sm text-ink-200">
                    <Icon className={`w-4 h-4 ${color} shrink-0`} />
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <p className="text-center text-xs text-ink-300 mt-4">
            Sessions expire after 24 hours
          </p>
        </motion.div>
      </div>
    </div>
  )
}
