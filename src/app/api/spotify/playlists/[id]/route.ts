// app/api/spotify/playlists/[id]/route.ts
import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { spotifyPlaylists } from '@/services/spotify-api/playlists';
import { refreshSpotifyToken } from '@/lib/spotify';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getServerSession(authOptions);


  let accessToken: string;

  if (session?.user.spotifyId) {
    try {
      const { accessToken: token } = await refreshSpotifyToken(session.user.id);
      console.log("token refreshed");
      accessToken = token;

    } catch (error) {
      return NextResponse.json(
        { error: 'Unable to refresh token' },
        { status: 401 }
      );
    }
   } else {
    // Get app-level token for unauthenticated requests
    try {
      const tokenResponse = await fetch(
        `${process.env.NEXTAUTH_URL}/api/spotify/app-token`
      );
      const tokenData = await tokenResponse.json();
      accessToken = tokenData.access_token;
    } catch (error) {
      return NextResponse.json(
        { error: 'Unable to authenticate with Spotify' },
        { status: 401 }
      );
    }
  }

  const { id } = await params;

  try {
    const playlist = await spotifyPlaylists.getPlaylist(
      accessToken,
      id
    );

    return NextResponse.json(playlist);
  } catch (error) {
    console.error('Failed to fetch playlist:', error);
    return NextResponse.json(
      { error: 'Failed to fetch playlist' },
      { status: 500 }
    );
  }
}