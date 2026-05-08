import { 
  Building2, 
  Users, 
  Target, 
  TrendingUp,
  Shield,
  Heart
} from 'lucide-react'
import CountUp from './CountUp'

export default function CompanySection() {
  return (
    <section id="company" className="relative py-20 lg:py-32 bg-gradient-to-br from-slate-50 via-white to-blue-50/30 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-20">
        {/* Main heading */}
        <div className="text-center space-y-8 mb-16">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black leading-tight animate-fade-in">
            <span className="block text-orange-600 mb-2">About</span>
            <span className="block bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">
              ReactPayGo
            </span>
          </h1>
          
          <p className="text-lg text-slate-600 leading-relaxed max-w-3xl mx-auto animate-fade-in-delay">
            Building the future of payment technology with innovation, security, and user-centric design. 
            We're revolutionizing how businesses and individuals handle digital transactions.
          </p>
        </div>

        {/* Mission Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="space-y-6 animate-slide-in-left">
            <h2 className="text-3xl font-bold text-slate-800 mb-4">Our Mission</h2>
            <p className="text-slate-600 leading-relaxed">
              To empower businesses and individuals with secure, fast, and intuitive payment solutions 
              that drive growth and simplify financial transactions in the digital age.
            </p>
          </div>
          
          <div className="text-center animate-slide-in-right">
            <div className="w-32 h-32 mx-auto bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-xl">
              <Target className="w-16 h-16 text-white" />
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="mb-20">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-4xl font-bold text-orange-600 mb-8">Our Values</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Shield, title: 'Security', description: 'Bank-grade security protects every transaction' },
              { icon: Users, title: 'Trust', description: 'Building lasting relationships with our users' },
              { icon: TrendingUp, title: 'Innovation', description: 'Continuously improving our technology' },
              { icon: Heart, title: 'Customer Focus', description: 'Putting users first in everything we do' }
            ].map((value, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 mx-auto bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-4">
                    <value.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-800 mb-2">{value.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{value.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="mb-20">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-4xl font-bold text-orange-600 mb-8">By the Numbers</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { number: '10M+', label: 'Transactions Processed' },
              { number: '99.9%', label: 'Uptime' },
              { number: '150+', label: 'Countries Served' },
              { number: '24/7', label: 'Support Available' }
            ].map((stat, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-2xl p-8 text-center border border-slate-200 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-4xl font-bold text-blue-600 mb-2">
                <CountUp 
                  end={stat.number.replace(/[^0-9.]/g, '')} 
                  suffix={stat.number.replace(/[0-9.]/g, '')}
                  duration={2000}
                />
              </div>
                <div className="text-slate-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Team Section */}
        <div className="mb-20">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-4xl font-bold text-orange-600 mb-8">Leadership Team</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: 'Mr Boss', role: 'CEO & Founder', description: 'Visionary leader with 15+ years in fintech' },
              { name: 'Kondwani Bosco', role: 'CTO', description: 'Technology expert driving innovation' },
              { name: 'Raphael', role: 'Head of Operations', description: 'Ensuring seamless operations worldwide' }
            ].map((member, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-center space-y-4">
                  <div className="w-20 h-20 mx-auto bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center mb-4">
                    <Users className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 mb-2">{member.name}</h3>
                  <div className="text-blue-600 font-medium mb-2">{member.role}</div>
                  <p className="text-slate-600 text-sm leading-relaxed">{member.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
