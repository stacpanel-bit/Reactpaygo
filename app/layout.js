// Import Google Fonts for typography
import { Inter } from 'next/font/google'
import './globals.css'
import ErrorBoundary from '../components/ErrorBoundary'
import Head from './head'

// Service Worker Registration Component (temporarily disabled)
function ServiceWorkerRegister() {
  // Temporarily disabled to clear cached image references
  // if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
  //   window.addEventListener('load', () => {
  //     navigator.serviceWorker.register('/sw.js')
  //       .then(registration => {
  //         console.log('SW registered: ', registration)
  //       })
  //       .catch(registrationError => {
  //         console.log('SW registration failed: ', registrationError)
  //       })
  //   })
  // }
  return null
}

// Configure Inter font with Latin subset and display swap for performance
const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
  preload: true
})

// Page metadata for SEO
export const metadata = {
  title: 'ReactPayGo',
  description: 'ReactPayGo makes payments simple, secure and seamless for businesses and individuals.',
}

// Root layout component that wraps all pages
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ErrorBoundary>
          <ServiceWorkerRegister />
          {children}
        </ErrorBoundary>
      </body>
    </html>
  )
}
