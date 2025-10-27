import { useState, useCallback } from 'react';
import { spotifyArtists } from '@/services/spotify-api/artists';
import type { SpotifyArtist, ArtistAlbums, MultipleTracks, CreatePlaylistData } from '@/types';
import { useSpotifyContext } from '@/contexts/SpotifyContext';
import { useSpotifyPlaylists } from './useSpotifyPlaylists';

/*
funcs
1. feed a playlist, get a playlist
2. Create blank playlist
3. Populate playlist with new tracks
4. Separate hook for getting recommendations

*/

export const useCreatePlaylist = () => {

  const {
    createdPlaylist,
    addItemsResponse,
    loading,
    error,
    createPlaylist,
    addItemsToPlaylist,
  } = useSpotifyPlaylists();

  const createNewPlaylist = useCallback( async (data: CreatePlaylistData) => {

    

  }, [])

}