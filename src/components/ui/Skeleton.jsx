import React from 'react'
import { cn } from '../../utils/cn'

/** Single shimmer bar */
export function SkeletonLine({ className }) {
  return (
    <div
      className={cn('skeleton h-4 rounded-lg', className)}
      aria-hidden="true"
    />
  )
}

/** Generic card-shaped skeleton */
export function SkeletonCard({ className }) {
  return (
    <div className={cn('card p-5 space-y-3', className)} aria-hidden="true">
      <div className="flex justify-between items-start gap-3">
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

/** Drug card skeleton — matches DrugCard layout exactly */
export function DrugCardSkeleton({ className }) {
  return (
    <div className={cn('card overflow-hidden', className)} aria-hidden="true">
      <div className="p-5 space-y-3">
        <div className="flex justify-between items-start gap-3">
          <div className="flex-1 space-y-2">
            <SkeletonLine className="w-2/5 h-5" />
            <SkeletonLine className="w-1/4 h-3" />
          </div>
          <SkeletonLine className="w-20 h-6 rounded-full flex-shrink-0" />
        </div>
        <SkeletonLine className="w-1/2 h-3 mt-1" />
      </div>
      <div className="px-5 py-3 border-t border-slate-100 dark:border-slate-700">
        <SkeletonLine className="w-28 h-3" />
      </div>
    </div>
  )
}

/** Review screen — list of drug name input skeletons */
export function ReviewSkeleton({ count = 4 }) {
  return (
    <div className="space-y-3" aria-hidden="true" aria-label="Loading medicine list">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="flex items-center gap-3">
          <SkeletonLine className="w-6 h-6 rounded-full flex-shrink-0" />
          <SkeletonLine className="flex-1 h-11 rounded-xl" />
          <SkeletonLine className="w-8 h-8 rounded-lg flex-shrink-0" />
        </div>
      ))}
    </div>
  )
}

/** History row skeleton */
export function HistoryRowSkeleton() {
  return (
    <div className="card p-5 space-y-2" aria-hidden="true">
      <div className="flex justify-between gap-3">
        <div className="space-y-2 flex-1">
          <SkeletonLine className="w-36 h-4" />
          <SkeletonLine className="w-20 h-3" />
        </div>
        <SkeletonLine className="w-16 h-6 rounded-full flex-shrink-0" />
      </div>
      <SkeletonLine className="w-3/4 h-3" />
    </div>
  )
}

/** Drug detail hero skeleton */
export function DrugDetailSkeleton() {
  return (
    <div className="page-container space-y-4" aria-busy="true" aria-label="Loading drug information">
      <SkeletonLine className="w-24 h-4 mb-2" />
      <div className="card overflow-hidden">
        <div className="bg-gradient-to-r from-slate-200 to-slate-100 dark:from-slate-700 dark:to-slate-800 px-6 py-10">
          <SkeletonLine className="w-40 h-7 mb-2" />
          <SkeletonLine className="w-24 h-4" />
        </div>
        <div className="p-6 space-y-4">
          <SkeletonLine className="w-1/3 h-3" />
          <SkeletonLine className="w-full h-3" />
          <SkeletonLine className="w-4/5 h-3" />
        </div>
      </div>
      <SkeletonCard />
    </div>
  )
}
