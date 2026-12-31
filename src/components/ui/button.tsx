import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import * as React from 'react'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-brand text-base font-bold transition-colors disabled:pointer-events-none disabled:opacity-100 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
  {
    variants: {
      variant: {
        default: 'bg-primary text-white hover:bg-primary/90 disabled:bg-line disabled:text-white',
        outline: 'border border-primary bg-white text-primary hover:bg-tint',
        ghost: 'text-primary hover:bg-tint',
        destructive: 'bg-danger-bg text-danger hover:bg-danger-bg/70',
      },
      size: { default: 'h-10 px-4', sm: 'h-8 px-3 text-sm' },
    },
    defaultVariants: { variant: 'default', size: 'default' },
  },
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

export function Button({ className, variant, size, asChild, ...props }: ButtonProps) {
  const Comp = asChild ? Slot : 'button'
  return <Comp className={cn(buttonVariants({ variant, size }), className)} {...props} />
}
