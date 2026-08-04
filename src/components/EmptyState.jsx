import React from 'react'
import { cn } from '../utils/cn'
import Button from './ui/Button'

/**
 * Empty state — used when a list/page has no content yet.
 *
 * Props:
 *   icon        – Lucide icon component (required)
 *   title       – heading text
 *   description – supporting copy
 *   action      – { label, onClick, icon } for the CTA button (optional)
 *   className   – extra classes on the wrapper
 */
export default function EmptyState({ icon: Icon, title, description, action, className }) {
  return (
    <div
      className={cn('flex flex-col items-center justify-center text-center py-16 px-6', className)}
    >
      <div
        className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-2xl flex items-center justify-center mb-5"
        aria-hidden="true"
      >
        {Icon && <Icon className="w-8 h-8 text-slate-400 dark:text-slate-500" />}
      </div>

      <h2 className="text-xl font-semibold text-slate-700 dark:text-slate-200 mb-2">{title}</h2>

      {description && (
        <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed max-w-xs mb-6">
          {description}
        </p>
      )}

      {action && (
        <Button variant="primary" icon={action.icon} onClick={action.onClick}>
          {action.label}
        </Button>
      )}
    </div>
  )
}
