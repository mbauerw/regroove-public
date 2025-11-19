import React, { useState } from 'react';

export default function DarkThemeModal() {
  const [isOpen, setIsOpen] = useState(false);

  const openModal = () => setIsOpen(true);
  const closeModal = () => setIsOpen(false);

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center">
      {/* Trigger Button */}
      <button
        onClick={openModal}
        className="px-6 py-3 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition-colors duration-200 font-medium"
      >
        Open Modal
      </button>

      {/* Modal Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          onClick={closeModal}
        >
          {/* Modal Container */}
          <div
            className="w-[400px] h-[400px] bg-gray-800 rounded-2xl overflow-hidden flex"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Left Panel */}
            <button
              className="flex-1 flex items-center justify-center bg-gray-700 hover:bg-indigo-600 transition-colors duration-200 text-white text-2xl font-bold border-r border-gray-600"
              onClick={() => {
                console.log('Left clicked');
                closeModal();
              }}
            >
              Left
            </button>

            {/* Right Panel */}
            <button
              className="flex-1 flex items-center justify-center bg-gray-700 hover:bg-emerald-600 transition-colors duration-200 text-white text-2xl font-bold"
              onClick={() => {
                console.log('Right clicked');
                closeModal();
              }}
            >
              Right
            </button>
          </div>
        </div>
      )}
    </div>
  );
}