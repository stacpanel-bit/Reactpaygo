'use client'

import LoadingSpinner from './LoadingSpinner'

/**
 * Page Loader Component
 * Full-page loading state with skeleton UI
 */
export default function PageLoader() {
  return (
    <div className="min-h-screen bg-slate-900">
      {/* Navbar Skeleton */}
      <div className="h-20 bg-slate-800 border-b border-slate-700" />
      
      {/* Hero Skeleton */}
      <div className="min-h-screen flex items-center justify-center px-6">
        <LoadingSpinner size="xl" text="Loading experience..." />
      </div>
    </div>
  )
}
