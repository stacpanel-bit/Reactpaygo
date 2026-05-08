'use client'

import { 
  Newspaper, 
  Video, 
  Users, 
  FileText,
  ArrowRight,
  Calendar,
  Clock
} from 'lucide-react'

export default function ResourcesSection() {
  const resources = {
    blog: {
      title: 'Blog',
      subtitle: 'News & industry insights',
      icon: Newspaper,
      color: 'from-blue-500 to-blue-600',
      items: [
        {
          title: 'The Future of Digital Payments in 2024',
          excerpt: 'Explore the latest trends shaping the payment industry and what to expect in the coming year.',
          date: 'Dec 15, 2023',
          readTime: '5 min read'
        },
        {
          title: 'Security Best Practices for Online Transactions',
          excerpt: 'Learn essential security measures to protect your business and customers from fraud.',
          date: 'Dec 10, 2023',
          readTime: '8 min read'
        },
        {
          title: 'How AI is Transforming Payment Processing',
          excerpt: 'Discover how artificial intelligence is revolutionizing the way we handle payments.',
          date: 'Dec 5, 2023',
          readTime: '6 min read'
        }
      ]
    },
    webinars: {
      title: 'Webinars & Videos',
      subtitle: 'On-demand presentations',
      icon: Video,
      color: 'from-purple-500 to-purple-600',
      items: [
        {
          title: 'Getting Started with ReactPayGo',
          excerpt: 'A comprehensive guide to setting up and optimizing your payment integration.',
          duration: '45 min',
          views: '12.5K views'
        },
        {
          title: 'Advanced Analytics Dashboard Tour',
          excerpt: 'Learn how to leverage our analytics tools to make data-driven decisions.',
          duration: '30 min',
          views: '8.2K views'
        },
        {
          title: 'Security Features Deep Dive',
          excerpt: 'Explore our robust security features and how they protect your transactions.',
          duration: '40 min',
          views: '6.8K views'
        }
      ]
    },
    caseStudies: {
      title: 'Customer Case Studies',
      subtitle: 'How customers are using ReactPayGo',
      icon: Users,
      color: 'from-green-500 to-green-600',
      items: [
        {
          title: 'E-commerce Giant Increases Conversion by 35%',
          excerpt: 'How a leading online retailer optimized their checkout process with ReactPayGo.',
          company: 'SAFE PLAN UGANDA.',
          result: '+35% conversion'
        },
        {
          title: 'SaaS Startup Scales to 100K Users',
          excerpt: 'A subscription platform that grew from 10K to 100K users in just 6 months.',
          company: 'Andylite Energy',
          result: '10x growth'
        },
        {
          title: 'Marketplace Processes MK50M Monthly',
          excerpt: 'How Namuleri  handles millions of payments  transactions seamlessly.',
          company: 'Namuleri Energy',
          result: 'MK50M/month'
        }
      ]
    },
    press: {
      title: 'Press Releases',
      subtitle: 'Official ReactPayGo press releases',
      icon: FileText,
      color: 'from-orange-500 to-orange-600',
      items: [
        {
          title: 'ReactPayGo Raises MK20M in Series B Funding',
          excerpt: 'New funding will fuel expansion into new markets and product development.',
          date: 'Nov 20, 2024',
          type: 'Funding'
        },
        {
          title: 'ReactPayGo Launches AI-Powered Fraud Detection',
          excerpt: 'Revolutionary AI system reduces fraud by 90% while maintaining seamless user experience.',
          date: 'Dec 15, 2025',
          type: 'Product'
        },
        {
          title: 'ReactPayGo Partners with Major Banking Institutions',
          excerpt: 'Strategic partnerships enable faster settlements and enhanced security.',
          date: 'Feb 10, 2026',
          type: 'Partnership'
        }
      ]
    }
  }

  return (
    <section id="resources" className="relative py-20 lg:py-32 overflow-hidden">
      {/* Background with gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-blue-900">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/85 via-slate-800/80 to-blue-900/75"></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-20">
        {/* Main heading */}
        <div className="text-center space-y-4 mb-16">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black leading-tight animate-fade-in">
            <span className="block text-orange-400 mb-2">Resources</span>
            <span className="block bg-gradient-to-r from-blue-400 to-blue-500 bg-clip-text text-transparent">
              Hub
            </span>
          </h1>
          
          <p className="text-lg text-slate-200 leading-relaxed max-w-3xl mx-auto animate-fade-in-delay">
            Explore our collection of insights, case studies, and educational content to help you 
            succeed with ReactPayGo.
          </p>
        </div>

        {/* Resource Categories */}
        <div className="space-y-20">
          {Object.entries(resources).map(([key, category], categoryIndex) => (
            <div key={key} className="animate-fade-in" style={{ animationDelay: `${categoryIndex * 0.1}s` }}>
              {/* Category Header */}
              <div className="flex items-center gap-4 mb-8">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${category.color} flex items-center justify-center shadow-lg`}>
                  <category.icon className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h2 className="text-3xl font-bold text-white">{category.title}</h2>
                  <p className="text-slate-300">{category.subtitle}</p>
                </div>
              </div>

              {/* Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.items.map((item, itemIndex) => (
                  <div
                    key={itemIndex}
                    className="group bg-white/95 backdrop-blur-sm rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-white/20 hover:border-white/40"
                  >
                    <div className="relative">
                      {/* Gradient Top Border */}
                      <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${category.color}`}></div>
                      
                      <div className="p-6 space-y-4">
                        {/* Item Meta */}
                        <div className="flex flex-wrap items-center gap-3 text-xs font-medium">
                          {item.date && (
                            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 rounded-full text-slate-600">
                              <Calendar className="w-3.5 h-3.5" />
                              <span>{item.date}</span>
                            </div>
                          )}
                          {item.readTime && (
                            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 rounded-full text-slate-600">
                              <Clock className="w-3.5 h-3.5" />
                              <span>{item.readTime}</span>
                            </div>
                          )}
                          {item.duration && (
                            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 rounded-full text-slate-600">
                              <Video className="w-3.5 h-3.5" />
                              <span>{item.duration}</span>
                            </div>
                          )}
                          {item.views && (
                            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 rounded-full text-slate-600">
                              <Users className="w-3.5 h-3.5" />
                              <span>{item.views}</span>
                            </div>
                          )}
                          {item.company && (
                            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 rounded-full text-slate-600">
                              <Users className="w-3.5 h-3.5" />
                              <span>{item.company}</span>
                            </div>
                          )}
                          {item.result && (
                            <span className="px-3 py-1.5 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-full text-xs font-semibold">
                              {item.result}
                            </span>
                          )}
                          {item.type && (
                            <span className="px-3 py-1.5 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-full text-xs font-semibold">
                              {item.type}
                            </span>
                          )}
                        </div>

                        {/* Item Title */}
                        <h3 className="text-xl font-bold text-slate-800 leading-tight group-hover:text-blue-600 transition-colors">
                          {item.title}
                        </h3>

                        {/* Item Excerpt */}
                        <p className="text-slate-600 text-sm leading-relaxed line-clamp-3">
                          {item.excerpt}
                        </p>

                        {/* Learn More Link */}
                        <div className="flex items-center gap-2 text-blue-600 font-semibold group-hover:gap-3 transition-all">
                          <span>Learn More</span>
                          <ArrowRight className="w-4 h-4" />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
