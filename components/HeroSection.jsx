'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Zap, Shield, Play } from 'lucide-react'
import Link from 'next/link'
import BackgroundEffects from './BackgroundEffects'
import { useEffect } from 'react'

export default function HeroSection() {
  useEffect(() => {
    console.log('HeroSection component mounted')
  }, [])

  return (
    <section 
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{
        backgroundImage: 'url(/Hero.jpeg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      <BackgroundEffects />

      <div className="relative z-10 px-6 md:px-10 lg:px-20 py-20 w-full">

        {/* 🔴 FIX: removed mx-auto, replaced with left alignment */}
        <div className="max-w-4xl ml-0 mr-auto space-y-8">

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8 text-left"
          >

            {/* Label */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center space-x-3"
            >
              <div className="w-12 h-0.5 bg-gradient-to-r from-orange-400 to-orange-500" />
              <span className="text-white text-sm font-semibold tracking-wider uppercase">
                Payments Made Simple
              </span>
              <div className="w-12 h-0.5 bg-gradient-to-r from-orange-500 to-orange-400" />
            </motion.div>

            {/* Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight"
            >
              Pay Smarter.
              <br />
              <span className="text-orange-500">Go Further.</span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-gray-300 text-base max-w-md leading-relaxed"
            >
              ReactPayGo makes payments simple, secure and seamless for businesses and individuals.
            </motion.p>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link href="/contact">
                <button className="px-6 py-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white font-semibold rounded-xl">
                  <span className="flex items-center space-x-2">
                    <span>Get Started</span>
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </button>
              </Link>

              <button className="px-6 py-3 bg-white/10 backdrop-blur-md border border-cyan-300/40 text-white font-medium rounded-xl hover:bg-white/20 transition-all">
                <span className="flex items-center space-x-2">
                  <Play className="w-4 h-4" />
                  <span>Watch Demo</span>
                </span>
              </button>
            </motion.div>

            {/* Features */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="space-y-4 pt-8"
            >

              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center">
                  <Zap className="w-6 h-6 text-blue-400" />
                </div>
                <div>
                  <h3 className="text-white font-semibold">Instant Payments</h3>
                  <p className="text-gray-400 text-sm">React-powered performance</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-cyan-400/20 rounded-xl flex items-center justify-center">
                  <Shield className="w-6 h-6 text-cyan-300" />
                </div>
                <div>
                  <h3 className="text-white font-semibold">Enterprise Security</h3>
                  <p className="text-gray-400 text-sm">Bank-grade encryption</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center">
                  <ArrowRight className="w-6 h-6 text-blue-400" />
                </div>
                <div>
                  <h3 className="text-white font-semibold">Smart Analytics</h3>
                  <p className="text-gray-400 text-sm">Real-time insights</p>
                </div>
              </div>

            </motion.div>

          </motion.div>

        </div>
      </div>
    </section>
  )
}