import React from 'react'
import { AlertTriangle, RotateCcw } from 'lucide-react'
import { cn } from '../utils/cn'
import Button from './ui/Button'

/**
 * Inline error state with optional retry.
 *
 * Props:
 *   message  – error text to display
 *   onRetry  – callback; if provided, shows a "Try again" button
 *   className
 */
export default function ErrorState({ message, onRetry, className }) {
  return (
    <div
      role="alert"
      className={cn('flex flex-col items-center justify-center text-center py-12 px-6', className)}
    >
      <div className="w-14 h-14 bg-dangerous-50 dark:bg-dangerous-900/20 rounded-2xl flex items-center justify-center mb-4">
        <AlertTriangle className="w-7 h-7 text-dangerous-600" aria-hidden="true" />
      </div>

      <p className="text-slate-700 dark:text-slate-200 font-semibold mb-1">Something went wrong</p>
      <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed max-w-xs mb-6">
        {message || 'An unexpected error occurred.'}
      </p>

      {onRetry && (
        <Button variant="secondary" icon={RotateCcw} onClick={onRetry}>
          Try again
        </Button>
      )}
    </div>
  )
}
