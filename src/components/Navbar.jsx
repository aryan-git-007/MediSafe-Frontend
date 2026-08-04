import React, { useState, useEffect } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ShieldPlus, Upload, History, LogOut, Menu, X, Moon, Sun } from 'lucide-react'
import { useAuth } from '../hooks/useAuth'
import { useUIStore } from '../store/uiStore'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { cn } from '../utils/cn'

export default function Navbar() {
  const { user, logout }        = useAuth()
  const navigate                = useNavigate()
  const { theme, toggleTheme }  = useUIStore()
  const reduced                 = useReducedMotion()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  // Scroll shadow
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close mobile menu on route change
  function handleLogout() {
    logout()
    navigate('/login')
    setMenuOpen(false)
  }

  const navLinkClass = ({ isActive }) =>
    cn(
      'flex items-center gap-1.5 text-sm font-medium px-1 py-0.5 border-b-2 transition-smooth',
      isActive
        ? 'text-brand-700 dark:text-brand-300 border-brand-600 dark:border-brand-400'
        : 'text-slate-600 dark:text-slate-400 border-transparent hover:text-brand-700 dark:hover:text-brand-300 hover:border-brand-300'
    )

  const mobileNavClass = ({ isActive }) =>
    cn(
      'flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium transition-smooth',
      isActive
        ? 'bg-brand-50 dark:bg-brand-900/30 text-brand-700 dark:text-brand-300'
        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
    )

  const dur = reduced ? 0 : 0.18

  return (
    <nav
      className={cn(
        'bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700',
        'sticky top-0 z-40 transition-shadow duration-200',
        scrolled && 'shadow-md'
      )}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">

          {/* ── Logo ─────────────────────────────────────────────────────── */}
          <Link
            to="/"
            className="flex items-center gap-2.5 rounded-lg focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
            aria-label="MediSafe home"
          >
            <div
              className="w-8 h-8 bg-gradient-to-br from-brand-500 to-teal-500 rounded-lg flex items-center justify-center flex-shrink-0"
              aria-hidden="true"
            >
              <ShieldPlus className="w-[18px] h-[18px] text-white" strokeWidth={2.5} />
            </div>
            <span className="text-xl font-bold text-slate-800 dark:text-slate-100">
              Medi<span className="text-brand-600 dark:text-brand-400">Safe</span>
            </span>
          </Link>

          {/* ── Desktop nav ──────────────────────────────────────────────── */}
          {user && (
            <div className="hidden sm:flex items-center gap-6">
              <NavLink to="/upload"  className={navLinkClass}>
                <Upload  className="w-4 h-4" aria-hidden="true" /> Upload
              </NavLink>
              <NavLink to="/history" className={navLinkClass}>
                <History className="w-4 h-4" aria-hidden="true" /> History
              </NavLink>

              <div className="flex items-center gap-2 ml-4 pl-4 border-l border-slate-200 dark:border-slate-700">
                <ThemeToggle theme={theme} toggle={toggleTheme} />

                <span className="text-sm text-slate-500 dark:text-slate-400 max-w-[120px] truncate hidden md:block">
                  {user.name || user.email}
                </span>

                <button
                  onClick={handleLogout}
                  className={cn(
                    'flex items-center gap-1.5 text-sm font-medium',
                    'text-white bg-brand-600 hover:bg-brand-700 active:bg-brand-800',
                    'px-3.5 py-1.5 rounded-lg transition-smooth',
                    'focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2'
                  )}
                >
                  <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                  Log out
                </button>
              </div>
            </div>
          )}

          {/* ── Mobile controls ──────────────────────────────────────────── */}
          {user && (
            <div className="sm:hidden flex items-center gap-1">
              <ThemeToggle theme={theme} toggle={toggleTheme} />
              <button
                className="p-2 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-smooth focus-visible:ring-2 focus-visible:ring-brand-500"
                onClick={() => setMenuOpen((v) => !v)}
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              >
                {menuOpen
                  ? <X    className="w-5 h-5" aria-hidden="true" />
                  : <Menu className="w-5 h-5" aria-hidden="true" />
                }
              </button>
            </div>
          )}
        </div>
      </div>

      {/* ── Mobile drawer ────────────────────────────────────────────────── */}
      <AnimatePresence>
        {user && menuOpen && (
          <motion.div
            id="mobile-menu"
            key="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: dur }}
            className="sm:hidden overflow-hidden bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800"
          >
            <div className="px-4 py-3 space-y-1">
              <NavLink to="/upload"  className={mobileNavClass} onClick={() => setMenuOpen(false)}>
                <Upload  className="w-4 h-4" aria-hidden="true" /> Upload Prescription
              </NavLink>
              <NavLink to="/history" className={mobileNavClass} onClick={() => setMenuOpen(false)}>
                <History className="w-4 h-4" aria-hidden="true" /> History
              </NavLink>

              <hr className="border-slate-100 dark:border-slate-800 my-1" />

              <p className="px-3 text-xs text-slate-400 dark:text-slate-500 truncate">
                {user.name || user.email}
              </p>

              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium text-dangerous-600 hover:bg-dangerous-50 dark:hover:bg-dangerous-900/20 transition-smooth"
              >
                <LogOut className="w-4 h-4" aria-hidden="true" />
                Log out
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}

function ThemeToggle({ theme, toggle }) {
  const resolved = theme ?? 'light'
  return (
    <button
      onClick={toggle}
      className="p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-smooth focus-visible:ring-2 focus-visible:ring-brand-500"
      aria-label={`Switch to ${resolved === 'light' ? 'dark' : 'light'} mode`}
    >
      {resolved === 'light'
        ? <Moon className="w-4 h-4" aria-hidden="true" />
        : <Sun  className="w-4 h-4" aria-hidden="true" />
      }
    </button>
  )
}
