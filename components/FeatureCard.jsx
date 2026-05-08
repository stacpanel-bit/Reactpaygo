'use client'

import { motion } from 'framer-motion'

// Feature card component
export default function FeatureCard({ icon: Icon, title, description, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay, ease: "easeOut" }}
      whileHover={{ 
        y: -8,
        scale: 1.02,
        boxShadow: '0 15px 30px rgba(0, 0, 0, 0.1), 0 0 0 1px rgba(59, 130, 246, 0.1)'
      }}
      className="group relative bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-cyan-400/20 shadow-lg hover:shadow-xl transition-all duration-700 ease-out w-48 h-64 flex flex-col"
    >
      {/* Gradient overlay on hover */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-50/30 via-transparent to-blue-50/30 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
      
      {/* Icon container */}
      <div className="relative mb-3 flex-shrink-0">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg group-hover:shadow-xl group-hover:from-slate-900 group-hover:to-slate-950">
          <Icon className="w-5 h-5 text-white drop-shadow-md" />
        </div>
        {/* Glow effect */}
        <div className="absolute inset-0 w-10 h-10 rounded-xl bg-slate-700/25 blur-xl scale-150 -z-10 group-hover:bg-slate-700/40 transition-all duration-500" />
      </div>
      
      {/* Content */}
      <div className="flex-1 min-w-0 text-center">
        <h3 className="relative text-base font-bold text-blue-800 mb-2 group-hover:text-blue-600 transition-colors duration-500">
          {title}
        </h3>
        <p className="relative text-blue-700 leading-relaxed text-xs text-center font-medium">
          {description}
        </p>
      </div>
    </motion.div>
  )
}
