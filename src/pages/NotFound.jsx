import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ShieldPlus, Home, Upload, ArrowRight, Search } from 'lucide-react'
import { usePageTitle } from '../hooks/usePageTitle'
import { useReducedMotion } from '../hooks/useReducedMotion'

export default function NotFound() {
  usePageTitle('Page Not Found')
  const reduced = useReducedMotion()

  return (
    <motion.div
      className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-16"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <div className="max-w-md w-full text-center">
        {/* Illustration */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1, type: 'spring', stiffness: 200 }}
          className="w-28 h-28 bg-gradient-to-br from-brand-100 to-teal-100 dark:from-brand-900/30 dark:to-teal-900/30 rounded-3xl flex items-center justify-center mx-auto mb-8"
        >
          <Search className="w-14 h-14 text-brand-400 dark:text-brand-500" strokeWidth={1.5} />
        </motion.div>

        <h1 className="text-7xl font-bold text-slate-200 dark:text-slate-700 mb-2" aria-hidden="true">
          404
        </h1>
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-3">
          Page not found
        </h2>
        <p className="text-slate-500 dark:text-slate-400 text-base leading-relaxed mb-8">
          The page you're looking for doesn't exist or has been moved to a different URL.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to="/"
            className="btn-primary justify-center py-3"
          >
            <Home className="w-4 h-4" />
            Go home
          </Link>
          <Link
            to="/upload"
            className="btn-secondary justify-center py-3"
          >
            <Upload className="w-4 h-4" />
            Upload prescription
          </Link>
        </div>

        {/* Quick Links */}
        <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs text-slate-400 dark:text-slate-500 mb-3">
            Looking for something specific?
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {[
              { label: 'Check Interactions', path: '/upload' },
              { label: 'View History', path: '/history' },
              { label: 'Sign In', path: '/login' },
            ].map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="text-sm text-brand-600 dark:text-brand-400 hover:text-brand-700 dark:hover:text-brand-300 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}