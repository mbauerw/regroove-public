import React, { useEffect, useRef, useState } from "react";
import PlaylistForm from "./PlaylistForm";
import { CreatePlaylistData } from "@/types";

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
    <div className="flex justify-center items-center">
      <button
        onClick={() => setOpen(true)}
        className="px-4 py-2 bg-gradient-to-r from-blue-600 via-blue-500 to-blue-400 backdrop-blur-sm text-white rounded"
      >
        Create Playlist
      </button>

      {open && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          {/* Modal Content */}
          <div
            ref={modalRef}
            className="bg-white rounded-lg p-6 max-w-sm w-full text-center shadow-lg"
          >
            <h2 className="text-xl font-semibold mb-4">Centered Popup</h2>
            <p className="text-gray-600 mb-4">
              Click outside this box to close it.
            </p>
            <button
              onClick={() => setOpen(false)}
              className="px-4 py-2 bg-gray-800 text-white rounded"
            >
              Close
            </button>
            <PlaylistForm onSubmit={handlePlaylistSubmit}/>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreatePlaylistPopup;



{/* <div
id="modal"
className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
>
<div ref={modalRef} className="bg-white rounded-lg p-6 max-w-sm w-full text-center shadow-lg">
  <h2 className="text-xl font-semibold mb-4">Centered Popup</h2>
  <p className="text-gray-600 mb-4">This element is centered on the screen.</p>
  <button
    className="px-4 py-2 bg-gray-800 text-white rounded"
    onClick={() => setOpen(false)}
  >
    Close
  </button>
  <PlaylistForm onSubmit={handlePlaylistSubmit} />
</div>
</div> */}