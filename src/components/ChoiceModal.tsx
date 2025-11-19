import React, { useState } from 'react';
import Link from 'next/link';

interface DarkThemeModalProps {
  setLeft: (val: boolean) => void;
  setRight: (val: boolean) => void;
}

export default function DarkThemeModal({ setLeft, setRight }: DarkThemeModalProps) {
  const [isOpen, setIsOpen] = useState(false);

  const openModal = () => setIsOpen(true);
  const closeModal = () => setIsOpen(false);

  const handleClickLeft = () => {
    setLeft(true);
    setRight(false);
    closeModal();
  };

  const handleClickRight = () => {
    setRight(true);
    setLeft(false);
    closeModal();
  };

  return (
    <div className="font-regroove relative">
      {/* Trigger Button */}
      <button
        onClick={openModal}
        className="group relative h-12 bg-green-500 hover:bg-green-600 backdrop-blur-xl outline outline-1 outline-green-500 text-white py-1 px-1 sm:py-2 sm:px-1 md:px-4 md:py-3 rounded-lg disabled:opacity-50 !overflow-visible"
      >
        Connect Spotify
        <div
          className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 bg-gray-800 text-white text-sm px-2 py-1 rounded whitespace-nowrap
              opacity-0 group-hover:opacity-100 transition-opacity duration-100 delay-0 group-hover:delay-[2000ms] pointer-events-none z-10"
        >
          Connect Spotify to add playlists directly
        </div>
      </button>

      {/* Modal */}
      {isOpen && (
        <>
          {/* Backdrop to catch clicks outside */}
          <div
            className="fixed inset-0 z-40"
            onClick={closeModal}
          />
          
          {/* Modal Content */}
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 md:-top-[20px] md:left-1/2 md:-translate-x-[220px] w-[280px] h-[220px] min-[480px]:w-[400px] min-[480px]:h-[300px] bg-black outline outline-1 outline-neutral-500 rounded-2xl overflow-hidden flex p-3 min-[480px]:p-5 gap-2 min-[480px]:gap-4 z-50"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={closeModal}
              className="absolute -top-1 -right-1 w-8 h-8 flex items-center justify-center text-gray-400 hover:text-white transition-colors duration-200 z-10"
            >
              ✕
            </button>

            {/* Left Panel */}
            <div className="flex-1 basis-0">
              <Link
                href="/login"
                className="w-full h-full flex items-center justify-center bg-green-600 hover:bg-green-700 transition-colors duration-200 text-white text-lg min-[480px]:text-2xl font-bold rounded-lg outline outline-1 outline-white p-2 min-[480px]:p-4"
                onClick={handleClickLeft}
              >
                <div className="text-center">
                  Request Spotify Access
                </div>
              </Link>
            </div>

            {/* Right Panel */}
            <div className="flex-1 basis-0 ">
              <button
                className="w-full h-full flex items-center justify-center bg-cyan-500 hover:bg-cyan-600 transition-colors duration-200 text-white text-lg min-[480px]:text-2xl font-bold rounded-lg outline outline-1 outline-white p-2 min-[480px]:p-4"
                onClick={handleClickRight}
              >
                <div className="text-center">
                  Use ReGroove profile as Example
                </div>
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}