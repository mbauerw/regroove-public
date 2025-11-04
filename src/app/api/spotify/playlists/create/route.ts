import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { spotifyPlaylists } from '@/services/spotify-api/playlists';
import { refreshSpotifyToken } from '@/lib/spotify';
import { getSpotifyIdByUserId } from '@/lib/db/users';

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);

    let userSpotifyId: string;
    let accessToken: string;

    if (session?.user?.spotifyId) {
      userSpotifyId = session.user.spotifyId
      if (!session?.spotifyAccessToken) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      }
      accessToken = session.spotifyAccessToken;
    } else {

      const adminId = process.env.ADMIN_ID;
      const params = new URLSearchParams();
      if (!adminId) {
        throw new Error('Admin email not configured');
      }
      
      const user = await getSpotifyIdByUserId(adminId);

      if (!user.spotifyId){
        return NextResponse.json(
          { error: 'Could not get spot ID from admid ID' },
          { status: 500 }
        );
      }
      const { accessToken: token, expiresAt } = await refreshSpotifyToken(user.id);

      console.log(" api/playlists/create : Admin token retrieved")

      accessToken = token;
      userSpotifyId = user.spotifyId;

    }
    const body = await request.json();

    if (!body.name) {
      return NextResponse.json(
        { error: 'name required' },
        { status: 400 }
      );
    }

    const { ...playlistData } = body;

    try {
      const playlist = await spotifyPlaylists.createPlaylist(
        accessToken,
        userSpotifyId,
        playlistData
      );

      return NextResponse.json(playlist);
    } catch (error) {
      console.error('Failed to create playlist:', error);
      return NextResponse.json(
        { error: 'Failed to create playlist' },
        { status: 500 }
      );
    }


  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : 'Failed to create playlist';
    console.error('Error creating playlist through endpoint:', err);
    return NextResponse.json( // ✅ Added return statement
      { error: errorMessage },
      { status: 500 }
    );
  }

}