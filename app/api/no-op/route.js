import { NextResponse } from 'next/server'

export async function GET() {
  // Return 204 No Content for legacy image requests from browser cache
  return new NextResponse(null, { status: 204 })
}
