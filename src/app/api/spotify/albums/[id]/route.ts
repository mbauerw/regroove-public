import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { spotifyAlbums } from '@/services/spotify-api/albums';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }  // ← Promise type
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

  const { id } = await params;  // ← Await params first

  try {
    const album = await spotifyAlbums.getAlbum(
      accessToken,
      id,  // ← Now use the awaited id
      market || undefined
    );

    return NextResponse.json(album);
  } catch (error) {
    console.error('Failed to fetch album:', error);
    return NextResponse.json(
      { error: 'Failed to fetch album' },
      { status: 500 }
    );
  }
}