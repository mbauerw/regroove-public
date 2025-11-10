import React, { useState, useEffect } from 'react';
import { CurrentUserPlaylists, SpotifyPlaylist, MultipleTracks, PlaylistArtists, PlaylistTopArtists } from '@/types';
import MultipleTracksTable from '../displays/MultipleTracksTable';
import { useGetRecommendations } from '@/hooks/useGetRecommendations';
import { useSpotifyPlaylists } from '@/hooks';
import { getPlaylistArtists, getPlaylistTopArtists, getPlaylistTracks, rankPlaylistTracks } from '@/lib/parsers/parseSpotifyPlaylist';
import { useSession } from 'next-auth/react';
import { IoMdArrowDropupCircle } from "react-icons/io";



interface CurrentUserPlaylistSelectorProps {

}

const CurrentUserPlaylistSelector: React.FC<CurrentUserPlaylistSelectorProps> = () => {

  const { data: session, status } = useSession();

  const [playlistTracks, setPlaylistTracks] = useState<MultipleTracks>();
  const [playlistArtists, setPlaylistArtists] = useState<PlaylistArtists>();
  const [playlistTopArtists, setPlaylistTopArtists] = useState<PlaylistTopArtists>();
  const [artistTopTracks, setArtistTopTracks] = useState<MultipleTracks>();

  const [userSelectedPlaylist, setUserSelectedPlaylist] = useState<SpotifyPlaylist>();
  const [currentPlaylists, setCurrentPlaylists] = useState<CurrentUserPlaylists>();

  const [selectorExpand, setSelectorExpand] = useState<Boolean>(true);


  const {
    sourceAlbumTracks,
    fetchSourceTracks,
    getRecommendations,
    error: recommendationsError,
    loading: recommendationsLoading
  } = useGetRecommendations();

  const {
    playlist,
    playlistItems,
    currentUserPlaylists,
    userPlaylists,
    createdPlaylist,
    addItemsResponse,
    loading: playlistLoading,
    error: playlistError,
    fetchPlaylist,
    fetchPlaylistItems,
    fetchCurrentUserPlaylists,
    fetchUserPlaylists,
    createPlaylist,
    addItemsToPlaylist,
    clearData
  } = useSpotifyPlaylists();

  useEffect(() => {
    if (!session || status != 'authenticated') return;

    const getUserPlaylists = async () => {
      try {
        const playlists = await fetchCurrentUserPlaylists();
        if (playlists) {
          setCurrentPlaylists(playlists);
          console.log("The Playlists have landed")
        }

      } catch (error) {
        console.error('❌ Failed to request scopes:', error);
        throw error;
      }
    }

    getUserPlaylists();

  }, [session, status])


  const handleGetPlaylistTracks = async (playlist: SpotifyPlaylist) => {
    if (getPlaylistTracks) {
      try {
        const options = { market: 'US' }
        const tracks = await getPlaylistTracks(playlist, options);
        setPlaylistTracks(tracks);
        console.log(tracks);
        handleGetPlaylistArtists(tracks);
      } catch (error) {
        console.error('Error fetching playlist tracks:', error);
      }
    }
  };

  const handleGetPlaylistArtists = (playlistTracks: MultipleTracks) => {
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

  }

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
  }

  const handleGetRecommendations = async (playlist: SpotifyPlaylist) => {
    await getRecommendations(playlist);
  }

  const handleExpandClick = () => {
    setSelectorExpand(prev => !prev)

  }

  const handleDragStart = (e: React.DragEvent<HTMLTableRowElement>, playlist: SpotifyPlaylist) => {
    // Construct a Spotify URL that the drop zone can parse
    const spotifyUrl = `https://open.spotify.com/playlist/${playlist.id}`;
    
    // Set both formats for compatibility
    e.dataTransfer.setData('text/uri-list', spotifyUrl);
    e.dataTransfer.setData('text/plain', spotifyUrl);
    
    // Optional: Set drag effect
    e.dataTransfer.effectAllowed = 'copy';
  }

  const bgTable = 'bg-gradient-to-b from-cyan-700 via-black to-black'
  const outlineTable = 'outline-cyan-800'
  const textColor = 'text-white'

  if (!currentPlaylists){
    return (
      <div className={`${bgTable} scrollbar-hide rounded-lg shadow overflow-hidden max-w-[260px]`}>
        <div className={`px-6 py-4 border-b`}>
          <h3 className={`text-xl font-bold ${textColor}`}>
            Your Playlists
          </h3>
        </div>
        <h1>No Profile Connected</h1>
        <div className={`overflow-x-auto scrollbar-hide`}>
          <table className={`min-w-full divide-y divide-transparent`}>
            <thead className={`bg-gray-50 sticky top-0 z-10`}>
              <tr>
                <th className={`px-6 py-3 text-left text-xs font-medium ${textColor} uppercase tracking-wider`}>
                  Playlist
                </th>
                <th className={`px-6 py-3 text-left text-xs font-medium ${textColor} uppercase tracking-wider`}>
                  Tracks
                </th>
              </tr>
            </thead>
          </table>
      </div>
      </div>


    )
  }

    return (
    <div className=' scrollbar-hide'>
      <div className={`${bgTable} rounded-lg outline outline-2  ${outlineTable}  overflow-hidden max-w-[260px] z-50`}>
        <div className={`px-6 py-4 `}>
          <h3 className={`text-lg font-bold ${textColor}`}>
            Your Playlists ({currentPlaylists.total} total)
          </h3>
        </div>
        <div className={` !scrollbar-hide overflow-x-auto transition-[max-height] duration-2000  ${selectorExpand ? 'xl:!max-h-[700px] md:!max-h-[500px] max-h-[600px] ' : ' max-h-0'}`}>          
          <table className={`min-w-full divide-y divide-transparent`}>
            <thead className={`bg-black/80 sticky top-0 z-10`}>
              <tr>
                <th className={`px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider`}>
                  Playlist
                </th>
                <th className={`px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider`}>
                  Tracks
                </th>
                <th className={`px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider`}>
                  Public
                </th>
                <th className={`px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider`}>
                  Collaborative
                </th>
                <th className={`px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider`}>
                  Description
                </th>
              </tr>
            </thead>
         
              <tbody className={`divide-y divide-transparent`}>
                {currentPlaylists.items.map((playlist, index) => (
                  <tr 
                    key={playlist.id || index} 
                    className={`hover:bg-slate-900 cursor-grab active:cursor-grabbing`}
                    draggable={true}
                    onDragStart={(e) => handleDragStart(e, playlist)}
                  >
                    <td className={`px-6 py-4 whitespace-nowrap`}>
                      <div className={`flex items-center`}>
                        {playlist.images?.[0] && (
                          <img
                            src={playlist.images[0].url}
                            alt={playlist.name}
                            className={`w-10 h-10 rounded mr-3`}
                          />
                        )}
                        <div>
                          <div className={`font-medium ${textColor}`}>{playlist.name}</div>
                        </div>
                      </div>
                    </td>
                    <td className={`px-6 py-4 whitespace-nowrap text-sm ${textColor}`}>
                      {playlist.tracks.total}
                    </td>
                    <td className={`px-6 py-4 whitespace-nowrap text-sm ${textColor}`}>
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${playlist.public
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-800'
                        }`}>
                        {playlist.public ? 'Public' : 'Private'}
                      </span>
                    </td>
                    <td className={`px-6 py-4 whitespace-nowrap text-sm ${textColor}`}>
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${playlist.collaborative
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-gray-100 text-gray-800'
                        }`}>
                        {playlist.collaborative ? 'Yes' : 'No'}
                      </span>
                    </td>
                    <td className={`px-6 py-4 text-sm ${textColor} max-w-xs truncate`}>
                      {playlist.description || 'No description'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        
        <div>
      </div>
      
    </div>
    <button onClick={handleExpandClick} className={`pt-1 w-full h-15 bg-cyan-700 flex justify-center items-center outline-black hover:bg-cyan-500 rounded-b-xl transition-color duration-500`}>
      <IoMdArrowDropupCircle className={`w-8 h-8 transition-all duration-2000 ${selectorExpand ? '' : 'rotate-180'}`}></IoMdArrowDropupCircle>

    </button>
    </div>
  );
};

export default CurrentUserPlaylistSelector;