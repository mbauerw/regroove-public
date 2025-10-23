'use client'

import React, { useRef, useEffect, useState } from 'react';
import Image from 'next/image';

interface VinylAnimationProps {
  isSpinning: boolean;
  setIsSpinning: (val: boolean) => void;
}

const VinylAnimation: React.FC<VinylAnimationProps> = ({ isSpinning, setIsSpinning }) => {
  const vinylRef = useRef<HTMLDivElement>(null);
  const requestRef = useRef<number>(0);
  const rotationRef = useRef<number>(0);
  const speedRef = useRef<number>(0); // degrees per frame-ish
  const targetSpeedRef = useRef<number>(0);

  // --- Smooth animation loop ---
  const animate = () => {
    // Smoothly ease current speed toward target speed
    speedRef.current += (targetSpeedRef.current - speedRef.current) * 0.05; // ease factor

    rotationRef.current += speedRef.current;
    if (vinylRef.current) {
      vinylRef.current.style.transform = `rotate(${rotationRef.current}deg)`;
    }

    requestRef.current = requestAnimationFrame(animate);
  };

  useEffect(() => {
    requestRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(requestRef.current!);
  }, []);

  // --- Handle start/stop changes ---
  useEffect(() => {
    targetSpeedRef.current = isSpinning ? 2 : .2; // adjust 3 for faster spin, 0 to stop
  }, [isSpinning]);

  const handleClick = () => setIsSpinning(!isSpinning);

  return (
    <div className="flex items-center justify-center">
      <div className="relative cursor-pointer" onClick={handleClick}>
        {/* Glow effect behind the vinyl */}
        {isSpinning && (
          <div className="absolute inset-0 blur-2xl opacity-50 bg-pink-500 rounded-full animate-pulse"></div>
        )}

        {/* Drop Zone */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50">
          <div
            className={`h-20 w-80 bg-black border-2 border-dotted border-white flex justify-center items-center shadow-indigo-600 shadow-lg rounded-xl transition-all duration-1000 animate-bounce-medium  ${
              isSpinning ? 'opacity-0' : 'opacity-100'
            }`}
          >
            <h1 className="text-white text-4xl">Drop Playlist Here</h1>
          </div>
        </div>

        {/* Vinyl record */}
        <div
          ref={vinylRef}
          className="w-[80vw] h-[80vh] max-h-[80vw] max-w-[80vh]"
          style={{ transformOrigin: 'center center' }}
        >
          <Image
            src="/vinyl/vinyl-icon-crop.png"
            alt="ReGroove Album"
            width={800}
            height={800}
            className="object-contain w-full h-full"
          />
        </div>

        {/* Optional shadow */}
        <div className="absolute inset-0 rounded-full shadow-2xl shadow-black/50 z-0"></div>
      </div>
    </div>
  );
};

export default VinylAnimation;
