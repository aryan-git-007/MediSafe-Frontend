---
inclusion: always
---

# MediSafe Design System

## Stack
- React 18 + Vite 5
- Tailwind CSS v3 (class dark mode) + tailwind-merge + clsx
- Framer Motion for animation (respect `prefers-reduced-motion`)
- Lucide React for all icons
- TanStack Query v5 for server state
- Zustand for global UI state (theme, sidebar)
- React Hook Form + Zod for all forms
- Sonner for toasts
- react-dropzone for file upload
- Recharts for charts
- date-fns for date formatting
- react-error-boundary at route level

## Color System

All severity colors are defined once in `tailwind.config.js` and imported only via `src/utils/severityColor.js`. Never hard-code hex values for severity in components.

| Token | Tailwind key | Usage |
|---|---|---|
| Safe | `safe-*` | green-600 family |
| Caution | `caution-*` | amber-600 family |
| Dangerous | `dangerous-*` | red-600 family |
| Brand | `brand-*` | sky-blue family |
| Teal accent | `teal-*` | teal family |

## Typography
- Font: Inter (Google Fonts, preloaded in index.html)
- Scale: xs / sm / base / lg / xl / 2xl / 3xl / 4xl
- Line height: generous (leading-relaxed) for medical copy
- Font weight: 400 body, 500 labels, 600 headings, 700 page titles

## Spacing
- 8px base grid
- Page containers: `page-container` (max-w-2xl) and `page-container-wide` (max-w-4xl)
- Card padding: p-5 (mobile), p-6 (desktop)

## Components

### Primitives (src/components/ui/)
- `Button` — variant: primary | secondary | ghost | destructive; size: sm | md | lg
- `Card` — surface wrapper with shadow and dark-mode border
- `Input` — with error state, icon slot, label
- `Badge` — severity pill (icon + text), status pill
- `Skeleton` — shimmer bars and card shapes
- `Dialog` — Radix-based modal for confirmations

### Domain (src/components/)
- `Navbar` — sticky, scroll shadow, mobile drawer, dark toggle, user menu
- `DrugCard` — severity-colored card with animated interaction expand
- `SeverityBadge` — icon + text pill with tooltip explanation
- `Loader` — full-screen overlay or inline spinner
- `EmptyState` — icon + title + description + optional CTA
- `ErrorState` — icon + message + retry button
- `ConfirmDialog` — wraps Dialog for destructive confirmations
- `PageTransition` — Framer Motion wrapper for route-level enter animation
- `ErrorFallback` — react-error-boundary fallback

## Folder Conventions
- `src/components/` — dumb/reusable UI, no direct API calls
- `src/components/ui/` — base primitives (Button, Card, Input, Badge, Skeleton, Dialog)
- `src/pages/` — route-level screens; compose components + hooks
- `src/services/` — all axios calls, one file per domain
- `src/context/` — global providers (AuthContext only)
- `src/store/` — Zustand stores (uiStore)
- `src/hooks/` — custom hooks; components never call axios directly
- `src/utils/` — pure helpers only (cn, severityColor, formatDate, validators)

## Animation Rules
- Page transitions: 200ms fade + 12px y-slide
- List stagger: 50ms delay per item, 150ms duration
- Expand/collapse: 180ms ease-in-out
- Always check `useReducedMotion()` and set `duration: 0` when true
- Never animate > 300ms for interactive feedback

## Accessibility
- All interactive elements must have `focus-visible` rings (defined in index.css)
- Icon-only buttons must have `aria-label`
- Color is never the only signal — severity always carries icon + text
- ARIA roles: `role="alert"` for errors, `role="status"` for badges, `role="note"` for disclaimers
- `aria-busy` + `aria-label` on skeleton containers

## Dark Mode
- Strategy: `class` on `<html>`
- Persisted in Zustand (`uiStore`) via localStorage
- Defaults to `prefers-color-scheme` on first visit
- Toggle in Navbar (desktop + mobile)
