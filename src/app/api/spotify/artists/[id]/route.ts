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

  const { id } = await params;

  try {
    const artist = await spotifyArtists.getArtist(
      accessToken,
      id
    );

    return NextResponse.json(artist);
  } catch (error) {
    console.error('Failed to fetch artist:', error);
    return NextResponse.json(
      { error: 'Failed to fetch artist' },
      { status: 500 }
    );
  }
}