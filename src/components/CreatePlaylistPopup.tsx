import React, { useEffect, useRef, useState } from "react";
import PlaylistForm from "./PlaylistForm";
import { CreatePlaylistData } from "@/types";
import { MdClear, MdClose } from "react-icons/md";
import { X } from 'lucide-react';


interface CreatePlaylistPopupProps {
  handlePlaylistSubmit: (data: CreatePlaylistData) => void;
}

const CreatePlaylistPopup: React.FC<CreatePlaylistPopupProps> = ({handlePlaylistSubmit}) => {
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

  return (
    <div className="flex flex-row-reverse justify-start items-end gap-5 space-x-25">
      <div id="button-cont" className="flex justify-center items-center ">
        <button
          onClick={() => setOpen(true)}
          className="px-4 py-2 h-12 min-w-[120px] bg-cyan-500/50 backdrop-blur-xl text-white text-xl truncate font-semibold rounded-md transition-all duration-600 shadow-md shadow-black hover:shadow-lg hover:shadow-black hover:-translate-y-1  outline outline-[.1px] outline-white"
        >
          Get Playlist
        </button>
      </div>
      <div className="flex h-full items-center justify-center pb-1">
        <X className="w-6 text-gray-200 shadow-md shadow-black" strokeWidth={3}></X>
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
            }}/>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreatePlaylistPopup;