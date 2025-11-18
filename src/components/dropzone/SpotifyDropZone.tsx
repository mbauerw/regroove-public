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
import RandomnessDropdown from './RandomnessDropdown';

interface SpotifyDropZoneProps {
  handleChangeTrack: (trackId: string) => void;
  handleClearRecommends: () => void;
  setDisplayPlaylist: (displayPlaylist: SpotifyPlaylist) => void;
  isSpinning: boolean;
  setIsSpinning: (state: boolean) => void;
  randomness: string;
  setRandomness: (val: string) => void;
  
}

const SpotifyDropZone: React.FC<SpotifyDropZoneProps> = ({ handleChangeTrack, handleClearRecommends, setDisplayPlaylist, isSpinning, setIsSpinning, randomness, setRandomness }) => {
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

  // const [isSpinning, setIsSpinning] = useState(false);
  const [playlistImage, setPlaylistImage] = useState<SpotifyImage>();

  const handleDrop = async (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();

    handleClearRecommends;
    setIsSpinning(true);
    setIsDragHovered(false);
    const url = e.dataTransfer.getData('text/uri-list') ||
      e.dataTransfer.getData('text/plain');

    if (url && url.includes('spotify.com')) {
      const spotifyId = url.split('/').pop()?.split('?')[0];
      if (!spotifyId) {
        return;
      }
      const displayPlaylist = await fetchPlaylist(spotifyId);
      if (displayPlaylist) {
        setDisplayPlaylist(displayPlaylist);
        setPlaylistImage(displayPlaylist.images[0]);
      }
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();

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
      onDragLeave={handleMouseLeave}
      className={`h-full w-full max-w-[900px] relative rounded-2xl flex flex-col justify-center items-center transition-all duration-1000 border-4 border-dotted border-white ${isDragHovered ? '-translate-y-5' : '!translate-y-0'} ${isSpinning || playlistImage ? '!border-transparent ' : ' border-white'}`}
    >
      {/* Drop Zone Text */}
      <div className={`absolute inset-0 flex items-center w-full p-10 justify-center content-center pointer-events-none z-30`}>
        <div
          className={`h-20 !w-60 bg-black backdrop-blur-sm flex justify-center items-center rounded-xl transition-all duration-1000   ${isSpinning || playlistImage ? 'opacity-0' : 'opacity-100 border border-4 border-dotted'
            }`}
        >
          <h1 className="text-white text-center tracking-wide text-wrap  text-3xl">Drag & Drop Playlist Here</h1>
        </div>
      </div>
      
      <div className='p-2 xs:p-5 sm:p-10 lg:p-15 xl:p-20 col-span-1 row-span-1 max-w-[800px] w-full h-full flex items-center content-center justify-center'>
        {/* <div className='absolute top-0 left-0 h-10 w-20 bg-none z-50'>
          <RandomnessDropdown randomness={randomness} setRandomness={setRandomness} />
        </div> */}
        <VinylAnimation isSpinning={isSpinning} setIsSpinning={setIsSpinning} playlistImage={playlistImage} randomness={randomness} setRandomness={setRandomness} className=''></VinylAnimation>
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

export default SpotifyDropZone;
