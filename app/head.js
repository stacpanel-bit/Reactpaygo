// Resource hints for performance optimization
export default function Head() {
  return (
    <>
      {/* DNS prefetch for external resources */}
      <link rel="dns-prefetch" href="//fonts.googleapis.com" />
      <link rel="dns-prefetch" href="//fonts.gstatic.com" />
      
      {/* Preconnect for critical resources */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      
            
      {/* Prefetch likely next pages */}
      <link rel="prefetch" href="/features" />
      <link rel="prefetch" href="/pricing" />
      <link rel="prefetch" href="/contact" />
    </>
  )
}
