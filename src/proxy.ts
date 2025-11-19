import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { Ratelimit } from '@upstash/ratelimit'
import { Redis } from '@upstash/redis'

// Strict rate limiter for unauthenticated playlist creation (5 per day)
const playlistCreateRateLimiter = new Ratelimit({
  redis: Redis.fromEnv(),
  limiter: Ratelimit.slidingWindow(5, '24 h'),
  analytics: true,
  prefix: 'ratelimit:playlist-create',
})

const authPlaylistCreateRateLimiter = new Ratelimit({
  redis: Redis.fromEnv(),
  limiter: Ratelimit.slidingWindow(10, '24 h'),
  analytics: true,
  prefix: 'ratelimit:playlist-create',
})

// Rate limiter for adding tracks to playlists
const addTracksRateLimiter = new Ratelimit({
  redis: Redis.fromEnv(),
  limiter: Ratelimit.slidingWindow(300, '24 h'),
  analytics: true,
  prefix: 'ratelimit:add-tracks',
})

export async function proxy(request: NextRequest) {
  const ip = request.headers.get('x-forwarded-for') ?? request.headers.get('x-real-ip') ?? '127.0.0.1'
  const path = request.nextUrl.pathname
  const method = request.method

  
  if (path === '/api/spotify/playlists/create' && method === 'POST') {
    // Check if user is authenticated with NextAuth
    const sessionToken = request.cookies.get('next-auth.session-token') ??
      request.cookies.get('__Secure-next-auth.session-token')

    const isAuthenticated = !!sessionToken

    if (!isAuthenticated) {
      const { success, limit, reset, remaining } = await authPlaylistCreateRateLimiter.limit(ip)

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
    } else {
      const { success, limit, reset, remaining } = await playlistCreateRateLimiter.limit(ip)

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

  if (path.includes('/api/spotify/playlists/') &&
    path.includes('/tracks') &&
    method === 'POST') {
    const sessionToken = request.cookies.get('next-auth.session-token') ??
      request.cookies.get('__Secure-next-auth.session-token')

    const isAuthenticated = !!sessionToken
    if (!isAuthenticated) {

      const { success, limit, reset, remaining } = await addTracksRateLimiter.limit(ip)

      if (!success) {
        return NextResponse.json(
          {
            error: 'Too many track additions. Please try again later.',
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

  // All other routes pass through without rate limiting
  return NextResponse.next()
}

export const config = {
  matcher: '/api/:path*',
}