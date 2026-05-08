'use client'

import { motion } from 'framer-motion'

export default function FeaturesBackgroundEffects() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Left side blue wave */}
      <motion.div
        animate={{
          x: [0, 30, 0],
          opacity: [0.3, 0.5, 0.3]
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'easeInOut'
        }}
        className="absolute -left-48 top-20 w-96 h-96"
      >
        <div className="w-full h-full bg-gradient-to-br from-blue-200/20 to-blue-400/10 rounded-full blur-3xl" />
      </motion.div>

      {/* Right side orange wave */}
      <motion.div
        animate={{
          x: [0, -30, 0],
          opacity: [0.3, 0.5, 0.3]
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: 'easeInOut'
        }}
        className="absolute -right-48 bottom-20 w-96 h-96"
      >
        <div className="w-full h-full bg-gradient-to-br from-orange-200/20 to-orange-400/10 rounded-full blur-3xl" />
      </motion.div>

      {/* Subtle mesh gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/30 via-transparent to-orange-50/30" />

      {/* Fintech circuit patterns */}
      <svg className="absolute inset-0 w-full h-full opacity-5" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="circuit" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
            <circle cx="50" cy="50" r="2" fill="currentColor" />
            <path d="M 50 50 L 100 50 M 50 50 L 50 100" stroke="currentColor" strokeWidth="1" fill="none" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#circuit)" />
      </svg>

      {/* Digital globe effect on left */}
      <motion.div
        animate={{
          rotate: [0, 360]
        }}
        transition={{
          duration: 60,
          repeat: Infinity,
          ease: 'linear'
        }}
        className="absolute left-10 top-1/2 -translate-y-1/2 w-32 h-32 opacity-10"
      >
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="1" />
          <ellipse cx="50" cy="50" rx="45" ry="20" fill="none" stroke="currentColor" strokeWidth="1" />
          <ellipse cx="50" cy="50" rx="20" ry="45" fill="none" stroke="currentColor" strokeWidth="1" />
          <ellipse cx="50" cy="50" rx="35" ry="35" fill="none" stroke="currentColor" strokeWidth="1" transform="rotate(45 50 50)" />
        </svg>
      </motion.div>

      {/* Tiny glowing particles */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          animate={{
            y: [0, -30, 0],
            opacity: [0, 0.6, 0],
            scale: [1, 1.2, 1]
          }}
          transition={{
            duration: 4 + Math.random() * 3,
            repeat: Infinity,
            delay: Math.random() * 4,
            ease: 'easeInOut'
          }}
          className="absolute w-1 h-1 rounded-full"
          style={{
            backgroundColor: i % 2 === 0 ? 'rgba(59, 130, 246, 0.3)' : 'rgba(251, 146, 60, 0.3)',
            left: `${20 + Math.random() * 60}%`,
            top: `${20 + Math.random() * 60}%`
          }}
        />
      ))}

      {/* Abstract curved lines */}
      <svg className="absolute inset-0 w-full h-full opacity-5" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M 0 100 Q 200 50 400 100 T 800 100"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
        />
        <path
          d="M 0 200 Q 200 250 400 200 T 800 200"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
        />
      </svg>
    </div>
  )
}
