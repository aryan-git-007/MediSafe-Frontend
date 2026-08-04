import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useForm, useFieldArray } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { motion, AnimatePresence } from 'framer-motion'
import { toast } from 'sonner'
import { 
  ChevronLeft, AlertTriangle, Plus, Trash2, 
  FlaskConical, AlertCircle, Edit3, Check,
  Info, Loader2, FileText
} from 'lucide-react'
import { prescriptionService } from '../services/prescriptionService'
import { usePageTitle } from '../hooks/usePageTitle'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { reviewSchema } from '../utils/validators'
import Loader from '../components/Loader'
import { cn } from '../utils/cn'

const DEFAULT_LINES = [
  { value: 'Metformin 500mg' },
  { value: 'Lisinopril 10mg' },
  { value: 'Atorvastatin 20mg' },
  { value: 'Aspirin 81mg' },
]

export default function ReviewText() {
  const location = useLocation()
  const navigate = useNavigate()
  const reduced = useReducedMotion()
  usePageTitle('Review Medicines')

  const rawLines = location.state?.lines ?? DEFAULT_LINES.map((l) => l.value)
  const preview = location.state?.preview ?? null

  const {
    register,
    control,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(reviewSchema),
    defaultValues: { lines: rawLines.map((v) => ({ value: v })) },
  })

  const { fields, append, remove } = useFieldArray({ control, name: 'lines' })

  async function onSubmit(data) {
    const drugNames = data.lines.map((l) => l.value.trim()).filter(Boolean)
    try {
      const results = await prescriptionService.checkInteractions(drugNames)
      toast.success('Interaction check complete')
      navigate('/results', { state: { results, preview } })
    } catch (err) {
      setError('root', { message: err.message || 'Interaction check failed. Please try again.' })
      toast.error('Check failed — please try again')
    }
  }

  return (
    <>
      {isSubmitting && <Loader message="Checking drug interactions…" />}

      <motion.div
        className="min-h-screen bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
          {/* Navigation */}
          <button
            type="button"
            onClick={() => navigate('/upload')}
            className="group flex items-center gap-2 text-sm text-slate-500 hover:text-brand-600 dark:hover:text-brand-400 transition-all mb-6"
          >
            <ChevronLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
            Back
          </button>

          {/* Header */}
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">
              Review Medicines
            </h1>
            <p className="text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
              OCR can sometimes misread handwriting. Correct any errors below before running the
              interaction check.
            </p>
          </div>

          {/* Warning */}
          <div className="bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800 rounded-2xl p-4 flex gap-3 mb-6">
            <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-amber-800 dark:text-amber-400">
                Accuracy matters
              </p>
              <p className="text-sm text-amber-700 dark:text-amber-300 leading-relaxed">
                A misread name could cause a missed or incorrect interaction warning.
                Verify every entry carefully.
              </p>
            </div>
          </div>

          {/* Prescription Preview */}
          {preview && (
            <div className="mb-6">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-2">
                <FileText className="w-3 h-3" />
                Your Prescription
              </p>
              <img
                src={preview}
                alt="Uploaded prescription"
                className="w-full max-h-48 object-contain rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-sm"
              />
            </div>
          )}

          {/* Root Error */}
          <AnimatePresence>
            {errors.root && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                role="alert"
                className="mb-4 flex items-start gap-2 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 rounded-xl px-4 py-3 text-sm"
              >
                <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                {errors.root.message}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                  Detected Medicines ({fields.length})
                </h2>
                <span className="text-xs text-slate-400 dark:text-slate-500">
                  {fields.filter(f => f.value.trim()).length} of {fields.length} filled
                </span>
              </div>

              <div className="space-y-3" role="list">
                <AnimatePresence>
                  {fields.map((field, idx) => (
                    <motion.div
                      key={field.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                      transition={{ duration: 0.15 }}
                      className="flex items-center gap-3"
                      role="listitem"
                    >
                      <span className="w-8 h-8 rounded-full bg-brand-100 dark:bg-brand-900/40 text-brand-700 dark:text-brand-300 text-xs font-bold flex items-center justify-center flex-shrink-0">
                        {idx + 1}
                      </span>

                      <div className="flex-1">
                        <div className="relative">
                          <Edit3 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                          <input
                            type="text"
                            placeholder={`Medicine name ${idx + 1}`}
                            className={cn(
                              "w-full pl-10 pr-4 py-2.5 rounded-xl border transition-all bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 placeholder:text-slate-400",
                              errors.lines?.[idx]?.value
                                ? "border-red-300 dark:border-red-700 focus:ring-red-500"
                                : "border-slate-200 dark:border-slate-700 focus:ring-brand-500 focus:border-transparent",
                              "focus:outline-none focus:ring-2"
                            )}
                            aria-label={`Medicine ${idx + 1}`}
                            aria-invalid={!!errors.lines?.[idx]?.value}
                            {...register(`lines.${idx}.value`)}
                          />
                        </div>
                        {errors.lines?.[idx]?.value && (
                          <p className="mt-1.5 text-sm text-red-600 dark:text-red-400 flex items-center gap-1" role="alert">
                            <AlertCircle className="w-3.5 h-3.5" />
                            {errors.lines[idx].value.message}
                          </p>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => remove(idx)}
                        disabled={fields.length === 1}
                        className="p-2 rounded-xl text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                        aria-label={`Remove medicine ${idx + 1}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              <button
                type="button"
                onClick={() => append({ value: '' })}
                className="mt-4 flex items-center gap-2 text-sm font-medium text-brand-600 dark:text-brand-400 hover:text-brand-700 dark:hover:text-brand-300 transition-all"
              >
                <Plus className="w-4 h-4" />
                Add Medicine
              </button>
            </div>

            {/* Actions */}
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 btn-primary justify-center py-4 text-base"
              >
                {isSubmitting ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    <FlaskConical className="w-4 h-4" />
                    Check Interactions
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Info */}
          <div className="mt-6 flex items-start gap-3 p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-700">
            <Info className="w-4 h-4 text-slate-400 flex-shrink-0 mt-0.5" />
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              <strong>Tip:</strong> Enter each medicine name on a separate line. Include brand names
              or generic names — our system will match them automatically.
            </p>
          </div>
        </div>
      </motion.div>
    </>
  )
}