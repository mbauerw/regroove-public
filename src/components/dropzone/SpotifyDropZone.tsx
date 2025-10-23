import React, { useState, useEffect } from 'react';
import { useSpotifyPlaylists, useSpotifyTracks } from '@/hooks';
import { getPlaylistTracks } from '@/lib/parsers/parseSpotifyPlaylist';
import CurrentUserPlaylistsTable from '../displays/CurrentUserPlaylistsTable';
import PlaylistTable from '../displays/PlaylistTable';
import PlaylistHero from '../displays/PlaylistHero';
import { SpotifyPlaylist } from '@/types';
import Image from "next/image"
import VinylAnimation from './VinylAnimation';

interface SpotifyDropZoneProps {
  handleChangeTrack: (trackId: string) => void;
  setDisplayPlaylist: (displayPlaylist: SpotifyPlaylist) => void;
}

const SpotifyDropZone: React.FC<SpotifyDropZoneProps> = ({ handleChangeTrack, setDisplayPlaylist }) => {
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

  // playlists hooks
  const {
    playlist,
    playlistItems,
    currentUserPlaylists,
    loading: playlistsLoading,
    error: playlistsError,
    fetchPlaylist,
    fetchPlaylistItems,
    fetchCurrentUserPlaylists,
    clearData: clearPlaylistsData,
  } = useSpotifyPlaylists();

  const [isSpinning, setIsSpinning] = useState(false);

  const handleDrop = async (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();

    setIsSpinning(true);
    // Get the URL data from the drag event
    const url = e.dataTransfer.getData('text/uri-list') ||
      e.dataTransfer.getData('text/plain');

    if (url && url.includes('spotify.com')) {
      const spotifyId = url.split('/').pop()?.split('?')[0];
      if (!spotifyId) {
        console.log("couldn't get id");
        return;
      }
      const displayPlaylist = await fetchPlaylist(spotifyId);
      console.log('Spotify ID:', spotifyId);
      if (displayPlaylist) {
        setDisplayPlaylist(displayPlaylist);
      }
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault(); // Required to allow drop
  };

  return (
    <div
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      className='h-[900px] w-[70%] rounded-2xl flex justify-center items-center'
    >
     <VinylAnimation isSpinning={isSpinning} setIsSpinning={setIsSpinning}></VinylAnimation>
     
     
     {/*  <Image
        src="/vinyl/vinyl-icon.png"
        alt="ReGroove Album"
        width={900}
        height={900}
        className="object-contain" />
      <div className='w-[50%] h-[20%] bg-black border-2 border-dotted border-white z-50 flex justify-center items-center'>
        <div><h1 className='text-white text-4xl'>Drop Playlist Here</h1></div>
      </div> */}
    </div>
  );
}

export default SpotifyDropZone;