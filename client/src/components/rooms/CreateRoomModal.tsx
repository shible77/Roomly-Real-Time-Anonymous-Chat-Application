import { useState } from 'react'
import { Hash } from 'lucide-react'
import { Modal } from '@/components/ui/Modal'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { useChatStore } from '@/store/chatStore'
import { createRoom } from '@/services/api'
import toast from 'react-hot-toast'

interface CreateRoomModalProps {
  open: boolean
  onClose: () => void
}

export function CreateRoomModal({ open, onClose }: CreateRoomModalProps) {
  const [name, setName] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { addRoom } = useChatStore()

  const validate = (value: string): string => {
    if (value.length < 3) return 'Room name must be at least 3 characters'
    if (value.length > 32) return 'Room name must be 32 characters or less'
    if (!/^[a-zA-Z0-9-]+$/.test(value))
      return 'Only letters, numbers, and hyphens allowed'
    return ''
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const validationError = validate(name.trim())
    if (validationError) {
      setError(validationError)
      return
    }
    setError('')
    setLoading(true)
    try {
      const room = await createRoom(name.trim())
      addRoom({ ...room, activeUsers: 0 })
      toast.success(`Room #${room.name} created!`)
      setName('')
      onClose()
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to create room'
      setError(msg)
      toast.error(msg)
    } finally {
      setLoading(false)
    }
  }

  const handleClose = () => {
    setName('')
    setError('')
    onClose()
  }

  return (
    <Modal open={open} onClose={handleClose} title="Create a Room">
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Room name"
          placeholder="e.g. general, random, tech-talk"
          value={name}
          onChange={(e) => {
            setName(e.target.value)
            if (error) setError('')
          }}
          error={error}
          leftIcon={<Hash className="w-3.5 h-3.5" />}
          maxLength={32}
          autoFocus
        />
        <p className="text-xs text-ink-300">
          Letters, numbers, and hyphens only. 3–32 characters.
        </p>
        <div className="flex gap-3 pt-1">
          <Button
            type="button"
            variant="secondary"
            onClick={handleClose}
            className="flex-1 justify-center"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            loading={loading}
            className="flex-1 justify-center"
          >
            Create Room
          </Button>
        </div>
      </form>
    </Modal>
  )
}
