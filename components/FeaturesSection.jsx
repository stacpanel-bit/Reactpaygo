'use client'

import { motion } from 'framer-motion'
import { 
  ShieldCheck, 
  Zap, 
  Wallet, 
  BarChart3, 
  Users, 
  Headphones 
} from 'lucide-react'
import FeatureCard from './FeatureCard'
import FeaturesBackgroundEffects from './FeaturesBackgroundEffects'

// Features section component
export default function FeaturesSection() {
  const features = [
    {
      icon: ShieldCheck,
      title: 'Secure Transactions',
      description: 'Bank-grade security keeps your transactions and data always protected.'
    },
    {
      icon: Zap,
      title: 'Instant Payments',
      description: 'Send and receive payments instantly, anytime and anywhere.'
    },
    {
      icon: Wallet,
      title: 'Multiple Payment Options',
      description: 'Choose from a variety of payment methods that suit your needs.'
    },
    {
      icon: BarChart3,
      title: 'Real-time Analytics',
      description: 'Track your transactions and get real-time insights into your business.'
    },
    {
      icon: Users,
      title: 'User Friendly',
      description: 'A simple, clean and intuitive experience designed for everyone.'
    },
    {
      icon: Headphones,
      title: '24/7 Support',
      description: 'Our support team is always available to help you whenever you need.'
    }
  ]

  return (
    <section id="features" className="relative py-32 lg:py-40 bg-gradient-to-br from-slate-50 via-white to-blue-50/30 overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-cyan-400/5 to-blue-600/5" />
      {/* Modern gradient overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/80 via-transparent to-blue-50/50" />
      
      <FeaturesBackgroundEffects />
      
      <div className="relative max-w-7xl mx-auto px-6 md:px-10 lg:px-20">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex items-center justify-center mb-12"
        >
          <div className="h-px bg-gradient-to-r from-transparent via-orange-400/50 to-orange-400 w-24" />
          <span className="mx-8 text-sm font-semibold text-orange-600 uppercase tracking-[0.2em]">
            Features
          </span>
          <div className="h-px bg-gradient-to-l from-transparent via-orange-400/50 to-orange-400 w-24" />
        </motion.div>

        {/* Main heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          className="text-center mb-12"
        >
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-black leading-none tracking-tight">
            <span className="block text-slate-800 mb-2">Powerful Features.</span>
            <span className="block bg-gradient-to-r from-orange-500 via-orange-600 to-orange-700 bg-clip-text text-transparent">
              Seamless Payments.
            </span>
          </h1>
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-center text-gray-600 text-xl leading-relaxed max-w-3xl mx-auto mb-24 font-light"
        >
          ReactPayGo is built with powerful tools and smart technology to help you send, receive and manage payments with ease.
        </motion.p>

        {/* Feature cards */}
        <div className="flex flex-col lg:flex-row justify-center items-stretch gap-6 mb-24 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <div key={index} className="flex-1 lg:max-w-sm">
              <FeatureCard
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                delay={0.15 * index}
              />
            </div>
          ))}
        </div>

        {/* Bottom text */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.9, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <p className="text-base text-gray-500 font-medium">
            Built for <span className="text-blue-600 font-bold">speed</span>. Designed for{' '}
            <span className="text-orange-600 font-bold">reliability</span>. Made for the{' '}
            <span className="text-blue-600 font-bold">future</span>.
          </p>
        </motion.div>

        {/* Bottom indicators */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 1.0, ease: "easeOut" }}
          className="flex items-center justify-center space-x-3"
        >
          {[1, 2, 3, 4, 5].map((dot, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.2 }}
              className={`h-2 rounded-full transition-all duration-500 ${
                index === 0 
                  ? 'bg-gradient-to-r from-orange-500 to-orange-600 w-10 shadow-lg shadow-orange-500/30' 
                  : 'bg-gradient-to-r from-blue-400 to-blue-500 w-2 hover:w-3 hover:shadow-md hover:shadow-blue-400/30'
              }`}
            />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
