'use client'

import { Loader2 } from 'lucide-react'

/**
 * Loading Spinner Component
 * Reusable loading indicator with customizable size and color
 */
export default function LoadingSpinner({ 
  size = 'md', 
  className = '',
  text = 'Loading...' 
}) {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16'
  }

  return (
    <div className={`flex flex-col items-center justify-center space-y-4 ${className}`}>
      <Loader2 className={`animate-spin text-orange-500 ${sizeClasses[size]}`} />
      {text && (
        <p className="text-slate-400 text-sm font-medium">{text}</p>
      )}
    </div>
  )
}
