import { create } from 'zustand'
import { persist } from 'zustand/middleware'

function getSystemTheme() {
  if (typeof window === 'undefined') return 'light'
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function applyTheme(theme) {
  document.documentElement.classList.toggle('dark', theme === 'dark')
}

export const useUIStore = create(
  persist(
    (set, get) => ({
      // null = not yet explicitly set → fall back to system on initTheme
      theme: null,

      toggleTheme: () =>
        set((s) => {
          const current = s.theme ?? getSystemTheme()
          const next = current === 'light' ? 'dark' : 'light'
          applyTheme(next)
          return { theme: next }
        }),

      // Call once on App mount to hydrate the class on <html>
      initTheme: () => {
        const { theme } = get()
        const resolved = theme ?? getSystemTheme()
        applyTheme(resolved)
        // If theme was null (first visit), persist the resolved value
        if (theme === null) set({ theme: resolved })
      },

      // Expose the resolved current theme (never null after init)
      getTheme: () => get().theme ?? getSystemTheme(),
    }),
    {
      name: 'medisafe-ui',
      partialize: (s) => ({ theme: s.theme }),
    }
  )
)
