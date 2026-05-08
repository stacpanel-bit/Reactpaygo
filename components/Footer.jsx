'use client'

import { Facebook, Twitter, Linkedin, Mail, Phone, MapPin, Zap } from 'lucide-react'

export default function Footer() {
  return (
    // Professional footer with dark background
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-20 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          
          {/* Company information and branding */}
          <div>
            <div className="flex items-center space-x-2 mb-6">
              <span className="text-xl font-bold text-white">ReactPayGo</span>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Cutting-edge Customer Payment management solutions.   
            </p>
            
            {/* Social media links */}
            <div className="flex space-x-4">
              <a href="https://web.facebook.com/reactsystemsmalawi" target="_blank" rel="noopener noreferrer" className="p-2 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="https://www.linkedin.com/in/react-systems-440294360" target="_blank" rel="noopener noreferrer" className="p-2 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick navigation links */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-orange-500">Quick Links</h3>
            <ul className="space-y-3">
              <li><a href="/company" className="text-gray-400 hover:text-white transition-colors">About Us</a></li>
              <li><a href="/features" className="text-gray-400 hover:text-white transition-colors">Features</a></li>
              <li><a href="/contact" className="text-gray-400 hover:text-white transition-colors">Contact</a></li>
              <li><a href="/resources" className="text-gray-400 hover:text-white transition-colors">Blog</a></li>
            </ul>
          </div>

          {/* Services offered */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-orange-500">Features</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Customer Management</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Payment Processing</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Inventory Tracking</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Analytics & Reports</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">API Integration</a></li>
            </ul>
          </div>

          {/* Contact information */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-orange-500">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <Mail className="w-5 h-5 mt-1 flex-shrink-0 text-blue-400" />
                <span className="text-gray-400">support@reactpaygo.com</span>
              </li>
              <li className="flex items-start space-x-3">
                <Phone className="w-5 h-5 mt-1 flex-shrink-0 text-blue-400" />
                <span className="text-gray-400">+ (265) 881 102 326</span>
              </li> 
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 mt-1 flex-shrink-0 text-blue-400" />
                <span className="text-gray-400">Office GO1 Golden Peacock</span>
              </li>
              
            </ul>
          </div>
        </div>

        {/* Bottom bar with copyright and legal links */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2026 ReactPayGo. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}