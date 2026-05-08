import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ResourcesSection from '@/components/ResourcesSection'

export default function ResourcesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50/30">
      <Navbar />
      <ResourcesSection />
      <Footer />
    </div>
  )
}
