import { useEffect } from 'react'

/**
 * Sets document.title to "PageName | MediSafe" on mount.
 * Resets to "MediSafe" on unmount.
 */
export function usePageTitle(title) {
  useEffect(() => {
    const prev = document.title
    document.title = title ? `${title} | MediSafe` : 'MediSafe'
    return () => { document.title = prev }
  }, [title])
}
