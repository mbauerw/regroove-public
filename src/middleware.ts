import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { Ratelimit } from '@upstash/ratelimit'
import { Redis } from '@upstash/redis'

// General rate limiter for all API routes (10 requests per 10 seconds)
const generalRateLimiter = new Ratelimit({
  redis: Redis.fromEnv(),
  limiter: Ratelimit.slidingWindow(10, '10 s'),
  analytics: true,
  prefix: 'ratelimit:general',
})

// Strict rate limiter for unauthenticated playlist creation (5 per day)
const playlistCreateRateLimiter = new Ratelimit({
  redis: Redis.fromEnv(),
  limiter: Ratelimit.slidingWindow(5, '24 h'),
  analytics: true,
  prefix: 'ratelimit:playlist-create',
})

export async function middleware(request: NextRequest) {
  // Only apply rate limiting to API routes
  if (request.nextUrl.pathname.startsWith('/api')) {
    const ip = request.headers.get('x-forwarded-for') ?? request.headers.get('x-real-ip') ?? '127.0.0.1'
    
    // Special handling for playlist creation endpoint
    if (request.nextUrl.pathname === '/api/spotify/playlists/create' && request.method === 'POST') {
      // Check if user is authenticated with NextAuth
      const sessionToken = request.cookies.get('next-auth.session-token') ?? 
                          request.cookies.get('__Secure-next-auth.session-token')
      
      const isAuthenticated = !!sessionToken
      
      // Apply strict rate limit for unauthenticated users
      if (!isAuthenticated) {
        const { success, limit, reset, remaining } = await playlistCreateRateLimiter.limit(ip)
        
        if (!success) {
          return NextResponse.json(
            { 
              error: 'Daily playlist creation limit reached. Please sign in with Spotify or try again tomorrow.',
              limit,
              remaining: 0,
              resetAt: new Date(reset).toISOString(),
            },
            { 
              status: 429,
              headers: {
                'X-RateLimit-Limit': limit.toString(),
                'X-RateLimit-Remaining': '0',
                'X-RateLimit-Reset': new Date(reset).toISOString(),
              }
            }
          )
        }
      }
    }
    
    const { success, limit, reset, remaining } = await generalRateLimiter.limit(ip)
    
    if (!success) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again later.' },
        { 
          status: 429,
          headers: {
            'X-RateLimit-Limit': limit.toString(),
            'X-RateLimit-Remaining': remaining.toString(),
            'X-RateLimit-Reset': new Date(reset).toISOString(),
          }
        }
      )
    }
  }
  
  return NextResponse.next()
}

export const config = {
  matcher: '/api/:path*',
}