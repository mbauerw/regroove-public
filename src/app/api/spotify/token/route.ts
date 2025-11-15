import { getServerSession } from 'next-auth';
import { prisma } from '@/lib/prisma';
import { NextResponse } from 'next/server';
import { refreshSpotifyToken } from '@/lib/spotify';
import { authOptions } from '@/lib/auth'; 

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    
    
    if (!session?.user?.id) {
      console.log("Token route - No session or user ID");
      return NextResponse.json({ error: 'Unauthorized - No session' }, { status: 401 });
    }

    // Check if session already has valid token info (avoids DB hit)
    const now = new Date();
    const bufferTime = new Date(now.getTime() + 5 * 60 * 1000); // 5 minutes from now
    const bufferTimestamp = Math.floor(bufferTime.getTime() / 1000); // Convert to Unix timestamp
    
    if (session.spotifyAccessToken && 
        session.spotifyTokenExpires && 
        session.spotifyTokenExpires > bufferTimestamp) {
      return NextResponse.json({
        access_token: session.spotifyAccessToken,
        expires_at: new Date(session.spotifyTokenExpires * 1000) // Convert Unix timestamp to Date
      });
    }

    // If not in session or expired, fetch from database
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: {
        spotifyAccessToken: true,
        spotifyRefreshToken: true,
        spotifyTokenExpiry: true
      }
    });

    if (!user?.spotifyRefreshToken) {
      return NextResponse.json(
        { error: 'No Spotify account linked - missing refresh token' }, 
        { status: 400 }
      );
    }

    if (user.spotifyAccessToken && 
        user.spotifyTokenExpiry && 
        user.spotifyTokenExpiry > bufferTime) {
      return NextResponse.json({
        access_token: user.spotifyAccessToken,
        expires_at: user.spotifyTokenExpiry
      });
    }

    // Refresh the token
    const { accessToken, expiresAt } = await refreshSpotifyToken(session.user.id);
    
    return NextResponse.json({
      access_token: accessToken,
      expires_at: expiresAt
    });

  } catch (error) {
    console.error('Token refresh error:', error);
    
    if (error instanceof Error) {
      return NextResponse.json(
        { 
          error: 'Failed to refresh token',
          details: error.message,
          ...(process.env.NODE_ENV === 'development' && { stack: error.stack })
        },
        { status: 500 }
      );
    }
    
    return NextResponse.json(
      { error: 'Unknown error occurred while refreshing token' },
      { status: 500 }
    );
  }
}