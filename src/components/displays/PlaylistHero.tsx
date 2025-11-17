import React, { useCallback, useEffect, useState } from 'react';
import { SpotifyPlaylist, MultipleTracks, PlaylistArtists, PlaylistTopArtists } from '@/types';
import MultipleTracksTable from './MultipleTracksTable';
import MultipleTracksTableNoHeader from './MultipleTracksTableNoHeader';
import PlaylistTopArtistsTable from './PlaylistTopArtistsTable';
import { useGetRecommendations } from '@/hooks/useGetRecommendations';
import { getPlaylistArtists, getPlaylistTopArtists, getPlaylistTracks, rankPlaylistTracks } from '@/lib/parsers/parseSpotifyPlaylist';


interface PlaylistHeroProps {
  playlist: SpotifyPlaylist;
  handleChangeTrack: (trackId: string) => void;
  playlistImage?: string;
  playlistTrackNumber?: number;
  preloadedData?: any;
  handleFetchArtistTopTracks?: (artistId: string, market?: string) => Promise<MultipleTracks | null>;
  preventPreload?: boolean;
  children?: React.ReactNode;
}

const PlaylistHero: React.FC<PlaylistHeroProps> = ({ 
  playlist, 
  handleChangeTrack,
  preloadedData,
  playlistImage,
  playlistTrackNumber,
  preventPreload = false,
  children

}) => {

  const [playlistTracks, setPlaylistTracks] = useState<MultipleTracks>();
  const [playlistArtists, setPlaylistArtists] = useState<PlaylistArtists>();
  const [playlistTopArtists, setPlaylistTopArtists] = useState<PlaylistTopArtists>();
  const [displayImage, setDisplayImage] = useState<string>();
  const [displayTrackNumber, setDisplayTrackNumber] = useState<number>();


  const {
    sourceAlbumTracks,
    fetchSourceTracks,
    getRecommendations,
    error,
    loading
  } = useGetRecommendations();
 
  useEffect(() => {
    
    const fetchTracks = async () => {
      try {
        if (preloadedData?.tracks && !preventPreload) {
          console.log('Using preloaded tracks data');
          setPlaylistTracks(preloadedData.tracks);
          handleGetPlaylistArtists(preloadedData.tracks);
        } else {
          console.log('Fetching tracks data');
          const tracks = await getPlaylistTracks(playlist);
          setPlaylistTracks(tracks);
          handleGetPlaylistArtists(tracks);
        }
      } catch (error) {
        console.error('Error fetching playlist tracks:', error);
      }
    }
    fetchTracks();

  }, [playlist, preloadedData]);

  useEffect(() => {
    const setImages = () => {
      if (playlistImage) {
        setDisplayImage(playlistImage);
        console.log("Provided Image");
        return;
      }
      if (playlist?.images && playlist.images.length > 0 && playlist.images[0]?.url) {
        setDisplayImage(playlist.images[0].url);
        console.log("Local image for banner");
        return;
      }
      
    }
    setImages();

    const setTrackNumber = () => {
      if (playlist.tracks.total > 0){
        setDisplayTrackNumber(playlist.tracks.total)
        return;
      }
      if (playlistTrackNumber) {
        setDisplayTrackNumber(playlistTrackNumber)
      }
    }
    setTrackNumber();

  }, [playlist, playlistImage, playlistTrackNumber]);

  const handleGetPlaylistTracks = async () => {
    if (getPlaylistTracks) {
      try {
        const options = { market: 'US' };
        const tracks = await getPlaylistTracks(playlist, options);
        setPlaylistTracks(tracks);
        handleGetPlaylistArtists(tracks);
      } catch (error) {
        console.error('Error fetching playlist tracks:', error);
      }
    }
  };

  const handleGetPlaylistArtists = useCallback((playlistTracks: MultipleTracks) => {
    if (getPlaylistArtists) {
      try {
        const artists = getPlaylistArtists(playlistTracks);
        setPlaylistArtists(artists);
        console.log("Artists: ", artists);
        handleGetPlaylistTopArtists(artists);
      } catch (error) {
        console.error('Error getting playlist artists: ', error);
      }
    }
  }, []);

  const handleGetPlaylistTopArtists = (playlistArtists: PlaylistArtists, limit: number = 5) => {
    if (getPlaylistTopArtists) {
      try {
        const artists = getPlaylistTopArtists(playlistArtists, limit);
        setPlaylistTopArtists(artists);
        console.log("Top Artists: ", artists);
      } catch (error) {
        console.error('Error getting playlist top artists: ', error);
      }
    }
  };

  const handleGetRecommendations = async () => {
    await getRecommendations(playlist);
  };

  const Header = () => {
    return (
      <div className="px-4 py-4 flex flex-row justify-between gap-5 border-b">
        <div className="flex items-center">
          {displayImage && (
            <img
              src={displayImage}
              alt={playlist.name}
              className="w-36 h-36 rounded mr-4"
            />
          )}
          <div className='flex flex-col justify-between space-y-2'>
            <h3 className="text-3xl md:text-5xl font-bold text-gray-100">
              {playlist.name}
            </h3>
            <p className="text-[10px] md:text-sm text-gray-300">
              {displayTrackNumber} tracks • {playlist.public ? 'Public' : 'Private'} • Owner: {playlist.owner.display_name}
            </p>
            {playlist.description && (
              <p className="text-[10px] md:text-sm text-gray-400 mt-1">
                {JSON.stringify(playlist.description)}
              </p>
            )}
          </div>
          
        </div>
        <div className='w-auto h-auto flex flex-shrink justify-end items-end bg-none'>
          <div className='w-full h-full bg-none flex justify-end items-center px-1 md:px-10'>
              {children}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      <div>
        {playlistTracks && (
          <MultipleTracksTableNoHeader tracks={playlistTracks} handleChangeTrack={handleChangeTrack}> 
            <Header></Header>
          </MultipleTracksTableNoHeader>
        )}
        {playlistTopArtists && (
          <PlaylistTopArtistsTable topArtists={playlistTopArtists} />
        )}
        <div>
          {error && <div className="text-red-600 px-6 py-4">Error: {error.message}</div>}
          {loading && <div className="px-6 py-4">Loading recommendations...</div>}
          {sourceAlbumTracks && (
            <MultipleTracksTable 
              tracks={sourceAlbumTracks} 
              handleChangeTrack={handleChangeTrack}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default PlaylistHero;