import React from 'react'
import * as Tooltip from '@radix-ui/react-tooltip'
import { ShieldCheck, AlertTriangle, ShieldAlert } from 'lucide-react'
import { cn } from '../utils/cn'
import { severityClasses, severityLabel } from '../utils/severityColor'

const ICONS = {
  safe:      ShieldCheck,
  caution:   AlertTriangle,
  dangerous: ShieldAlert,
}

const TOOLTIPS = {
  safe:      'No known interactions detected for this drug in this combination.',
  caution:   'A potential interaction exists. Monitor closely and consult your pharmacist.',
  dangerous: 'A clinically significant interaction was found. Seek medical advice before continuing.',
}

const SIZE = {
  sm: { wrap: 'text-xs px-2 py-0.5 gap-1',      icon: 'w-3 h-3' },
  md: { wrap: 'text-sm px-2.5 py-1 gap-1.5',    icon: 'w-3.5 h-3.5' },
  lg: { wrap: 'text-base px-3.5 py-1.5 gap-2',  icon: 'w-4 h-4' },
}

/**
 * Severity pill — icon + text + tooltip.
 * Color is never the only signal (WCAG 1.4.1).
 *
 * Props:
 *   severity  – 'safe' | 'caution' | 'dangerous'
 *   size      – 'sm' | 'md' | 'lg'
 *   tooltip   – override tooltip text, or false to disable
 */
export default function SeverityBadge({ severity, size = 'md', tooltip, className }) {
  const key   = severity?.toLowerCase() ?? 'safe'
  const cls   = severityClasses(key)
  const label = severityLabel(key)
  const Icon  = ICONS[key] ?? ShieldCheck
  const s     = SIZE[size] ?? SIZE.md
  const tip   = tooltip === false ? null : (tooltip ?? TOOLTIPS[key])

  const pill = (
    <span
      className={cn(
        'inline-flex items-center rounded-full font-semibold select-none cursor-default',
        cls.badge,
        s.wrap,
        className
      )}
      role="status"
      aria-label={`Severity: ${label}`}
    >
      <Icon className={cn(s.icon, 'flex-shrink-0')} aria-hidden="true" />
      {label}
    </span>
  )

  if (!tip) return pill

  return (
    <Tooltip.Provider delayDuration={200}>
      <Tooltip.Root>
        <Tooltip.Trigger asChild>{pill}</Tooltip.Trigger>
        <Tooltip.Portal>
          <Tooltip.Content
            side="top"
            sideOffset={6}
            className={cn(
              'z-50 max-w-xs rounded-xl px-3 py-2 text-xs leading-relaxed shadow-card-hover',
              'bg-slate-800 dark:bg-slate-700 text-slate-100',
              'animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0'
            )}
          >
            {tip}
            <Tooltip.Arrow className="fill-slate-800 dark:fill-slate-700" />
          </Tooltip.Content>
        </Tooltip.Portal>
      </Tooltip.Root>
    </Tooltip.Provider>
  )
}
