import React, { useState, useMemo } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Info, ChevronLeft, RotateCcw, History, Search, X,
  CheckCircle, AlertTriangle, AlertOctagon, 
  Shield, ShieldAlert, ShieldCheck,
  BarChart3, TrendingUp, Download,
  Filter, Grid3x3, List
} from 'lucide-react'
import DrugCard from '../components/DrugCard'
import SeverityBadge from '../components/SeverityBadge'
import EmptyState from '../components/EmptyState'
import { formatDateTime } from '../utils/formatDate'
import { usePageTitle } from '../hooks/usePageTitle'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { useDebounce } from '../hooks/useDebounce'
import { cn } from '../utils/cn'

const DEMO_RESULTS = {
  drugs: [
    { id: 'd1', name: 'Metformin', brandName: 'Glucophage', severity: 'safe', interactions: [] },
    { id: 'd2', name: 'Lisinopril', brandName: 'Prinivil', severity: 'caution', interactions: [
      { withDrug: 'Aspirin', description: 'NSAIDs like Aspirin may reduce the blood-pressure-lowering effect of Lisinopril and can increase the risk of kidney problems when taken together regularly.' },
    ]},
    { id: 'd3', name: 'Atorvastatin', brandName: 'Lipitor', severity: 'safe', interactions: [] },
    { id: 'd4', name: 'Aspirin', brandName: 'Bayer Aspirin', severity: 'caution', interactions: [
      { withDrug: 'Lisinopril', description: 'NSAIDs like Aspirin may reduce the blood-pressure-lowering effect of Lisinopril and can increase the risk of kidney problems when taken together regularly.' },
    ]},
  ],
  overallSeverity: 'caution',
  summary: 'Two of your medications may interact. Please review the highlighted items and consult your pharmacist or doctor.',
  checkedAt: new Date().toISOString(),
}

const FILTER_OPTIONS = ['all', 'safe', 'caution', 'dangerous']

const SUMMARY_STYLES = {
  safe: {
    bg: 'bg-emerald-50 dark:bg-emerald-950/20',
    border: 'border-emerald-200 dark:border-emerald-800',
    text: 'text-emerald-700 dark:text-emerald-400',
    icon: CheckCircle,
  },
  caution: {
    bg: 'bg-amber-50 dark:bg-amber-950/20',
    border: 'border-amber-200 dark:border-amber-800',
    text: 'text-amber-700 dark:text-amber-400',
    icon: AlertTriangle,
  },
  dangerous: {
    bg: 'bg-red-50 dark:bg-red-950/20',
    border: 'border-red-200 dark:border-red-800',
    text: 'text-red-700 dark:text-red-400',
    icon: AlertOctagon,
  },
}

function StatCard({ count, label, variant, active, onClick }) {
  const styles = {
    safe: {
      bg: 'bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800',
      ring: 'ring-emerald-500',
    },
    caution: {
      bg: 'bg-amber-50 dark:bg-amber-950/20 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-800',
      ring: 'ring-amber-500',
    },
    dangerous: {
      bg: 'bg-red-50 dark:bg-red-950/20 text-red-700 dark:text-red-400 border-red-200 dark:border-red-800',
      ring: 'ring-red-500',
    },
  }
  const style = styles[variant]
  
  return (
    <button
      onClick={onClick}
      className={cn(
        'rounded-2xl border p-4 text-center transition-all hover:scale-105',
        style.bg,
        active && cn('ring-2 ring-offset-2', style.ring)
      )}
      aria-pressed={active}
    >
      <p className="text-2xl font-bold">{count}</p>
      <p className="text-xs font-medium mt-0.5 uppercase tracking-wider">{label}</p>
    </button>
  )
}

export default function Results() {
  const location = useLocation()
  const navigate = useNavigate()
  const reduced = useReducedMotion()
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [viewMode, setViewMode] = useState('grid')
  const debouncedSearch = useDebounce(search, 250)
  usePageTitle('Interaction Results')

  const results = location.state?.results ?? DEMO_RESULTS
  const { drugs = [], overallSeverity = 'safe', summary = '', checkedAt } = results

  const safeCount = drugs.filter((d) => d.severity === 'safe').length
  const cautionCount = drugs.filter((d) => d.severity === 'caution').length
  const dangerousCount = drugs.filter((d) => d.severity === 'dangerous').length

  const filtered = useMemo(() => {
    let list = drugs
    if (filter !== 'all') list = list.filter((d) => d.severity === filter)
    if (debouncedSearch.trim()) {
      const q = debouncedSearch.toLowerCase()
      list = list.filter(
        (d) => d.name.toLowerCase().includes(q) || d.brandName?.toLowerCase().includes(q)
      )
    }
    return list
  }, [drugs, filter, debouncedSearch])

  const severityInfo = SUMMARY_STYLES[overallSeverity] || SUMMARY_STYLES.safe
  const SeverityIcon = severityInfo.icon

  const dangerousNames = drugs.filter((d) => d.severity === 'dangerous').map((d) => d.name)
  const cautionNames = drugs.filter((d) => d.severity === 'caution').map((d) => d.name)

  const bannerMsg = dangerousCount > 0
    ? `${dangerousCount} dangerous interaction${dangerousCount > 1 ? 's' : ''} found — immediate review needed.`
    : cautionCount > 0
    ? `${cautionCount} caution flag${cautionCount > 1 ? 's' : ''} detected. Consult your pharmacist.`
    : 'No interactions detected in this combination.'

  return (
    <motion.div
      className="min-h-screen bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {/* Navigation */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => navigate('/review')}
            className="group flex items-center gap-2 text-sm text-slate-500 hover:text-brand-600 dark:hover:text-brand-400 transition-all"
          >
            <ChevronLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
            Back
          </button>
          <button className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all">
            <Download className="w-4 h-4" />
          </button>
        </div>

        {/* Disclaimer */}
        <div className="bg-brand-50 dark:bg-brand-900/20 border border-brand-200 dark:border-brand-800 rounded-2xl p-4 flex gap-3 mb-6">
          <Info className="w-5 h-5 text-brand-600 dark:text-brand-400 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-brand-700 dark:text-brand-300 leading-relaxed">
            <strong>Important:</strong> This tool does not replace professional medical advice.
            Consult a doctor or pharmacist for any flagged interaction.
          </p>
        </div>

        {/* Summary Banner */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className={cn(
            'rounded-2xl border p-4 mb-6 flex items-center gap-3',
            severityInfo.bg,
            severityInfo.border
          )}
        >
          <SeverityIcon className={cn("w-5 h-5", severityInfo.text)} />
          <p className={cn("text-sm font-medium", severityInfo.text)}>{bannerMsg}</p>
        </motion.div>

        {/* Header */}
        <div className="mb-6">
          <div className="flex items-start justify-between flex-wrap gap-3">
            <div>
              <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">
                Interaction Results
              </h1>
              {checkedAt && (
                <p className="text-sm text-slate-400 dark:text-slate-500 mt-1">
                  Checked {formatDateTime(checkedAt)}
                </p>
              )}
            </div>
            <SeverityBadge severity={overallSeverity} size="lg" showIcon />
          </div>
          {summary && (
            <p className="text-slate-600 dark:text-slate-300 mt-3 text-base leading-relaxed">
              {summary}
            </p>
          )}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <StatCard 
            count={safeCount} 
            label="Safe" 
            variant="safe" 
            active={filter === 'safe'} 
            onClick={() => setFilter(f => f === 'safe' ? 'all' : 'safe')} 
          />
          <StatCard 
            count={cautionCount} 
            label="Caution" 
            variant="caution" 
            active={filter === 'caution'} 
            onClick={() => setFilter(f => f === 'caution' ? 'all' : 'caution')} 
          />
          <StatCard 
            count={dangerousCount} 
            label="Dangerous" 
            variant="dangerous" 
            active={filter === 'dangerous'} 
            onClick={() => setFilter(f => f === 'dangerous' ? 'all' : 'dangerous')} 
          />
        </div>

        {/* Search & View Controls */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search medicines…"
              className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all"
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-all"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setViewMode('grid')}
              className={cn(
                "p-2.5 rounded-xl border transition-all",
                viewMode === 'grid'
                  ? "bg-brand-600 text-white border-brand-600"
                  : "border-slate-200 dark:border-slate-700 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              )}
            >
              <Grid3x3 className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={cn(
                "p-2.5 rounded-xl border transition-all",
                viewMode === 'list'
                  ? "bg-brand-600 text-white border-brand-600"
                  : "border-slate-200 dark:border-slate-700 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              )}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Drug Cards */}
        <AnimatePresence mode="wait">
          {filtered.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <EmptyState
                icon={Search}
                title="No medicines match"
                description="Try adjusting your search or removing the severity filter."
                action={{ label: 'Clear filters', onClick: () => { setFilter('all'); setSearch('') } }}
              />
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className={cn(
                "grid gap-4",
                viewMode === 'grid' ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1"
              )}
            >
              {filtered.map((drug, i) => (
                <motion.div
                  key={drug.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <DrugCard drug={drug} index={i} />
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Actions */}
        <div className="mt-10 flex flex-col sm:flex-row gap-3">
          <button 
            onClick={() => navigate('/upload')} 
            className="flex-1 btn-secondary justify-center py-3.5"
          >
            <RotateCcw className="w-4 h-4" />
            Check Another
          </button>
          <button 
            onClick={() => navigate('/history')} 
            className="flex-1 btn-primary justify-center py-3.5"
          >
            <History className="w-4 h-4" />
            View History
          </button>
        </div>

        {/* Footer Disclaimer */}
        <p className="text-xs text-slate-400 text-center mt-8 leading-relaxed">
          MediSafe is a safety-awareness tool only. Always consult a qualified doctor or pharmacist
          before making any medication decisions.
        </p>
      </div>
    </motion.div>
  )
}