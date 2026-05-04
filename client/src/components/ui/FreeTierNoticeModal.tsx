import { useEffect, useState } from 'react'
import { Clock3, ServerCog } from 'lucide-react'
import { Modal } from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'

const SESSION_STORAGE_KEY = 'free-tier-backend-notice-seen-v2'

export function FreeTierNoticeModal() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const hasSeenNotice = window.sessionStorage.getItem(SESSION_STORAGE_KEY)

    if (!hasSeenNotice) {
      setOpen(true)
    }
  }, [])

  const handleClose = () => {
    window.sessionStorage.setItem(SESSION_STORAGE_KEY, 'true')
    setOpen(false)
  }

  return (
    <Modal open={open} onClose={handleClose} title="Quick heads-up">
      <div className="space-y-4">
        <div className="glass-lighter rounded-2xl p-4">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 rounded-xl bg-brand-500/15 p-2 text-brand-300">
              <ServerCog className="h-4 w-4" />
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium text-surface-100">
                Our backend runs on a free tier.
              </p>
              <p className="text-sm leading-relaxed text-ink-200">
                If the server stays idle for 15 minutes, it may spin down. Your
                first action after that can take a little longer while it wakes
                back up.
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-start gap-2 rounded-xl border border-white/8 bg-white/5 px-3 py-2.5 text-xs text-ink-200">
          <Clock3 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-300" />
          <p>You'll only see this notice once per browser session.</p>
        </div>

        <Button onClick={handleClose} className="w-full justify-center">
          I understand
        </Button>
      </div>
    </Modal>
  )
}
