import React, { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ResponsiveContainer, BarChart, Bar,
  XAxis, YAxis, Tooltip, CartesianGrid, Cell,
  LineChart, Line, Area
} from 'recharts'
import { 
  ClipboardList, Plus, ChevronRight, Search, X, 
  Calendar, TrendingUp, Activity, Filter, 
  SlidersHorizontal, Download, Eye
} from 'lucide-react'
import { drugService } from '../services/drugService'
import SeverityBadge from '../components/SeverityBadge'
import EmptyState from '../components/EmptyState'
import ErrorState from '../components/ErrorState'
import { HistoryRowSkeleton } from '../components/ui/Skeleton'
import { formatDate, formatShort } from '../utils/formatDate'
import { severityScore, severityClasses } from '../utils/severityColor'
import { usePageTitle } from '../hooks/usePageTitle'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { useDebounce } from '../hooks/useDebounce'
import { cn } from '../utils/cn'

const SEVERITY_COLORS = { safe: '#10b981', caution: '#f59e0b', dangerous: '#ef4444' }
const PAGE_SIZE = 5

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  const scoreMap = { 1: 'Safe', 2: 'Caution', 3: 'Dangerous' }
  const colorMap = { 1: 'text-emerald-600', 2: 'text-amber-600', 3: 'text-red-600' }
  const score = payload[0].value
  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 px-4 py-3 text-sm">
      <p className="font-semibold text-slate-700 dark:text-slate-200">{label}</p>
      <p className={cn('mt-0.5 font-bold', colorMap[score])}>{scoreMap[score]}</p>
    </div>
  )
}

function StatCard({ icon: Icon, label, value, trend, color }) {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-slate-200 dark:border-slate-700 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider">{label}</p>
          <p className="text-2xl font-bold text-slate-800 dark:text-slate-100 mt-1">{value}</p>
        </div>
        <div className={cn("p-3 rounded-xl", color)}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
      {trend && (
        <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-2 flex items-center gap-1">
          <TrendingUp className="w-3 h-3" />
          {trend}
        </p>
      )}
    </div>
  )
}

function buildMockResults(entry) {
  return {
    drugs: (entry.drugs || []).map((name, i) => ({
      id: `${entry.id}-${i}`,
      name,
      brandName: '',
      severity: i === 0 ? entry.overallSeverity : 'safe',
      interactions: [],
    })),
    overallSeverity: entry.overallSeverity,
    summary: `Historical check from ${formatDate(entry.date)}.`,
    checkedAt: entry.date,
  }
}

export default function History() {
  const navigate = useNavigate()
  const reduced = useReducedMotion()
  usePageTitle('History')

  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [filterSeverity, setFilterSeverity] = useState('all')
  const debouncedSearch = useDebounce(search, 250)

  const { data: entries = [], isLoading, error, refetch } = useQuery({
    queryKey: ['history'],
    queryFn: drugService.getHistory,
    staleTime: 1000 * 60 * 2,
  })

  const filtered = useMemo(() => {
    let list = entries
    if (debouncedSearch.trim()) {
      const q = debouncedSearch.toLowerCase()
      list = list.filter(
        (e) =>
          e.drugs?.some((d) => d.toLowerCase().includes(q)) ||
          formatDate(e.date).toLowerCase().includes(q) ||
          e.overallSeverity.toLowerCase().includes(q)
      )
    }
    if (filterSeverity !== 'all') {
      list = list.filter((e) => e.overallSeverity === filterSeverity)
    }
    return list
  }, [entries, debouncedSearch, filterSeverity])

  const sorted = [...filtered].sort((a, b) => new Date(b.date) - new Date(a.date))
  const paged = sorted.slice(0, page * PAGE_SIZE)
  const hasMore = paged.length < sorted.length

  const stats = useMemo(() => {
    const total = entries.length
    const dangerous = entries.filter(e => e.overallSeverity === 'dangerous').length
    const caution = entries.filter(e => e.overallSeverity === 'caution').length
    const safe = entries.filter(e => e.overallSeverity === 'safe').length
    return { total, dangerous, caution, safe }
  }, [entries])

  const chartData = [...entries]
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .map((e) => ({
      date: formatShort(e.date),
      score: severityScore(e.overallSeverity),
      severity: e.overallSeverity,
    }))

  return (
    <motion.div
      className="min-h-screen bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: reduced ? 0 : 0.3 }}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">
              Prescription History
            </h1>
            <p className="text-slate-500 dark:text-slate-400 mt-1">
              Track all your medication safety checks
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button className="p-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-all">
              <Download className="w-4 h-4" />
            </button>
            <button
              onClick={() => navigate('/upload')}
              className="btn-primary flex items-center gap-2 px-5 py-2.5"
            >
              <Plus className="w-4 h-4" />
              New Check
            </button>
          </div>
        </div>

        {/* Error */}
        {error && <ErrorState message={error.message} onRetry={refetch} />}

        {/* Stats */}
        {!isLoading && entries.length > 0 && (
          <motion.div
            className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <StatCard
              icon={ClipboardList}
              label="Total Checks"
              value={stats.total}
              color="bg-brand-50 text-brand-600 dark:bg-brand-950/30 dark:text-brand-400"
            />
            <StatCard
              icon={Activity}
              label="Safe"
              value={stats.safe}
              color="bg-emerald-50 text-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-400"
            />
            <StatCard
              icon={AlertTriangle}
              label="Caution"
              value={stats.caution}
              color="bg-amber-50 text-amber-600 dark:bg-amber-950/30 dark:text-amber-400"
            />
            <StatCard
              icon={AlertOctagon}
              label="Dangerous"
              value={stats.dangerous}
              color="bg-red-50 text-red-600 dark:bg-red-950/30 dark:text-red-400"
            />
          </motion.div>
        )}

        {/* Trend Chart */}
        {!isLoading && entries.length > 1 && (
          <motion.div
            className="bg-white dark:bg-slate-800 rounded-2xl p-6 mb-8 border border-slate-200 dark:border-slate-700 shadow-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.15 }}
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                  Safety Trend
                </h2>
                <p className="text-xs text-slate-400 dark:text-slate-500">
                  1 = Safe · 2 = Caution · 3 = Dangerous
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-400">Last {chartData.length} checks</span>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="severityGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="date" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <YAxis domain={[0, 3]} ticks={[1, 2, 3]} tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} width={20} />
                <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#94a3b8', strokeWidth: 1, strokeDasharray: '4 4' }} />
                <Area
                  type="monotone"
                  dataKey="score"
                  stroke="#6366f1"
                  strokeWidth={2}
                  fill="url(#severityGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>
        )}

        {/* Search and Filter */}
        {!isLoading && entries.length > 0 && (
          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
              <input
                type="search"
                value={search}
                onChange={(e) => { setSearch(e.target.value); setPage(1) }}
                placeholder="Search by drug, date, or severity…"
                className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all"
              />
              {search && (
                <button
                  onClick={() => { setSearch(''); setPage(1) }}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-all"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            <div className="flex gap-2">
              {['all', 'safe', 'caution', 'dangerous'].map((sev) => (
                <button
                  key={sev}
                  onClick={() => { setFilterSeverity(sev); setPage(1) }}
                  className={cn(
                    "px-4 py-2.5 rounded-xl text-sm font-medium transition-all capitalize",
                    filterSeverity === sev
                      ? sev === 'all' ? 'bg-brand-600 text-white' :
                        sev === 'safe' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400' :
                        sev === 'caution' ? 'bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400' :
                        'bg-red-100 text-red-700 dark:bg-red-950/40 dark:text-red-400'
                      : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700'
                  )}
                >
                  {sev}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Skeletons */}
        {isLoading && (
          <div className="space-y-3" aria-busy="true">
            {[1, 2, 3].map((i) => <HistoryRowSkeleton key={i} />)}
          </div>
        )}

        {/* Empty State */}
        {!isLoading && entries.length === 0 && (
          <EmptyState
            icon={ClipboardList}
            title="No checks yet"
            description="Upload your first prescription to see your history here."
            action={{ label: 'Upload Prescription', onClick: () => navigate('/upload'), icon: Plus }}
          />
        )}

        {/* No Results */}
        {!isLoading && entries.length > 0 && filtered.length === 0 && (
          <EmptyState
            icon={Search}
            title="No results found"
            description={`No checks match your search "${search}".`}
            action={{ label: 'Clear search', onClick: () => setSearch(''), icon: X }}
          />
        )}

        {/* History List */}
        {!isLoading && paged.length > 0 && (
          <>
            <div className="space-y-3" role="list">
              <AnimatePresence>
                {paged.map((entry, i) => (
                  <motion.div
                    key={entry.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    role="listitem"
                  >
                    <button
                      onClick={() => navigate('/results', { state: { results: buildMockResults(entry) } })}
                      className={cn(
                        'w-full text-left bg-white dark:bg-slate-800 rounded-2xl p-5 border hover:shadow-lg transition-all group',
                        severityClasses(entry.overallSeverity).card
                      )}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-3">
                            <SeverityBadge severity={entry.overallSeverity} size="sm" />
                            <span className="text-xs text-slate-400 dark:text-slate-500">
                              {formatDate(entry.date)}
                            </span>
                          </div>
                          <p className="text-sm text-slate-600 dark:text-slate-300 mt-2">
                            {entry.drugCount} medicine{entry.drugCount !== 1 ? 's' : ''}
                          </p>
                          {entry.drugs?.length > 0 && (
                            <p className="text-xs text-slate-400 dark:text-slate-500 mt-1 truncate">
                              {entry.drugs.join(' · ')}
                            </p>
                          )}
                        </div>
                        <div className="flex items-center gap-2 flex-shrink-0">
                          <Eye className="w-4 h-4 text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity" />
                          <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-brand-500 group-hover:translate-x-0.5 transition-all" />
                        </div>
                      </div>
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {hasMore && (
              <button
                onClick={() => setPage((p) => p + 1)}
                className="mt-4 w-full py-3.5 rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400 font-medium hover:border-brand-500 hover:text-brand-600 hover:bg-brand-50 dark:hover:bg-brand-950/20 transition-all"
              >
                Load more ({sorted.length - paged.length} remaining)
              </button>
            )}
          </>
        )}

        {/* Quick Action */}
        <button
          onClick={() => navigate('/upload')}
          className="mt-8 w-full flex items-center justify-center gap-2 py-4 rounded-2xl border-2 border-dashed border-brand-300 dark:border-brand-700 hover:border-brand-500 hover:bg-brand-50 dark:hover:bg-brand-950/20 text-brand-600 dark:text-brand-400 font-medium transition-all"
        >
          <Plus className="w-4 h-4" />
          Start New Prescription Check
        </button>
      </div>
    </motion.div>
  )
}