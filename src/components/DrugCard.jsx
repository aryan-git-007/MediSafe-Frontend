import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { AlertTriangle, CheckCircle2, ChevronDown, ArrowRight } from 'lucide-react'
import SeverityBadge from './SeverityBadge'
import { cn } from '../utils/cn'
import { severityClasses } from '../utils/severityColor'
import { useReducedMotion } from '../hooks/useReducedMotion'

/**
 * Drug result card.
 * Props:
 *   drug   – { id, name, brandName, severity, interactions[] }
 *   index  – stagger position (0-based); drives entrance delay
 */
export default function DrugCard({ drug, index = 0 }) {
  const [expanded, setExpanded] = useState(false)
  const reduced         = useReducedMotion()
  const cls             = severityClasses(drug.severity)
  const hasInteractions = drug.interactions?.length > 0
  const dur             = reduced ? 0 : 0.15
  const staggerDelay    = reduced ? 0 : index * 0.05

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: reduced ? 0 : 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: dur, delay: staggerDelay, ease: 'easeOut' }}
      className={cn(
        'bg-white dark:bg-slate-800 rounded-2xl shadow-card overflow-hidden',
        'border border-slate-100 dark:border-slate-700',
        'hover:shadow-card-hover transition-shadow duration-200',
        cls.card
      )}
    >
      {/* ── Body ──────────────────────────────────────────────────────── */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="text-base font-semibold text-slate-800 dark:text-slate-100 truncate">
              {drug.name}
            </h3>
            {drug.brandName && (
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                {drug.brandName}
              </p>
            )}
          </div>
          <SeverityBadge severity={drug.severity} size="sm" />
        </div>

        {hasInteractions ? (
          <button
            onClick={() => setExpanded((v) => !v)}
            className={cn(
              'mt-4 flex items-center gap-2 text-sm font-medium',
              'text-caution-text hover:text-caution-700 dark:text-caution-500',
              'transition-smooth focus-visible:ring-2 focus-visible:ring-caution-500 rounded'
            )}
            aria-expanded={expanded}
            aria-controls={`interactions-${drug.id}`}
          >
            <AlertTriangle className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
            {drug.interactions.length} interaction{drug.interactions.length > 1 ? 's' : ''} found
            <ChevronDown
              className={cn('w-4 h-4 transition-transform duration-200', expanded && 'rotate-180')}
              aria-hidden="true"
            />
          </button>
        ) : (
          <p className="mt-3 text-sm text-safe-text flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
            No interactions detected
          </p>
        )}
      </div>

      {/* ── Expanded interactions ──────────────────────────────────────── */}
      <AnimatePresence>
        {expanded && hasInteractions && (
          <motion.div
            id={`interactions-${drug.id}`}
            key="interactions"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.18, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="bg-caution-bg dark:bg-caution-900/20 border-t border-caution-border px-5 py-4 space-y-3">
              {drug.interactions.map((ix, i) => (
                <div key={i} className="flex gap-3">
                  <span
                    className="mt-1.5 w-1.5 h-1.5 rounded-full bg-caution-600 flex-shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                      Interacts with {ix.withDrug}
                    </p>
                    <p className="text-sm text-slate-600 dark:text-slate-300 mt-0.5 leading-relaxed">
                      {ix.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Footer ────────────────────────────────────────────────────── */}
      <div className="px-5 py-3 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-700">
        <Link
          to={`/drugs/${drug.id}`}
          className={cn(
            'inline-flex items-center gap-1 text-sm font-medium group',
            'text-brand-600 hover:text-brand-800 dark:text-brand-400 dark:hover:text-brand-200',
            'transition-smooth focus-visible:ring-2 focus-visible:ring-brand-500 rounded'
          )}
        >
          View full drug info
          <ArrowRight
            className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>
    </motion.div>
  )
}
