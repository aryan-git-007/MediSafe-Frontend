import React from 'react'
import { cn } from '../../utils/cn'

/**
 * Card surface — use as a layout wrapper.
 * Variants: 'default' | 'flat' (no shadow)
 */
export function Card({ className, variant = 'default', children, ...props }) {
  return (
    <div
      className={cn(
        'bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700',
        variant === 'default' && 'shadow-card',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

export function CardHeader({ className, children, ...props }) {
  return (
    <div className={cn('px-5 pt-5 pb-3', className)} {...props}>
      {children}
    </div>
  )
}

export function CardBody({ className, children, ...props }) {
  return (
    <div className={cn('px-5 py-4', className)} {...props}>
      {children}
    </div>
  )
}

export function CardFooter({ className, children, ...props }) {
  return (
    <div
      className={cn(
        'px-5 py-3 bg-slate-50 dark:bg-slate-800/60 border-t border-slate-100 dark:border-slate-700 rounded-b-2xl',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}
