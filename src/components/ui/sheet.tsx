import * as React from 'react'
import { cn } from '@/lib/utils'

interface SheetContextValue {
  open: boolean
  onOpenChange: (open: boolean) => void
}
const SheetContext = React.createContext<SheetContextValue | null>(null)

export interface SheetProps {
  open?: boolean
  onOpenChange?: (open: boolean) => void
  children: React.ReactNode
}

function Sheet({ open = false, onOpenChange, children }: SheetProps) {
  const [openState, setOpenState] = React.useState(open)
  const isControlled = open !== undefined && onOpenChange !== undefined
  const isOpen = isControlled ? open : openState
  const setIsOpen = isControlled ? onOpenChange! : setOpenState
  return (
    <SheetContext.Provider value={{ open: isOpen, onOpenChange: setIsOpen }}>
      {children}
    </SheetContext.Provider>
  )
}

const SheetTrigger = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement> & { asChild?: boolean }
>(({ asChild, onClick, children, ...props }, ref) => {
  const ctx = React.useContext(SheetContext)
  if (!ctx) return null
  const handleClick = (e: React.MouseEvent<HTMLElement>) => {
    ctx.onOpenChange(true)
    onClick?.(e as React.MouseEvent<HTMLButtonElement>)
  }
  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children as React.ReactElement<{ onClick?: (e: React.MouseEvent<HTMLElement>) => void }>, {
      onClick: handleClick,
    } as Record<string, unknown>)
  }
  return (
    <button
      ref={ref}
      type="button"
      aria-expanded={ctx.open}
      onClick={handleClick}
      {...props}
    >
      {children}
    </button>
  )
})
SheetTrigger.displayName = 'SheetTrigger'

const SheetContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & { side?: 'left' | 'right' }
>(({ className, side = 'left', children, ...props }, ref) => {
  const ctx = React.useContext(SheetContext)
  if (!ctx) return null
  if (!ctx.open) return null
  return (
    <>
      <div
        className="fixed inset-0 z-40 bg-black/60 animate-fade-in"
        aria-hidden
        onClick={() => ctx.onOpenChange(false)}
      />
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        className={cn(
          'fixed inset-y-0 z-50 w-full max-w-sm bg-card border-border border-r shadow-card transition-transform duration-300 ease-out',
          side === 'left' ? 'left-0' : 'right-0',
          className
        )}
        {...props}
      >
        {children}
      </div>
    </>
  )
})
SheetContent.displayName = 'SheetContent'

export { Sheet, SheetTrigger, SheetContent }
