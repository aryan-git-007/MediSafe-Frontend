import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  ChevronLeft, AlertTriangle, Info, Pill, Zap, BookOpen, 
  Clock, Activity, CheckCircle, XCircle, AlertOctagon,
  Share2, Bookmark, ChevronDown
} from 'lucide-react'
import * as Tabs from '@radix-ui/react-tabs'
import { drugService } from '../services/drugService'
import SeverityBadge from '../components/SeverityBadge'
import { DrugDetailSkeleton } from '../components/ui/Skeleton'
import ErrorState from '../components/ErrorState'
import { usePageTitle } from '../hooks/usePageTitle'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { cn } from '../utils/cn'

const SEVERITY_EXPLAINER = {
  safe: {
    title: 'Safe to Use',
    icon: CheckCircle,
    color: 'text-emerald-600',
    bg: 'bg-emerald-50 dark:bg-emerald-950/20',
    border: 'border-emerald-200 dark:border-emerald-800',
    description: 'No clinically significant interactions have been identified. Continue as prescribed and report any unusual symptoms to your doctor.'
  },
  caution: {
    title: 'Proceed with Caution',
    icon: AlertTriangle,
    color: 'text-amber-600',
    bg: 'bg-amber-50 dark:bg-amber-950/20',
    border: 'border-amber-200 dark:border-amber-800',
    description: 'A potential interaction exists that may reduce effectiveness or increase side effects. Consult your pharmacist or prescriber.'
  },
  dangerous: {
    title: 'Dangerous Interaction',
    icon: AlertOctagon,
    color: 'text-red-600',
    bg: 'bg-red-50 dark:bg-red-950/20',
    border: 'border-red-200 dark:border-red-800',
    description: 'A clinically significant interaction was identified. Do NOT change or stop your medication without speaking to a qualified healthcare professional immediately.'
  }
}

const QuickStat = ({ icon: Icon, label, value, color }) => (
  <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
    <div className={cn("p-2 rounded-lg", color)}>
      <Icon className="w-4 h-4" />
    </div>
    <div>
      <p className="text-xs text-slate-500 dark:text-slate-400">{label}</p>
      <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">{value}</p>
    </div>
  </div>
)

export default function DrugDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const reduced = useReducedMotion()
  const [isBookmarked, setIsBookmarked] = useState(false)
  const [activeTab, setActiveTab] = useState('overview')

  const { data: drug, isLoading, error, refetch } = useQuery({
    queryKey: ['drug', id],
    queryFn: () => drugService.getDrug(id),
    staleTime: 1000 * 60 * 10,
  })

  usePageTitle(drug?.name ?? 'Drug Detail')

  if (isLoading) return <DrugDetailSkeleton />

  if (error || !drug) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center p-4">
        <ErrorState message={error?.message || 'Could not load drug information.'} onRetry={refetch} />
      </div>
    )
  }

  const severityInfo = SEVERITY_EXPLAINER[drug.severity ?? 'safe']
  const SeverityIcon = severityInfo.icon

  return (
    <motion.div
      className="min-h-screen bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: reduced ? 0 : 0.3 }}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {/* Navigation */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => navigate(-1)}
            className="group flex items-center gap-2 px-4 py-2 rounded-xl text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
          >
            <ChevronLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
            <span className="text-sm font-medium">Back</span>
          </button>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsBookmarked(!isBookmarked)}
              className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
            >
              <Bookmark className={cn("w-5 h-5", isBookmarked && "fill-brand-500 text-brand-500")} />
            </button>
            <button className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all">
              <Share2 className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Hero Card */}
        <motion.div
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 via-brand-700 to-indigo-600 shadow-xl shadow-brand-500/20"
          initial={{ y: reduced ? 0 : 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: reduced ? 0 : 0.1 }}
        >
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full blur-2xl" />
          
          <div className="relative p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 bg-white/20 rounded-full text-white/90 text-xs font-medium backdrop-blur-sm">
                    {drug.drugClass || 'Medication'}
                  </span>
                </div>
                <h1 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
                  {drug.name}
                </h1>
                {drug.brandName && (
                  <p className="text-brand-100 text-lg">{drug.brandName}</p>
                )}
              </div>
              <div className="flex-shrink-0">
                <SeverityBadge severity={drug.severity} size="lg" showIcon />
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6">
              <QuickStat 
                icon={Clock} 
                label="Last Updated" 
                value={drug.updatedAt ? new Date(drug.updatedAt).toLocaleDateString() : 'N/A'}
                color="bg-white/20 text-white"
              />
              <QuickStat 
                icon={Activity} 
                label="Status" 
                value={drug.severity === 'safe' ? 'Low Risk' : drug.severity === 'caution' ? 'Moderate Risk' : 'High Risk'}
                color="bg-white/20 text-white"
              />
              <QuickStat 
                icon={Pill} 
                label="Dosage" 
                value={drug.commonDose || 'As prescribed'}
                color="bg-white/20 text-white"
              />
              <QuickStat 
                icon={Zap} 
                label="Interactions" 
                value={`${drug.interactions?.length || 0} known`}
                color="bg-white/20 text-white"
              />
            </div>
          </div>
        </motion.div>

        {/* Severity Explainer */}
        <motion.div
          className={cn(
            "mt-6 rounded-2xl border p-5 flex items-start gap-4",
            severityInfo.bg,
            severityInfo.border
          )}
          initial={{ y: reduced ? 0 : 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: reduced ? 0 : 0.15 }}
        >
          <div className={cn("p-2 rounded-xl", severityInfo.bg)}>
            <SeverityIcon className={cn("w-5 h-5", severityInfo.color)} />
          </div>
          <div>
            <h3 className={cn("font-semibold", severityInfo.color)}>{severityInfo.title}</h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-0.5 leading-relaxed">
              {severityInfo.description}
            </p>
          </div>
        </motion.div>

        {/* Tabs Section */}
        <motion.div
          className="mt-8"
          initial={{ y: reduced ? 0 : 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: reduced ? 0 : 0.2 }}
        >
          <Tabs.Root value={activeTab} onValueChange={setActiveTab}>
            <Tabs.List className="flex gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-2xl mb-6">
              {[
                { value: 'overview', label: 'Overview', icon: BookOpen },
                { value: 'interactions', label: 'Interactions', icon: Zap },
                { value: 'dosage', label: 'Dosage & Notes', icon: Pill },
              ].map(({ value, label, icon: Icon }) => (
                <Tabs.Trigger key={value} value={value} asChild>
                  <button className={cn(
                    'flex-1 flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium rounded-xl transition-all',
                    'focus-visible:ring-2 focus-visible:ring-brand-500 focus:outline-none',
                    activeTab === value
                      ? 'bg-white dark:bg-slate-700 text-brand-700 dark:text-brand-300 shadow-lg shadow-slate-200/50 dark:shadow-slate-900/50'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                  )}>
                    <Icon className="w-4 h-4" />
                    <span className="hidden sm:inline">{label}</span>
                  </button>
                </Tabs.Trigger>
              ))}
            </Tabs.List>

            <AnimatePresence mode="wait">
              {/* Overview Tab */}
              {activeTab === 'overview' && (
                <motion.div
                  key="overview"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4"
                >
                  <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-slate-700">
                    <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3">
                      What it's used for
                    </h3>
                    <p className="text-slate-700 dark:text-slate-200 leading-relaxed">
                      {drug.usage || 'Information about this medication is being updated.'}
                    </p>
                  </div>

                  {drug.sideEffects?.length > 0 && (
                    <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-slate-700">
                      <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-4">
                        Common Side Effects
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {drug.sideEffects.map((effect, i) => (
                          <div key={i} className="flex items-center gap-2 p-2 rounded-lg bg-slate-50 dark:bg-slate-700/50">
                            <span className="w-1.5 h-1.5 rounded-full bg-brand-400" />
                            <span className="text-sm text-slate-600 dark:text-slate-300">{effect}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {drug.manufacturer && (
                    <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-slate-700">
                      <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                        Manufacturer
                      </h3>
                      <p className="text-slate-700 dark:text-slate-200">{drug.manufacturer}</p>
                    </div>
                  )}
                </motion.div>
              )}

              {/* Interactions Tab */}
              {activeTab === 'interactions' && (
                <motion.div
                  key="interactions"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  {drug.interactions?.length > 0 ? (
                    <div className="space-y-3">
                      {drug.interactions.map((ix, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.05 }}
                          className="bg-white dark:bg-slate-800 rounded-2xl p-5 shadow-sm border-l-4 border-l-amber-500 border border-slate-200 dark:border-slate-700"
                        >
                          <div className="flex items-start gap-3">
                            <div className="p-2 bg-amber-50 dark:bg-amber-950/30 rounded-xl">
                              <AlertTriangle className="w-4 h-4 text-amber-600" />
                            </div>
                            <div>
                              <p className="font-semibold text-slate-800 dark:text-slate-200">
                                Interacts with {ix.withDrug}
                              </p>
                              <p className="text-sm text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                                {ix.description}
                              </p>
                              {ix.severity && (
                                <span className={cn(
                                  "inline-block mt-2 text-xs font-medium px-2 py-1 rounded-full",
                                  ix.severity === 'dangerous' ? 'bg-red-100 text-red-700 dark:bg-red-950/40 dark:text-red-400' :
                                  ix.severity === 'caution' ? 'bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400' :
                                  'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400'
                                )}>
                                  {ix.severity}
                                </span>
                              )}
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  ) : (
                    <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 text-center border border-slate-200 dark:border-slate-700">
                      <div className="w-16 h-16 bg-emerald-50 dark:bg-emerald-950/30 rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <CheckCircle className="w-8 h-8 text-emerald-500" />
                      </div>
                      <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200">
                        No Known Interactions
                      </h3>
                      <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                        This medication has no documented interactions in our database.
                      </p>
                    </div>
                  )}
                </motion.div>
              )}

              {/* Dosage Tab */}
              {activeTab === 'dosage' && (
                <motion.div
                  key="dosage"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4"
                >
                  {drug.commonDose && (
                    <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-slate-700">
                      <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                        Typical Dosage
                      </h3>
                      <p className="text-lg font-medium text-slate-800 dark:text-slate-200">
                        {drug.commonDose}
                      </p>
                    </div>
                  )}

                  {drug.dosageForm && (
                    <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-slate-700">
                      <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                        Dosage Form
                      </h3>
                      <p className="text-slate-700 dark:text-slate-200">{drug.dosageForm}</p>
                    </div>
                  )}

                  {drug.notes && (
                    <div className="bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800 rounded-2xl p-5">
                      <div className="flex items-start gap-3">
                        <AlertOctagon className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                        <div>
                          <h3 className="font-semibold text-amber-800 dark:text-amber-400">
                            Important Notes
                          </h3>
                          <p className="text-sm text-amber-700 dark:text-amber-300 mt-1 leading-relaxed">
                            {drug.notes}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </Tabs.Root>
        </motion.div>

        {/* Disclaimer */}
        <motion.div
          className="mt-8 p-5 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-700"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: reduced ? 0 : 0.3 }}
        >
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-slate-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-medium text-slate-600 dark:text-slate-400">
                Medical Disclaimer
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-500 mt-0.5 leading-relaxed">
                This information is for educational purposes only. Always consult your doctor or 
                pharmacist before starting, stopping, or adjusting any medication.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Related Actions */}
        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <button
            onClick={() => navigate('/upload')}
            className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-700 dark:text-slate-200 font-medium hover:bg-slate-50 dark:hover:bg-slate-700 transition-all shadow-sm"
          >
            <Pill className="w-4 h-4" />
            Check Another Drug
          </button>
        </div>
      </div>
    </motion.div>
  )
}