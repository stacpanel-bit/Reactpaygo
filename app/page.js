import dynamic from 'next/dynamic'
import { Suspense } from 'react'
import PageLoader from '../components/PageLoader'

// Lazy load components for better performance
const Navbar = dynamic(() => import('../components/Navbar'), {
  loading: () => <div className="h-20 bg-slate-900 animate-pulse" />,
  ssr: false
})

const HeroSection = dynamic(() => import('../components/HeroSection'), {
  loading: () => <div className="min-h-screen bg-slate-900 animate-pulse" />,
  ssr: false
})

const FeaturesSection = dynamic(() => import('../components/FeaturesSection'), {
  loading: () => <div className="h-screen bg-white animate-pulse" />,
  ssr: false
})

const ResourcesSection = dynamic(() => import('../components/ResourcesSection'), {
  loading: () => <div className="h-screen bg-slate-800 animate-pulse" />,
  ssr: false
})

const CompanySection = dynamic(() => import('../components/CompanySection'), {
  loading: () => <div className="h-screen bg-white animate-pulse" />,
  ssr: false
})

const Footer = dynamic(() => import('../components/Footer'), {
  loading: () => <div className="h-20 bg-slate-900 animate-pulse" />,
  ssr: true
})

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-grow">
        <Suspense fallback={<div className="h-20 bg-slate-900 animate-pulse" />}>
          <Navbar />
        </Suspense>
        <Suspense fallback={<PageLoader />}>
          <HeroSection />
        </Suspense>
        <Suspense fallback={<div className="h-screen bg-white animate-pulse" />}>
          <FeaturesSection />
        </Suspense>
        <Suspense fallback={<div className="h-screen bg-slate-800 animate-pulse" />}>
          <ResourcesSection />
        </Suspense>
        <Suspense fallback={<div className="h-screen bg-white animate-pulse" />}>
          <CompanySection />
        </Suspense>
      </main>
      <Suspense fallback={<div className="h-20 bg-slate-900 animate-pulse" />}>
        <Footer />
      </Suspense>
    </div>
  )
}
