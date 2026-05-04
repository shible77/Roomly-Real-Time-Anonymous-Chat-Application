import { cn } from '@/utils/cn'

interface SkeletonProps {
  className?: string
  count?: number
}

export function Skeleton({ className }: { className?: string }) {
  return <div className={cn('skeleton', className)} />
}

export function MessageSkeleton() {
  return (
    <div className="flex flex-col gap-3 p-4">
      {[...Array(5)].map((_, i) => (
        <div
          key={i}
          className={cn('flex gap-2 items-end', i % 2 === 0 ? '' : 'flex-row-reverse')}
        >
          <Skeleton className="w-7 h-7 rounded-full shrink-0" />
          <Skeleton
            className={cn(
              'h-10 rounded-2xl',
              i % 2 === 0 ? 'w-48' : 'w-36'
            )}
          />
        </div>
      ))}
    </div>
  )
}

export function RoomSkeleton({ count = 5 }: SkeletonProps) {
  return (
    <div className="flex flex-col gap-2 p-3">
      {[...Array(count)].map((_, i) => (
        <div key={i} className="flex items-center gap-3 p-3 rounded-xl">
          <Skeleton className="w-8 h-8 rounded-lg shrink-0" />
          <div className="flex-1 space-y-1.5">
            <Skeleton className="h-3.5 w-24 rounded" />
            <Skeleton className="h-3 w-16 rounded" />
          </div>
        </div>
      ))}
    </div>
  )
}
