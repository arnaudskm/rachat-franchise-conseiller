import * as React from 'react'
import { cn } from '@/lib/utils'

interface FieldProps {
  label: string
  required?: boolean
  hint?: string
  example?: string
  error?: string
  className?: string
  children: React.ReactNode
}

export function Field({ label, required, hint, example, error, className, children }: FieldProps) {
  return (
    <div className={cn('flex flex-col gap-1', className)}>
      <span className="text-[13px] font-bold">
        {label}
        {required && '*'}
      </span>
      {hint && <p className="text-xs leading-5">{hint}</p>}
      {children}
      {error ? <p className="text-xs text-danger">{error}</p> : example && <p className="text-[13px]">{example}</p>}
    </div>
  )
}
