import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { spotifyPlaylists } from '@/services/spotify-api/playlists';
import { getSpotifyIdByUserId } from '@/lib/db/users';
import { refreshSpotifyToken } from '@/lib/spotify';

export async function GET(
  request: Request,
) {

  let userSpotifyId: string;
  let accessToken: string;
  let userId: string; 

  const { searchParams } = new URL(request.url);
  const limit = searchParams.get('limit');
  const offset = searchParams.get('offset');

  const adminId = process.env.ADMIN_ID;
  if (!adminId) {
    throw new Error('Admin email not configured');
  }

  const user = await getSpotifyIdByUserId(adminId);

  if (!user.spotifyId) {
    return NextResponse.json(
      { error: 'Could not get spot ID from admin ID' },
      { status: 500 }
    );
  }
  const { accessToken: token, expiresAt } = await refreshSpotifyToken(user.id);

  console.log("api/playlists/create: Admin token retrieved");

  accessToken = token;
  userSpotifyId = user.spotifyId;
  userId = user.id; // Use admin user's id

  try {
    const playlists = await spotifyPlaylists.getUserPlaylists(
      accessToken,
      userSpotifyId,
      {
        limit: limit ? Number(limit) : undefined,
        offset: offset ? Number(offset) : undefined,
      }
    );

    console.log(JSON.stringify(playlists));

    return NextResponse.json({playlists});
  } catch (error) {
    console.error('Failed to fetch regroove playlists:', error);
    return NextResponse.json(
      { error: 'Failed to fetch user playlists' },
      { status: 500 }
    );
  }
}