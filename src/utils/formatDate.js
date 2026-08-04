import { format, formatDistanceToNow } from 'date-fns'

export function formatDate(iso, pattern = 'MMMM d, yyyy') {
  return format(new Date(iso), pattern)
}

export function formatDateTime(iso) {
  return format(new Date(iso), 'MMM d, yyyy · h:mm a')
}

export function formatRelative(iso) {
  return formatDistanceToNow(new Date(iso), { addSuffix: true })
}

export function formatShort(iso) {
  return format(new Date(iso), 'MMM d')
}
