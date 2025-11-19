import React, { useEffect, useRef, useState } from "react";
import PlaylistForm from "./PlaylistForm";
import { CreatePlaylistData } from "@/types";
import { MdClear, MdClose } from "react-icons/md";
import { X } from 'lucide-react';
import { MdOutlineLibraryMusic } from "react-icons/md";
import type { SpotifyPlaylist } from "@/types";
import { useSpotifyPlaylists } from "@/hooks";
import Image from "next/image";


interface ReGroovePopupProps {
  playlist: SpotifyPlaylist;
  setDisplayPlaylist: (displayPlaylist: SpotifyPlaylist) => void;
  isSpinning?: boolean;
  setIsSpinning?: (state: boolean) => void;
  handleClearRecommends?: () => void;

}

const ReGroovePopup: React.FC<ReGroovePopupProps> = ({ setDisplayPlaylist, handleClearRecommends, playlist }) => {
  const [open, setOpen] = useState(false);
  const modalRef = useRef<HTMLDivElement | null>(null);

  const {
      playlistItems,
      currentUserPlaylists,
      loading: playlistsLoading,
      error: playlistsError,
      fetchPlaylist,
      fetchPlaylistItems,
      fetchCurrentUserPlaylists,
      clearData: clearPlaylistsData,
    } = useSpotifyPlaylists(); 

  const handleRegroove = () => {
    if (playlist) {
      setDisplayPlaylist(playlist)
    }

  }  
  const blackB = "relative px-4 py-2 group h-20 min-w-[120px] bg-black backdrop-blur-xl text-neutral-200 text-xl outline outline-[2px] outline-gray-800 truncate font-semibold rounded-md transition-all duration-600 shadow-md shadow-white hover:shadow-lg hover:shadow-white hover:-translate-y-1 "

  return (
    <div className="flex flex-row-reverse justify-start items-end gap-5 space-x-25 ">
      <div id="button-cont" className="flex relative group justify-center items-center overflow-visible">
        <div
          className=" absolute left-1/2 -translate-x-1/2 bottom-full mb-3 bg-gray-800 text-white text-sm px-2 py-1 rounded whitespace-nowrap
                opacity-0 group-hover:opacity-100 transition-opacity duration-100 delay-0 group-hover:delay-[1000ms] pointer-events-none z-100"
        >
          ReGroove this playlist
        </div>
        <button
          onClick={handleRegroove}
          className="relative flex items-center justify-center px-4 py-2 group h-20 min-w-[120px] bg-none backdrop-blur-xl text-neutral-200 text-xl outline outline-[4px] outline-white truncate font-semibold rounded-md transition-all duration-600 shadow-lg shadow-black hover:shadow-xl hover:shadow-black hover:-translate-y-1 "
        >
          <Image src="/white-logo-album.png" alt="ReGroove" width={70} height={70}  className="text-neutral-200" />
        </button>
      </div>
      <div className="flex h-full relative group items-center justify-center pb-1 overflow-visible">
        <div
          className=" absolute left-1/2 -translate-x-1/2 bottom-full mb-3 bg-gray-800 text-white text-sm px-2 py-1 rounded whitespace-nowrap
                opacity-0 group-hover:opacity-100 transition-opacity duration-100 delay-0 group-hover:delay-[1000ms] z-100"
        >
          Clear Playlist
        </div>
        {handleClearRecommends && 
          <X onClick={handleClearRecommends} className="w-6 text-gray-200 hover:-translate-y-1 cursor-pointer transition-all duration-600" strokeWidth={3}></X>
        }
      </div>
    </div>
  );
};

export default ReGroovePopup;