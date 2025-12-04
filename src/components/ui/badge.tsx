import * as React from 'react'
import { cn } from '@/lib/utils'

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'secondary' | 'outline'
}

export function Badge({ className, variant = 'default', ...props }: BadgeProps) {
  const styles =
    variant === 'secondary'
      ? 'bg-gray-100 text-gray-900 dark:bg-neutral-800 dark:text-gray-100'
      : variant === 'outline'
      ? 'border border-gray-300 dark:border-neutral-700 text-gray-900 dark:text-gray-100'
      : 'bg-blue-600 text-white'

  return (
    <span
      className={cn('inline-flex items-center rounded-md px-2 py-1 text-xs font-medium', styles, className)}
      {...props}
    />
  )
}

