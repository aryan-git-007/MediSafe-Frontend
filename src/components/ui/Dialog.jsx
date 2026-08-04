import React from 'react'
import * as RadixDialog from '@radix-ui/react-dialog'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import { cn } from '../../utils/cn'
import { useReducedMotion } from '../../hooks/useReducedMotion'

/**
 * Accessible Dialog built on Radix.
 *
 * Usage:
 *   <Dialog open={open} onOpenChange={setOpen}>
 *     <DialogTrigger asChild><Button>Open</Button></DialogTrigger>
 *     <DialogContent title="Confirm">…</DialogContent>
 *   </Dialog>
 */
export const Dialog        = RadixDialog.Root
export const DialogTrigger = RadixDialog.Trigger
export const DialogClose   = RadixDialog.Close

export function DialogContent({ title, description, className, children, showClose = true }) {
  const reduced = useReducedMotion()
  const dur = reduced ? 0 : 0.18

  return (
    <RadixDialog.Portal>
      <AnimatePresence>
        <RadixDialog.Overlay asChild>
          <motion.div
            key="dialog-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: dur }}
            className="fixed inset-0 z-50 bg-black/40 dark:bg-black/60 backdrop-blur-sm"
          />
        </RadixDialog.Overlay>

        <RadixDialog.Content asChild>
          <motion.div
            key="dialog-content"
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: dur, ease: 'easeOut' }}
            className={cn(
              'fixed left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2',
              'w-full max-w-md',
              'bg-white dark:bg-slate-800 rounded-2xl shadow-card-lg',
              'border border-slate-100 dark:border-slate-700',
              'p-6 focus:outline-none',
              className
            )}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                {title && (
                  <RadixDialog.Title className="text-lg font-bold text-slate-800 dark:text-slate-100">
                    {title}
                  </RadixDialog.Title>
                )}
                {description && (
                  <RadixDialog.Description className="mt-1 text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                    {description}
                  </RadixDialog.Description>
                )}
              </div>

              {showClose && (
                <RadixDialog.Close
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-smooth flex-shrink-0 focus-visible:ring-2 focus-visible:ring-brand-500"
                  aria-label="Close dialog"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </RadixDialog.Close>
              )}
            </div>

            {children}
          </motion.div>
        </RadixDialog.Content>
      </AnimatePresence>
    </RadixDialog.Portal>
  )
}
