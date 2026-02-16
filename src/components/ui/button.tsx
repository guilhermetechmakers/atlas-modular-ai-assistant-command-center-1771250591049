import * as React from 'react'
import { cn } from '@/lib/utils'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'secondary' | 'outline' | 'ghost' | 'destructive'
  size?: 'sm' | 'default' | 'lg'
  isLoading?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', size = 'default', isLoading, children, disabled, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 min-h-[40px] min-w-[44px]',
          variant === 'default' &&
            'bg-primary text-primary-foreground shadow hover:opacity-90 hover:scale-[1.02] active:scale-[0.98]',
          variant === 'secondary' &&
            'bg-secondary text-secondary-foreground hover:opacity-90 hover:scale-[1.02] active:scale-[0.98]',
          variant === 'outline' &&
            'border border-border bg-transparent hover:bg-muted hover:border-primary/50',
          variant === 'ghost' && 'hover:bg-muted',
          variant === 'destructive' && 'bg-destructive text-white hover:opacity-90',
          size === 'sm' && 'h-8 px-3 text-sm',
          size === 'default' && 'h-10 px-4 text-sm',
          size === 'lg' && 'h-12 px-6 text-base',
          className
        )}
        disabled={disabled ?? isLoading}
        {...props}
      >
        {isLoading ? (
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
        ) : (
          children
        )}
      </button>
    )
  }
)
Button.displayName = 'Button'

export { Button }
