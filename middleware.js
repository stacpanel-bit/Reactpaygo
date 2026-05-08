import { NextResponse } from 'next/server'

export function middleware(request) {
  // Intercept legacy image requests from browser cache
  if (request.nextUrl.pathname.startsWith('/_next/image')) {
    const url = request.nextUrl.searchParams.get('url')
    if (url && url.includes('/images/')) {
      // Return 204 No Content for legacy image requests
      return new NextResponse(null, { status: 204 })
    }
  }
  
  return NextResponse.next()
}

export const config = {
  matcher: '/_next/image/:path*',
}
