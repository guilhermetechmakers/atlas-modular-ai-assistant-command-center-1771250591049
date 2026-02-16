import * as React from 'react'
import { cn } from '@/lib/utils'

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'secondary' | 'outline' | 'success' | 'warning'
}

function Badge({ className, variant = 'default', ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-medium transition-colors',
        variant === 'default' && 'bg-primary/20 text-primary border border-primary/40',
        variant === 'secondary' && 'bg-secondary/20 text-secondary border border-secondary/40',
        variant === 'outline' && 'border border-border',
        variant === 'success' && 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40',
        variant === 'warning' && 'bg-amber-500/20 text-amber-400 border border-amber-500/40',
        className
      )}
      {...props}
    />
  )
}

export { Badge }
