import React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cn } from '../../utils/cn'

const variants = {
  primary:
    'bg-brand-600 hover:bg-brand-700 active:bg-brand-800 text-white ' +
    'focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2',
  secondary:
    'bg-transparent border border-slate-300 dark:border-slate-600 ' +
    'hover:bg-slate-50 dark:hover:bg-slate-800 active:bg-slate-100 ' +
    'text-slate-700 dark:text-slate-200 ' +
    'focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2',
  ghost:
    'bg-transparent hover:bg-slate-100 dark:hover:bg-slate-800 active:bg-slate-200 ' +
    'text-slate-600 dark:text-slate-300 ' +
    'focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2',
  destructive:
    'bg-dangerous-600 hover:bg-dangerous-700 active:bg-dangerous-700 text-white ' +
    'focus-visible:ring-2 focus-visible:ring-dangerous-500 focus-visible:ring-offset-2',
}

const sizes = {
  sm: 'px-3 py-1.5 text-xs gap-1.5 rounded-lg',
  md: 'px-5 py-2.5 text-sm gap-2 rounded-xl',
  lg: 'px-6 py-3.5 text-base gap-2 rounded-xl',
}

/**
 * Base Button primitive.
 *
 * Props:
 *   variant  – 'primary' | 'secondary' | 'ghost' | 'destructive'  (default: 'primary')
 *   size     – 'sm' | 'md' | 'lg'  (default: 'md')
 *   asChild  – render as the child element (Radix Slot pattern)
 *   loading  – show spinner and disable
 *   icon     – Lucide icon component rendered before children
 */
export default function Button({
  variant = 'primary',
  size = 'md',
  asChild = false,
  loading = false,
  icon: Icon,
  className,
  children,
  disabled,
  ...props
}) {
  const Comp = asChild ? Slot : 'button'

  return (
    <Comp
      disabled={disabled || loading}
      className={cn(
        'inline-flex items-center justify-center font-semibold',
        'transition-all duration-150',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        'focus:outline-none',
        variants[variant] ?? variants.primary,
        sizes[size] ?? sizes.md,
        className
      )}
      {...props}
    >
      {loading ? (
        <span
          className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin flex-shrink-0"
          aria-hidden="true"
        />
      ) : Icon ? (
        <Icon className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
      ) : null}
      {children}
    </Comp>
  )
}
