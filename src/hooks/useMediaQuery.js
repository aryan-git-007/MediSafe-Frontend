import { useState, useEffect } from 'react'

/**
 * Reactive media query hook.
 * Returns true when the query matches.
 *
 * Common queries:
 *   '(min-width: 640px)'   → sm
 *   '(min-width: 768px)'   → md
 *   '(min-width: 1024px)'  → lg
 *   '(min-width: 1280px)'  → xl
 */
export function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia(query).matches
  })

  useEffect(() => {
    const mq = window.matchMedia(query)
    const handler = (e) => setMatches(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [query])

  return matches
}

// Named convenience exports
export const useIsMobile  = () => !useMediaQuery('(min-width: 768px)')
export const useIsDesktop = () => useMediaQuery('(min-width: 1024px)')
