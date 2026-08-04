import React, { forwardRef, useState } from 'react'
import { Eye, EyeOff, AlertCircle } from 'lucide-react'
import { cn } from '../../utils/cn'

/**
 * Input primitive.
 *
 * Props:
 *   label        – visible label text
 *   error        – error message string
 *   icon         – Lucide icon rendered on the left
 *   id           – ties label to input (required for a11y)
 *   passwordToggle – show eye icon to reveal password (use with type="password")
 */
const Input = forwardRef(function Input(
  { label, error, icon: Icon, id, className, type = 'text', passwordToggle = false, ...props },
  ref
) {
  const [visible, setVisible] = useState(false)
  const inputType = passwordToggle ? (visible ? 'text' : 'password') : type

  return (
    <div className="w-full">
      {label && (
        <label htmlFor={id} className="label">
          {label}
        </label>
      )}

      <div className="relative">
        {Icon && (
          <Icon
            className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none"
            aria-hidden="true"
          />
        )}

        <input
          ref={ref}
          id={id}
          type={inputType}
          className={cn(
            'input',
            Icon && 'pl-10',
            passwordToggle && 'pr-10',
            error && 'input-error',
            className
          )}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          {...props}
        />

        {passwordToggle && (
          <button
            type="button"
            onClick={() => setVisible((v) => !v)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-smooth focus-visible:ring-2 focus-visible:ring-brand-500 rounded"
            aria-label={visible ? 'Hide password' : 'Show password'}
          >
            {visible ? (
              <EyeOff className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Eye className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        )}
      </div>

      {error && (
        <p id={`${id}-error`} className="field-error" role="alert">
          <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  )
})

export default Input
