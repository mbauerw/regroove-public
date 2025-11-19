import React, { useState, useMemo } from 'react';
import { MultipleTracks, AlbumTrack, AlbumTracks, SpotifyAlbum } from '@/types';
import { getAlbumTrackIds } from '@/lib/parsers/parseAlbumTracks';
import AlbumTracksTable from './AlbumTracksTable';
import { useSpotifyAlbums } from '@/hooks';
import { useSpotifyAuth } from '@/hooks';
import Image from 'next/image';
import { HiOutlinePlayPause, HiPlay, HiPlayPause, HiMiniPlayPause } from "react-icons/hi2";


type SortField = 'track' | 'artist' | 'duration' | 'popularity' | 'explicit';
type SortDirection = 'asc' | 'desc';

interface MultipleTracksTableProps {
  children?: React.ReactNode
  tracks: MultipleTracks
  handleChangeTrack: (trackId: string) => void
  title?: string
  displayImage?: string
}

const MultipleTracksTable: React.FC<MultipleTracksTableProps> = ({children, tracks, handleChangeTrack, title = `Sorted Tracks`, displayImage="/white-logo-album.png" }) => {
  const [currentPage, setCurrentPage] = useState(0);
  const [sortField, setSortField] = useState<SortField | null>(null);
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');
  const tracksPerPage = 10;
  
  const validTracks = tracks.tracks.filter(t => t !== null);

  const [albumName, setAlbumName] = useState<string>();
  const [displayAlbum, setDisplayAlbum] = useState<SpotifyAlbum>();

  // Sort the tracks based on current sort field and direction
  const sortedTracks = useMemo(() => {
    if (!sortField) return validTracks;

    const sorted = [...validTracks].sort((a, b) => {
      let comparison = 0;

      switch (sortField) {
        case 'track':
          comparison = a!.name.localeCompare(b!.name);
          break;
        case 'artist':
          const artistA = a!.artists.map(artist => artist.name).join(', ');
          const artistB = b!.artists.map(artist => artist.name).join(', ');
          comparison = artistA.localeCompare(artistB);
          break;
        case 'duration':
          comparison = a!.duration_ms - b!.duration_ms;
          break;
        case 'popularity':
          comparison = a!.popularity - b!.popularity;
          break;
        case 'explicit':
          comparison = (a!.explicit ? 1 : 0) - (b!.explicit ? 1 : 0);
          break;
      }

      return sortDirection === 'asc' ? comparison : -comparison;
    });

    return sorted;
  }, [validTracks, sortField, sortDirection]);

  const totalPages = Math.ceil(sortedTracks.length / tracksPerPage);
  
  const startIndex = currentPage * tracksPerPage;
  const endIndex = startIndex + tracksPerPage;
  const currentTracks = sortedTracks.slice(startIndex, endIndex);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
    setCurrentPage(0);
  };

  const handlePrevPage = () => {
    setCurrentPage(prev => Math.max(0, prev - 1));
  };

  const handleNextPage = () => {
    setCurrentPage(prev => Math.min(totalPages - 1, prev + 1));
  };

  const handleGetAlbumTracks = (album: SpotifyAlbum) => {
    setDisplayAlbum(album)
  }

  // Helper component for sortable column headers
  const SortableHeader: React.FC<{ field: SortField; children: React.ReactNode }> = ({ field, children }) => (
    <th 
      className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider cursor-pointer hover:text-gray-200 select-none transition-colors"
      onClick={() => handleSort(field)}
    >
      <div className="flex items-center gap-2">
        {children}
        {sortField === field && (
          <span className="text-gray-300">
            {sortDirection === 'asc' ? '↑' : '↓'}
          </span>
        )}
      </div>
    </th>
  );

  const bgTable = 'bg-gradient-to-b from-cyan-700 via-black to-black'
  
  return (
    <div className={`${bgTable} rounded-lg shadow-xl mt-6 border overflow-hidden border-gray-700`}>
      <div className="px-4 py-4 grid grid-cols-1 min-[600px]:grid-cols-[minmax(360px,2fr)_minmax(150px,1fr)] justify-between gap-5">
        <div className='flex flex-row gap-5 items-center'>
          <Image src={displayImage} alt="Recommendations Image" height={120} width={150} />
          <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-100">
            {title}
          </h3>
        </div>
        <div className='flex justify-end h-full w-full px-5'>
          {children}
        </div>
        
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-700 bg-gray-900/50 backdrop-blur-xl">
          <thead className="backdrop-blur-xl">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">#</th>
              <SortableHeader field="track">Track</SortableHeader>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider"></th>
              {/* <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider"></th> */}
              <SortableHeader field="artist">Artist</SortableHeader>
              <SortableHeader field="duration">Duration</SortableHeader>
              <SortableHeader field="popularity">Popularity</SortableHeader>
              <SortableHeader field="explicit">Explicit</SortableHeader>
            </tr>
          </thead>
          <tbody className=" divide-y divide-transparent">
            {currentTracks.map((track, index) => {
              const actualRank = startIndex + index + 1;
              return (
                <tr key={`${track!.id}-${actualRank}`} className="hover:bg-gray-700">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="font-bold text-gray-100">{actualRank}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className='flex flex-row justify-start space-x-5 items-center' > 
                      <Image src={track ? track!.album.images[0].url : ''} alt={track ? track!.album.name : ' '} width={50} height={50}/>
                      <div className="font-medium text-gray-100 truncate">{track!.name}</div>
                    </div>
                  </td>
                  <td className=" min-w-[50px] min-h-[50px] whitespace-nowrap">
                    <button
                      className=' h-[40px] w-[40px] bg-green-500 shadow-md hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-opacity-75 
                      border border-solid border-gray-600 rounded-full px-2 text-gray-900 font-medium transition-all duration-600'
                      onClick={() => handleChangeTrack(track!.id)}
                    >
                      <HiPlayPause className='text-black h-full w-full'/>
                    </button>
                  </td>
                  {/* <td className="px-6 py-4 whitespace-nowrap">
                    <button
                      className='bg-violet-600 shadow-md hover:bg-violet-700 focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-opacity-75 
                      border border-solid border-gray-600 rounded-md px-2 text-gray-900 font-medium transition-all duration-600'
                      onClick={() => handleGetAlbumTracks(track!.album)}
                    >
                      Get Album
                    </button>
                  </td> */}
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                    {track!.artists.map(artist => artist.name).join(', ')}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                    {Math.floor(track!.duration_ms / 60000)}:{((track!.duration_ms % 60000) / 1000).toFixed(0).padStart(2, '0')}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                    <span className="font-medium">{track!.popularity}/100</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${track!.explicit
                      ? 'bg-red-900 text-red-200'
                      : 'bg-green-900 text-green-200'
                      }`}>
                      {track!.explicit ? 'Explicit' : 'Clean'}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      
      {/* Pagination Controls */}
      <div className="px-6 py-4 border-t border-gray-700 flex items-center justify-between">
        <button
          onClick={handlePrevPage}
          disabled={currentPage === 0}
          className="px-4 py-2 bg-gray-500 text-neutral-50 rounded hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Previous
        </button>
        <span className="text-gray-300">
          Page {currentPage + 1} of {totalPages}
        </span>
        <button
          onClick={handleNextPage}
          disabled={currentPage === totalPages - 1}
          className="px-4 py-2 bg-gray-500 text-neutral-50 rounded hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Next
        </button>
      </div>
      {displayAlbum && 
        <AlbumTracksTable album={displayAlbum} handleChangeTrack={handleChangeTrack}/>}
    </div>
  );
}

export default MultipleTracksTable;