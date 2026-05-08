'use client'

import { motion } from 'framer-motion'
import { Check, X, Zap, Shield, TrendingUp } from 'lucide-react'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import Link from 'next/link'

const plans = [
  {
    name: 'Starter',
    price: 'Free',
    description: 'Perfect for individuals getting started',
    features: [
      'Up to 50 transactions/month',
      'Basic payment processing',
      'Email support',
      'Mobile app access'
    ],
    highlighted: false
  },
  {
    name: 'Professional',
    price: 'MWK 2,500',
    description: 'Ideal for growing businesses',
    features: [
      'Up to 500 transactions/month',
      'Advanced analytics',
      'Priority support',
      'API access',
      'Team collaboration',
      'Custom branding'
    ],
    highlighted: true
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    description: 'For large organizations',
    features: [
      'Unlimited transactions',
      'White-label solution',
      'Dedicated account manager',
      'Advanced security features',
      'Custom integrations',
      'SLA guarantee',
      'Training & onboarding'
    ],
    highlighted: false
  }
]

export default function Pricing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900">
      <Navbar />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 lg:px-20 py-20">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
            Choose Your Perfect Plan
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Simple, transparent pricing that grows with your business
          </p>
        </motion.div>

        {/* Pricing cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ 
                y: -10,
                scale: 1.02
              }}
              className={`relative p-8 rounded-2xl border transition-all duration-300 ${
                plan.highlighted 
                  ? 'bg-gradient-to-br from-orange-500 to-orange-600 border-orange-500 shadow-2xl shadow-orange-500/20' 
                  : 'bg-slate-800/50 backdrop-blur-sm border-slate-700 hover:bg-slate-800/70'
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 -right-4 bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                  POPULAR
                </div>
              )}
              
              <div className="text-center">
                <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                <div className="text-4xl font-extrabold text-white mb-4">
                  {plan.price}
                  {plan.name !== 'Enterprise' && (
                    <span className="text-lg text-gray-400">/month</span>
                  )}
                </div>
                <p className="text-gray-300 mb-6">{plan.description}</p>
                
                <ul className="space-y-3 text-left">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start space-x-3">
                      <Check className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-300 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link href="/contact">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-full py-3 rounded-xl font-semibold transition-all duration-300 ${
                    plan.highlighted 
                      ? 'bg-white text-orange-600 hover:bg-gray-100' 
                      : 'bg-orange-500/20 text-orange-400 hover:bg-orange-500/30 border border-orange-500/30'
                  }`}
                >
                  {plan.name === 'Enterprise' ? 'Contact Sales' : 'Get Started'}
                </motion.button>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* FAQ Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-3xl font-bold text-white text-center mb-12">
            Frequently Asked Questions
          </h2>
          
          <div className="space-y-6">
            {[
              {
                q: 'Is ReactPayGo secure?',
                a: 'Yes, we use bank-grade encryption and comply with all financial regulations.'
              },
              {
                q: 'Can I integrate with my existing systems?',
                a: 'Absolutely! We offer comprehensive API documentation and support for seamless integration.'
              },
              {
                q: 'What payment methods are supported?',
                a: 'We support all major payment methods including mobile money, bank transfers, and digital wallets.'
              },
              {
                q: 'Is there a setup fee?',
                a: 'No setup fees for Professional and Enterprise plans. Starter plan is completely free.'
              }
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700"
              >
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-orange-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-orange-400 font-bold">Q</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-white font-semibold mb-2">{faq.q}</h4>
                    <p className="text-gray-300">{faq.a}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
      
      <Footer />
    </div>
  )
}
