import { NextResponse } from 'next/server';

// In-memory cache for app token
let appTokenCache: {
  token: string;
  expiresAt: number;
} | null = null;

export async function GET() {
  try {
    // Check if we have a valid cached token
    const now = Date.now();
    if (appTokenCache && appTokenCache.expiresAt > now + 60000) { // 1 min buffer
      return NextResponse.json({
        access_token: appTokenCache.token,
        expires_at: appTokenCache.expiresAt,
        cached: true
      });
    }

    // Request new token using Client Credentials
    const authString = Buffer.from(
      `${process.env.SPOTIFY_CLIENT_ID}:${process.env.SPOTIFY_CLIENT_SECRET}`
    ).toString('base64');

    const response = await fetch('https://accounts.spotify.com/api/token', {
      method: 'POST',
      headers: {
        'Authorization': `Basic ${authString}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: 'grant_type=client_credentials',
    });

    if (!response.ok) {
      throw new Error('Failed to get app token from Spotify');
    }

    const data = await response.json();
    
    // Cache the token
    appTokenCache = {
      token: data.access_token,
      expiresAt: Date.now() + (data.expires_in * 1000),
    };

    return NextResponse.json({
      access_token: data.access_token,
      expires_at: appTokenCache.expiresAt,
      cached: false
    });

  } catch (error) {
    console.error('App token error:', error);
    return NextResponse.json(
      { error: 'Failed to get app token' },
      { status: 500 }
    );
  }
}