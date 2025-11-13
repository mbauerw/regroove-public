import React, { useEffect, useRef, useState } from "react";
import PlaylistForm from "./PlaylistForm";
import { CreatePlaylistData } from "@/types";
import { MdClear, MdClose } from "react-icons/md";
import { X } from 'lucide-react';
import { MdOutlineLibraryMusic } from "react-icons/md";


interface CreatePlaylistPopupProps {
  handlePlaylistSubmit: (data: CreatePlaylistData) => void;
  handleClearRecommends: () => void;

}

const CreatePlaylistPopup: React.FC<CreatePlaylistPopupProps> = ({ handlePlaylistSubmit, handleClearRecommends }) => {
  const [open, setOpen] = useState(false);
  const modalRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open]);

  const blackB = "relative px-4 py-2 group h-20 min-w-[120px] bg-black backdrop-blur-xl text-neutral-200 text-xl outline outline-[2px] outline-gray-800 truncate font-semibold rounded-md transition-all duration-600 shadow-md shadow-white hover:shadow-lg hover:shadow-white hover:-translate-y-1 "

  return (
    <div className="flex flex-row-reverse justify-start items-end gap-5 space-x-25 ">
      <div id="button-cont" className="flex relative group justify-center items-center overflow-visible">
        <div
            className=" absolute left-1/2 -translate-x-1/2 bottom-full mb-3 bg-gray-800 text-white text-sm px-2 py-1 rounded whitespace-nowrap
                opacity-0 group-hover:opacity-100 transition-opacity duration-100 delay-0 group-hover:delay-[1000ms] pointer-events-none z-100"
          >
            Upload playlist directly to Spotify
          </div>
        <button
          onClick={() => setOpen(true)}
          className="relative px-4 py-2 group h-20 min-w-[120px] bg-none backdrop-blur-xl text-neutral-200 text-xl outline outline-[4px] outline-white truncate font-semibold rounded-md transition-all duration-600 shadow-lg shadow-black hover:shadow-xl hover:shadow-black hover:-translate-y-1 "
        >
          <MdOutlineLibraryMusic className="w-full h-full text-neutral-200" />
        </button>
      </div>
      <div className="flex h-full relative group items-center justify-center pb-1 overflow-visible">
        <div
            className=" absolute left-1/2 -translate-x-1/2 bottom-full mb-3 bg-gray-800 text-white text-sm px-2 py-1 rounded whitespace-nowrap
                opacity-0 group-hover:opacity-100 transition-opacity duration-100 delay-0 group-hover:delay-[1000ms] z-100"
          >
            Clear Playlist
          </div>
        <X onClick={handleClearRecommends} className="w-6 text-gray-200 hover:-translate-y-1 cursor-pointer transition-all duration-600" strokeWidth={3}></X>
      </div>

      {open && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-70 backdrop-blur-sm z-50">
          {/* Modal Content */}
          <div
            ref={modalRef}
            className="bg-gray-900 rounded-lg p-6 max-w-sm w-full shadow-2xl border border-gray-700"
          >
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-neutral-200">Create Your Playlist</h2>
              <button
                onClick={() => setOpen(false)}
                className="text-gray-400 hover:text-neutral-200 transition-colors"
                aria-label="Close modal"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <p className="text-gray-400 mb-6 text-sm">
              Fill in the details below to create your new playlist.
            </p>

            <PlaylistForm onSubmit={(data) => {
              handlePlaylistSubmit(data);
              setOpen(false);
            }} />
          </div>
        </div>
      )}
    </div>
  );
};

export default CreatePlaylistPopup;