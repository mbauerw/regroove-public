import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { spotifyPlaylists } from '@/services/spotify-api/playlists';
import { refreshSpotifyToken } from '@/lib/spotify';
import { getSpotifyIdByUserId } from '@/lib/db/users';
import { prisma } from '@/lib/prisma';
import { playlistNameSchema } from '@/lib/validation';
import { sanitizeInput } from '@/lib/sanitize'; // Import sanitizer
import { z } from 'zod';

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);

    let userSpotifyId: string;
    let accessToken: string;
    let userId: string; 

    if (session?.user?.spotifyId) {
      userSpotifyId = session.user.spotifyId;
      userId = session.user.id; 
      if (!session?.spotifyAccessToken) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      }
      accessToken = session.spotifyAccessToken;
    } else {
      const rgId = process.env.RG_ID;
      if (!rgId) {
        throw new Error('Admin email not configured');
      }
      
      const user = await getSpotifyIdByUserId(rgId);

      if (!user.spotifyId){
        return NextResponse.json(
          { error: 'Could not get spot ID from admin ID' },
          { status: 500 }
        );
      }
      const { accessToken: token, expiresAt } = await refreshSpotifyToken(user.id);

      accessToken = token;
      userSpotifyId = user.spotifyId;
      userId = user.id;
    }
    
    const body = await request.json();

    // Sanitize user input BEFORE validation
    const sanitizedName = sanitizeInput(body.name || '');
    const sanitizedDescription = body.description ? sanitizeInput(body.description) : ' ';

    // Validate the sanitized playlist name
    try {
      playlistNameSchema.parse(sanitizedName);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return NextResponse.json(
          { error: 'Invalid playlist name', details: error.errors },
          { status: 400 }
        );
      }
    }

    if (!sanitizedName) {
      return NextResponse.json(
        { error: 'name required' },
        { status: 400 }
      );
    }

    // Use sanitized data
    const playlistData = {
      ...body,
      name: sanitizedName,
      description: sanitizedDescription ? sanitizedDescription : ' ',
    };

    try {
      const playlist = await spotifyPlaylists.createPlaylist(
        accessToken,
        userSpotifyId,
        playlistData
      );

      const createdPlaylist = await prisma.createdPlaylist.create({
        data: {
          userId: userId,
          playlistName: playlist.name,
          description: playlist.description ? playlist.description : ' ',
          isPublic: playlist.public,
          collaborative: playlist.collaborative,
          spotifyPlaylistId: playlist.id,
        },
      });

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
    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    );
  }
}