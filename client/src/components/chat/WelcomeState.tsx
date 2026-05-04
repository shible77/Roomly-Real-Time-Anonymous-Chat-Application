import { motion } from 'framer-motion'
import { MessageSquareText, Hash, Zap, ArrowLeft } from 'lucide-react'

export function WelcomeState() {
  return (
    <div className="relative flex min-h-0 flex-1 flex-col items-center justify-center overflow-hidden bg-surface-950 px-6 py-10">
      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/4 top-1/4 h-72 w-72 rounded-full bg-brand-600/8 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 h-72 w-72 rounded-full bg-purple-600/6 blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="relative flex max-w-xs flex-col items-center text-center"
      >
        <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-brand shadow-glow-brand">
          <MessageSquareText className="h-8 w-8 text-white" />
        </div>

        <h2 className="text-lg font-semibold text-surface-100">
          Pick a room to start chatting
        </h2>
        <p className="mt-2 text-sm text-ink-300 leading-relaxed">
          Select an existing room or create your own from the sidebar.
        </p>

        {/* Mobile hint */}
        <div className="mt-2 flex items-center gap-1.5 text-xs text-ink-400 md:hidden">
          <ArrowLeft className="h-3 w-3" />
          Tap the menu icon above to browse rooms
        </div>

        <div className="mt-8 flex w-full flex-col gap-2.5">
          {[
            { icon: Hash, text: 'Browse existing rooms from the sidebar' },
            { icon: Zap, text: 'Messages appear in real-time for everyone' },
          ].map(({ icon: Icon, text }) => (
            <div
              key={text}
              className="flex items-center gap-3 rounded-xl bg-white/[0.04] border border-white/[0.06] px-4 py-3"
            >
              <Icon className="h-4 w-4 shrink-0 text-brand-400" />
              <span className="text-left text-xs text-ink-200">{text}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}