import React from 'react'
import { AlertTriangle, RotateCcw } from 'lucide-react'

export default function ErrorFallback({ error, resetErrorBoundary }) {
  return (
    <div
      role="alert"
      className="flex flex-col items-center justify-center min-h-[40vh] px-6 py-16 text-center"
    >
      <div className="w-16 h-16 bg-dangerous-50 rounded-2xl flex items-center justify-center mb-5">
        <AlertTriangle className="w-8 h-8 text-dangerous-600" aria-hidden="true" />
      </div>
      <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-2">
        Something went wrong
      </h2>
      <p className="text-slate-500 dark:text-slate-400 text-sm mb-6 max-w-sm">
        {error?.message || 'An unexpected error occurred. Please try again.'}
      </p>
      {resetErrorBoundary && (
        <button onClick={resetErrorBoundary} className="btn-primary">
          <RotateCcw className="w-4 h-4" aria-hidden="true" />
          Try again
        </button>
      )}
    </div>
  )
}
