'use client'

import { useState, useCallback } from 'react';
import { spotifyArtists } from '@/services/spotify-api/artists';
import { type SpotifyArtist, type ArtistAlbums, type MultipleTracks, type CreatePlaylistData, SpotifyPlaylist } from '@/types';
import { useSpotifyContext } from '@/contexts/SpotifyContext';
import { useSpotifyPlaylists } from './useSpotifyPlaylists';
import { NextResponse } from 'next/server';
import { useSession } from 'next-auth/react'; // Use client-side hook
import { authOptions } from '@/lib/auth';
import { playlistsAPI } from '@/services/api/playlists';

/*
funcs
1. feed a playlist, get a playlist
2. Create blank playlist
3. Populate playlist with new tracks
4. Separate hook for getting recommendations

*/

interface useCreatePlaylistReturn {
  playlist: SpotifyPlaylist | null;
  loading: boolean;
  error: string | null;
  createNewPlaylist: (data: CreatePlaylistData, tracks: MultipleTracks) => Promise<SpotifyPlaylist | undefined>;
  clearData: () => void;
}

export const useCreatePlaylist = (): useCreatePlaylistReturn => {

  const { data: session } = useSession();

  const [playlist, setPlaylist] = useState<SpotifyPlaylist | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    addItemsResponse,
    addItemsToPlaylist,
    loading: playlistLoading,
    error: playlistError,
  } = useSpotifyPlaylists();

  const createNewPlaylist = useCallback(async (data: CreatePlaylistData, tracks: MultipleTracks) => {
    setLoading(true);
    setError(null);


    try {

      const newPlaylist = await playlistsAPI.createPlaylist(data);

      if (!newPlaylist) {
        throw new Error('Failed to create playlist');
      }

      const addResponse: {snapshot_id: string} | null = await addSongsToPlaylist(newPlaylist.id, tracks)
      if (!addResponse){
        throw new Error('No response from trying to add songs to playlist');
      }


      setPlaylist(newPlaylist);
      return newPlaylist;

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to create playlist';
      setError(errorMessage);
      console.error('Error creating playlist:', err);
      return undefined;
    } finally {
      setLoading(false);
    }


  }, [playlistsAPI.createPlaylist, session])

  const addSongsToPlaylist = useCallback(async (playlistId: string, tracks: MultipleTracks) => {
    setLoading(true);
    setError(null);
    const trackUris = tracks.tracks.map(track => track.uri);
    try {
      const addResponse: {snapshot_id: string} | null = await addItemsToPlaylist(playlistId, trackUris);
      if (!addResponse) {
        throw new Error('No response from adding items to playlist');
      }

      return addResponse;
    } catch (error){
      setError(error instanceof Error ? error.message : 'Failed to add items to playlist');
      return null;
    } finally {
      setLoading(false);
      setError(null);
    }
    
  }, [addItemsToPlaylist])

  const clearData = useCallback(() => {
    setPlaylist(null);
    setLoading(false);
    setError(null);
  }, []);

  return {
    playlist,
    error,
    loading,
    createNewPlaylist,
    clearData
  };



};
