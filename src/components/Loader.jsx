import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '../utils/cn'

/**
 * Loader variants:
 *  - overlay (default): fixed full-screen overlay with backdrop blur
 *  - inline:            centered in its container, no overlay
 *  - skeleton:          pass children to render shimmer skeleton wrappers
 */
export default function Loader({ message = 'Processing…', inline = false, className }) {
  const spinner = (
    <div className={cn('flex flex-col items-center gap-4', className)}>
      <div className="relative w-12 h-12" role="status" aria-label={message}>
        <div className="absolute inset-0 rounded-full border-4 border-brand-100 dark:border-brand-900" />
        <div className="absolute inset-0 rounded-full border-4 border-t-brand-600 animate-spin" />
      </div>
      <p className="text-brand-700 dark:text-brand-300 font-medium text-base">{message}</p>
    </div>
  )

  if (inline) {
    return <div className="flex justify-center py-16">{spinner}</div>
  }

  return (
    <AnimatePresence>
      <motion.div
        key="loader-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm"
      >
        {spinner}
      </motion.div>
    </AnimatePresence>
  )
}

/** Skeleton shimmer bar */
export function SkeletonLine({ className }) {
  return <div className={cn('skeleton h-4', className)} aria-hidden="true" />
}

/** Skeleton card */
export function SkeletonCard({ className }) {
  return (
    <div className={cn('card p-5 space-y-3', className)} aria-hidden="true">
      <div className="flex justify-between items-start">
        <div className="space-y-2 flex-1">
          <SkeletonLine className="w-1/2 h-5" />
          <SkeletonLine className="w-1/3 h-3" />
        </div>
        <SkeletonLine className="w-16 h-6 rounded-full" />
      </div>
      <SkeletonLine className="w-3/4 h-3" />
    </div>
  )
}
