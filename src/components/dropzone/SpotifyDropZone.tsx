import React, { useState, useEffect } from 'react';
import { useSpotifyPlaylists, useSpotifyTracks } from '@/hooks';
import { getPlaylistTracks } from '@/lib/parsers/parseSpotifyPlaylist';
import CurrentUserPlaylistsTable from '../displays/CurrentUserPlaylistsTable';
import PlaylistTable from '../displays/PlaylistTable';
import PlaylistHero from '../displays/PlaylistHero';
import { SpotifyImage, SpotifyPlaylist } from '@/types';
import Image from "next/image"
import VinylAnimation from './VinylAnimation';
import { withSpotifyScopes } from '@/hooks/useSpotifyScopes';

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

  const [isDragHovered, setIsDragHovered] = useState(false);

  const [isSpinning, setIsSpinning] = useState(false);
  const [playlistImage, setPlaylistImage] = useState<SpotifyImage>();

  const handleDrop = async (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();

    setIsSpinning(true);
    setIsDragHovered(false);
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
        setPlaylistImage(displayPlaylist.images[0]);
      }
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault(); // Required to allow drop

    setIsDragHovered(true);
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault();

    setIsDragHovered(false);
  }

  return (
    <div
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragExit={handleMouseLeave}
      onMouseLeave={handleMouseLeave}
      className={`h-full w-full max-w-[700px] relative rounded-2xl flex flex-col justify-center items-center transition-all duration-1000 border-4 border-dotted border-white ${isDragHovered ? '-translate-y-5' : 'translate-y-0'} ${isSpinning || playlistImage ? '!border-transparent ' : ' border-white'}`}
    >
      {/* Drop Zone Text */}
      <div className="flex items-center w-full p-10 justify-center z-20">
        <div
          className={`h-20 !w-60 bg-indigo-800/90 backdrop-blur-sm flex justify-center items-center rounded-xl transition-all duration-1000   ${isSpinning || playlistImage ? 'opacity-0' : 'opacity-100 border border-4 border-dotted'
            }`}
        >
          <h1 className="text-white text-center tracking-wide text-wrap  text-3xl">Drag & Drop Playlist Here</h1>
        </div>
      </div>
      <div className='px-20 pb-20 col-span-1 row-span-1 w-full h-full flex items-center justify-center'>
        <VinylAnimation isSpinning={isSpinning} setIsSpinning={setIsSpinning} playlistImage={playlistImage} className=''></VinylAnimation>
      </div>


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

export default withSpotifyScopes(
  SpotifyDropZone,
  'managePlaylists'
);