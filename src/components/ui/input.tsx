import * as React from 'react'
import { cn } from '@/lib/utils'

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement> & { invalid?: boolean }>(
  ({ className, invalid, ...props }, ref) => (
    <input
      ref={ref}
      aria-invalid={invalid || undefined}
      className={cn(
        'h-10 w-full rounded-brand border border-primary bg-white px-3 text-base text-primary placeholder:text-primary/70 focus-visible:outline-2 focus-visible:outline-primary disabled:border-line disabled:text-line',
        invalid && 'border-danger',
        className,
      )}
      {...props}
    />
  ),
)
Input.displayName = 'Input'
