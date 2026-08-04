import React from 'react'
import { cn } from '../../utils/cn'

const variants = {
  default:    'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200',
  brand:      'bg-brand-100 dark:bg-brand-900/40 text-brand-700 dark:text-brand-300',
  safe:       'bg-safe-bg text-safe-text border border-safe-border',
  caution:    'bg-caution-bg text-caution-text border border-caution-border',
  dangerous:  'bg-dangerous-bg text-dangerous-text border border-dangerous-border',
  outline:    'border border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-300',
}

const sizes = {
  sm: 'text-xs px-2 py-0.5 gap-1',
  md: 'text-sm px-2.5 py-1 gap-1.5',
  lg: 'text-base px-3.5 py-1.5 gap-2',
}

/**
 * Generic badge / pill.
 * For severity-specific badges use SeverityBadge instead.
 *
 * Props:
 *   variant – 'default' | 'brand' | 'safe' | 'caution' | 'dangerous' | 'outline'
 *   size    – 'sm' | 'md' | 'lg'
 *   icon    – Lucide icon component
 */
export default function Badge({ variant = 'default', size = 'md', icon: Icon, className, children }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full font-semibold select-none',
        variants[variant] ?? variants.default,
        sizes[size] ?? sizes.md,
        className
      )}
    >
      {Icon && <Icon className={cn(size === 'sm' ? 'w-3 h-3' : 'w-3.5 h-3.5', 'flex-shrink-0')} aria-hidden="true" />}
      {children}
    </span>
  )
}
