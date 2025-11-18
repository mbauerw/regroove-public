import { useState, useEffect, useCallback } from 'react';
import { spotifyArtists } from '@/services/spotify-api/artists';
import type { SpotifyArtist, ArtistAlbums, MultipleTracks, SpotifyPlaylist, MultipleAlbums, AlbumTracks, SpotifyTrack, MultipleTopArtists } from '@/types';
import { useSpotifyContext } from '@/contexts/SpotifyContext';
import { useSpotifyTracks } from './useSpotifyTracks';
import { useSpotifyAlbums } from './useSpotifyAlbums';
import { getPlaylistTracks, getPlaylistArtists, getPlaylistTopArtists, rankPlaylistTracks } from '@/lib/parsers/parseSpotifyPlaylist';
import { getMultipleTrackAlbums, rankSongPopularity } from '@/lib/parsers/parseSpotifyTracks';
import { getAlbumTrackIds } from '@/lib/parsers/parseAlbumTracks';
import { saveArtistsFromTracks } from '@/lib/db/artists';
import { getMultipleArtistsTopTracks, getMultipleArtistsRandomTopTrack } from '@/lib/parsers/parseArtists';
import { useSpotifyArtists } from './useSpotifyArtists';

export const useGetRecommendations = () => {
  
  // tracks hooks
  const {
    savedTracks,
    singleTrack,
    multipleTracks,
    savedTrackStatus,
    loading: trackLoading,
    error: tracksError,
    fetchTrack,
    fetchSavedTracks,
    fetchSeveralTracks,
    checkSavedStatus,
    clearData: clearTracksData
  } = useSpotifyTracks();

  const {
    fetchArtist
  } = useSpotifyArtists();

  // album hooks
  const {
    album,
    albumTracks,
    loading: albumsLoading,
    error: albumsError,
    fetchAlbum,
    fetchAlbumTracks,
    clearData: clearAlbumsData,
  } = useSpotifyAlbums();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const [sourceTracks, setSourceTracks] = useState<MultipleTracks>();
  const [sourceAlbumTracks, setSourceAlbumTracks] = useState<MultipleTracks>();
  const [recommendedTracks, setRecommendedTracks] = useState<MultipleTracks>();
  const [sourceAlbums, setSourceAlbums] = useState<MultipleAlbums>();

  const loadPlaylistTracks = useCallback(async (playlist: SpotifyPlaylist) => {
    try {
      setLoading(true);
      setError(null);
      const playTracks = await getPlaylistTracks(playlist);
      setSourceTracks(playTracks);
      return playTracks;
    } catch (err) {
      console.log(err);
      setError(err as Error);
      return null;
    } finally {

    }
  }, [getPlaylistTracks]);

  const loadInputTracks = useCallback((tracks: MultipleTracks): MultipleTracks => {
    setSourceTracks(tracks);
    return tracks;
  }, []);

  const fetchSourceTracks = useCallback(async (
    tracks: MultipleTracks,
    randomness: string | undefined,
    onBatchReady?: (batch: MultipleTracks) => void
  ): Promise<MultipleTracks | undefined> => {
    if (!tracks) {
      setLoading(false);
      return;
    }

    setLoading(true);

     /* The problem is that one playlist could have 1000 tracks all from different albums. Need to sort
     top artists first. If artist instances over 3, source from albums. if not, source from top tracks */
    const artists = getPlaylistArtists(tracks);

    /* Here's where you add artist values to artist preferences */ 

 
    const minSet = 2;

    const topTracks: MultipleTracks = {tracks: [] };
    const botArtists: MultipleTopArtists = {artists: [] };

    for (const track of tracks.tracks){
      if (!track || !track.album) continue;

      const artistId = track.artists[0].id;

      if (!artists || !artists.counts) continue;

      const artistCount = artists.counts.get(artistId);

      if (artistCount == undefined) continue;

      if(artistCount > minSet){
        topTracks.tracks.push(track);

      }
      else {
        botArtists.artists.push(track.artists[0]);
      }
    }
    /* if the tracks.track.artist.id is in topArtists, source from albums. If not, source from top tracks" */

    const { albums, badSpread} = getMultipleTrackAlbums(topTracks);

    for (const artistId of badSpread) {
      const artist: SpotifyArtist | null = await fetchArtist(artistId);
      if (artist){
        botArtists.artists.push(artist);
      }
      
    }

    const botArtistTopTracks: MultipleTracks = await getMultipleArtistsRandomTopTrack(botArtists);
    
    let numberOfTracksToSelect = 1;
    const combinedTopTracks: MultipleTracks = { tracks: [] };
    
    let weights = [3, 3, 3, 3, 2, 2, 2, 2, 1, 1];

    if (randomness === '1'){ 
      weights = [20, 20, 20, 20, 4, 4, 4, 4, 0, 0];  
    } 
    if (randomness === '3') {
      weights = [1, 1, 1, 1, 1, 1, 1, 1, 1, 1 ];
    }

    const BATCH_SIZE = 5; // Process 5 albums at a time
    let batchTracks: SpotifyTrack[] = [];

    for (let albumIndex = 0; albumIndex < albums.albums.length; albumIndex++) {
      const album = albums.albums[albumIndex];
      if (!album) continue;

      try {
        const albumTracks = await fetchAlbumTracks(album.id);
        if (!albumTracks) continue;

        const albumTrackIds = getAlbumTrackIds(albumTracks);
        const fetchedTracks = await fetchSeveralTracks(albumTrackIds);
        if (!fetchedTracks) continue;

        const sortedTracks = rankSongPopularity(fetchedTracks);

        if (randomness === '1'){ 
          if (sortedTracks.tracks.length > weights.length) {
            weights = [...weights, ...Array(sortedTracks.tracks.length - weights.length).fill(0)];
          } else {
            weights = weights.slice(0, sortedTracks.tracks.length);
          }
        } 
        if (randomness === '3') {
          if (sortedTracks.tracks.length > weights.length) {
            weights = [...weights, ...Array(sortedTracks.tracks.length - weights.length).fill(1)];
          } else {
            weights = weights.slice(0, sortedTracks.tracks.length);
          }
        }

        const availableTracks = [...sortedTracks.tracks];
        const availableWeights = [...weights];

        if (numberOfTracksToSelect > availableTracks.length){
          numberOfTracksToSelect = availableTracks.length;
        }

        for (let i = 0; i < numberOfTracksToSelect && availableTracks.length > 0; i++) {
          const selectedTrack = weightedRandom(availableTracks, availableWeights) as SpotifyTrack;
         if (selectedTrack){
          batchTracks.push(selectedTrack);

          const selectedIndex = availableTracks.indexOf(selectedTrack);
          availableTracks.splice(selectedIndex, 1);
          availableWeights.splice(selectedIndex, 1);

         }
          
        }

        // Send batch when we've processed BATCH_SIZE albums
        if ((albumIndex + 1) % BATCH_SIZE === 0 && onBatchReady) {
          const batch: MultipleTracks = { tracks: [...batchTracks] };
          onBatchReady(batch);
          combinedTopTracks.tracks.push(...batchTracks);
          batchTracks = [];
        }

      } catch (err) {
        console.error(err as Error);
        setError(err as Error);
      }
    }

    if (batchTracks.length > 0) {
      if (onBatchReady) {
        const batch: MultipleTracks = { tracks: [...batchTracks] };
        onBatchReady(batch);
      }
      combinedTopTracks.tracks.push(...batchTracks);
    }

    // Add botArtistTopTracks at the end
    if (onBatchReady && botArtistTopTracks.tracks.length > 0) {
      onBatchReady(botArtistTopTracks);
    }

    const combinedTracks: MultipleTracks = { 
      tracks: shuffleArray([...combinedTopTracks.tracks, ...botArtistTopTracks.tracks])
    };

    setError(null);
    setSourceAlbumTracks(combinedTracks);
    return combinedTracks;
  }, [fetchAlbumTracks, fetchSeveralTracks]);

  const weightedRandom = (items: SpotifyTrack[], weights: number[]): SpotifyTrack | undefined => {
    if (items.length === 0) return undefined;
    
    const totalWeight = weights.reduce((sum, weight) => sum + weight, 0);
    if (totalWeight === 0) return items[0]; // Fallback if all weights are 0
    
    let random = Math.random() * totalWeight;

    for (let i = 0; i < items.length; i++) {
      if (random < weights[i]) {
        return items[i];
      }
      random -= weights[i];
    }
    
    return items[items.length - 1];
  }

  const shuffleArray = (array: SpotifyTrack[]) => {
    const shuffled = [...array]; // Create a copy to avoid mutating original
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]; // Swap
    }
    return shuffled;
  }
  
  const getRecommendations = useCallback(async (
    playlist?: SpotifyPlaylist, 
    inputTracks?: MultipleTracks, 
    randomness?: string,
    onBatchReady?: (batch: MultipleTracks) => void
  ) => {
    
    let tracks: MultipleTracks | null = null; 

    if (playlist){
      tracks = await loadPlaylistTracks(playlist);
    }
    else if (inputTracks) {
      tracks = loadInputTracks(inputTracks);
    }
      
    if (!tracks){
      setLoading(false);
      return;
    } 

    const recommendations = await fetchSourceTracks(tracks, randomness, onBatchReady);

    if (!recommendations) {
      setLoading(false);
      return;
    }

    // add recommendations to database without delaying execution of "return recommendations;"
    saveArtistsFromTracks(recommendations).catch(error => {
      console.error('Failed to save artists:', error);
    });
    setLoading(false);
    return recommendations;
  }, [loadPlaylistTracks, fetchSourceTracks]);

  const clearData = () => {
    clearAlbumsData();
    clearTracksData();
  }

  return {
    sourceTracks,
    sourceAlbumTracks,
    loading,
    error,
    loadPlaylistTracks,
    loadInputTracks,
    fetchSourceTracks,
    getRecommendations,
    clearData
  };
};


/*

1. Take playlist or MultipleTracks
2. Get album from each track
3. Sort album tracks by popularity
4. return a potential list of songs to source from, not just one recommendation. 
This will allow users to cycle through choices. 

Alternative:
1. Take playlist or Multiple tracks
2. Rank artists by instances on album
3. If artist shows up 3 times or less, source from top tracks. Exclude repeats. 
4. Maybe even compare tracks to saved tracks? */