import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { spotifyArtists } from '@/services/spotify-api/artists';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getServerSession(authOptions);
  
  let accessToken: string;
  
  if (session?.spotifyAccessToken) {
    accessToken = session.spotifyAccessToken;
  } else {
    const tokenResponse = await fetch(
      `${process.env.NEXTAUTH_URL}/api/spotify/app-token`
    );
    const tokenData = await tokenResponse.json();
    accessToken = tokenData.access_token;
  }

  const { searchParams } = new URL(request.url);
  const market = searchParams.get('market');

  const { id } = await params;

  try {
    const topTracks = await spotifyArtists.getArtistTopTracks(
      accessToken,
      id,
      market || undefined
    );

    return NextResponse.json(topTracks);
  } catch (error) {
    console.error('Failed to fetch artist top tracks:', error);
    return NextResponse.json(
      { error: 'Failed to fetch artist top tracks' },
      { status: 500 }
    );
  }
}