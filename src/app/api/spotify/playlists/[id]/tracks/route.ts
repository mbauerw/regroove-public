import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { spotifyPlaylists } from '@/services/spotify-api/playlists';
import { refreshSpotifyToken } from '@/lib/spotify';
import { getSpotifyIdByUserId } from '@/lib/db/users';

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

  const { searchParams } = new URL(request.url);
  const market = searchParams.get('market');
  const fields = searchParams.get('fields');
  const limit = searchParams.get('limit');
  const offset = searchParams.get('offset');
  const additional_types = searchParams.get('additional_types');

  const { id } = await params;

  try {
    const items = await spotifyPlaylists.getPlaylistItems(
      accessToken,
      id,
      {
        market: market || undefined,
        fields: fields || undefined,
        limit: limit ? Number(limit) : undefined,
        offset: offset ? Number(offset) : undefined,
        additional_types: additional_types || undefined,
      }
    );

    return NextResponse.json(items);
  } catch (error) {
    console.error('Failed to fetch playlist items:', error);
    return NextResponse.json(
      { error: 'Failed to fetch playlist items' },
      { status: 500 }
    );
  }
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getServerSession(authOptions);

  let accessToken: string;

  if (session?.user.id) {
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
    const adminId = process.env.ADMIN_ID;
    const params = new URLSearchParams();
    if (!adminId) {
      throw new Error('Admin email not configured');
    }

    const user = await getSpotifyIdByUserId(adminId);

    if (!user.spotifyId) {
      return NextResponse.json(
        { error: 'Could not get spot ID from admid ID' },
        { status: 500 }
      );
    }
    const { accessToken: token, expiresAt } = await refreshSpotifyToken(user.id);

    console.log(" api/playlists/create : Admin token retrieved")

    accessToken = token;

  }

  if (!accessToken) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await params;
  const body = await request.json();

  if (!body.uris || !Array.isArray(body.uris)) {
    return NextResponse.json(
      { error: 'uris array required' },
      { status: 400 }
    );
  }

  try {
    const result = await spotifyPlaylists.addItemsToPlaylist(
      accessToken,
      id,
      body.uris
    );

    return NextResponse.json(result);
  } catch (error) {
    console.error('Failed to add items to playlist:', error);
    return NextResponse.json(
      { error: 'Failed to add items to playlist' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getServerSession(authOptions);

  if (!session?.spotifyAccessToken) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await params;
  const body = await request.json();

  try {
    const result = await spotifyPlaylists.removeItemsFromPlaylist(
      session.spotifyAccessToken,
      id,
      body
    );

    return NextResponse.json(result);
  } catch (error) {
    console.error('Failed to remove items from playlist:', error);
    return NextResponse.json(
      { error: 'Failed to remove items from playlist' },
      { status: 500 }
    );
  }
}