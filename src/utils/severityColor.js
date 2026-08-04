/**
 * Single source of truth for severity styling.
 * Reads from the semantic tokens defined in tailwind.config.js.
 * severity: 'safe' | 'caution' | 'dangerous'
 */
export function severityClasses(severity) {
  switch (severity?.toLowerCase()) {
    case 'dangerous':
      return {
        badge:      'bg-dangerous-bg text-dangerous-text border border-dangerous-border',
        card:       'border-l-4 border-l-dangerous-600',
        icon:       'text-dangerous-600',
        dot:        'bg-dangerous-600',
        chart:      '#dc2626',
        bg:         'bg-dangerous-bg',
        text:       'text-dangerous-text',
        ring:       'ring-dangerous-500',
      }
    case 'caution':
      return {
        badge:      'bg-caution-bg text-caution-text border border-caution-border',
        card:       'border-l-4 border-l-caution-600',
        icon:       'text-caution-600',
        dot:        'bg-caution-600',
        chart:      '#d97706',
        bg:         'bg-caution-bg',
        text:       'text-caution-text',
        ring:       'ring-caution-500',
      }
    case 'safe':
    default:
      return {
        badge:      'bg-safe-bg text-safe-text border border-safe-border',
        card:       'border-l-4 border-l-safe-600',
        icon:       'text-safe-600',
        dot:        'bg-safe-600',
        chart:      '#16a34a',
        bg:         'bg-safe-bg',
        text:       'text-safe-text',
        ring:       'ring-safe-500',
      }
  }
}

export function severityLabel(severity) {
  switch (severity?.toLowerCase()) {
    case 'dangerous': return 'Dangerous'
    case 'caution':   return 'Caution'
    default:          return 'Safe'
  }
}

export function severityScore(severity) {
  switch (severity?.toLowerCase()) {
    case 'dangerous': return 3
    case 'caution':   return 2
    default:          return 1
  }
}

export function severityIcon(severity) {
  switch (severity?.toLowerCase()) {
    case 'dangerous': return 'ShieldAlert'
    case 'caution':   return 'AlertTriangle'
    default:          return 'ShieldCheck'
  }
}
