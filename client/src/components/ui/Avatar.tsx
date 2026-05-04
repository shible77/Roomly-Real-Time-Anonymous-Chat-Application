import { cn, getAvatarColor, getInitials } from '@/utils/cn'

interface AvatarProps {
  username: string
  size?: 'xs' | 'sm' | 'md' | 'lg'
  className?: string
}

const sizeClasses = {
  xs: 'w-6 h-6 text-[10px]',
  sm: 'w-8 h-8 text-xs',
  md: 'w-10 h-10 text-sm',
  lg: 'w-12 h-12 text-base',
}

export function Avatar({ username, size = 'sm', className }: AvatarProps) {
  const gradient = getAvatarColor(username)
  const initials = getInitials(username)

  return (
    <div
      className={cn(
        'avatar bg-gradient-to-br shrink-0',
        gradient,
        sizeClasses[size],
        className
      )}
      title={username}
    >
      <span className="text-white font-semibold">{initials}</span>
    </div>
  )
}
