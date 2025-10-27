'use client'

import React, { useRef, useEffect, useState } from 'react';
import Image from 'next/image';
import { SpotifyImage } from '@/types';

interface VinylAnimationProps {
  isSpinning: boolean;
  setIsSpinning: (val: boolean) => void;
  playlistImage: SpotifyImage | undefined;
}

const VinylAnimation: React.FC<VinylAnimationProps> = ({ isSpinning, setIsSpinning, playlistImage }) => {
  const vinylRef = useRef<HTMLDivElement>(null);
  const tonearmRef = useRef<HTMLDivElement>(null);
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
    targetSpeedRef.current = isSpinning ? 1.3 : 0; // adjust 3 for faster spin, 0 to stop
  }, [isSpinning]);

  const handleClick = () => setIsSpinning(!isSpinning);

  return (
    <div className="flex items-center justify-center bg-yellow-950 p-10 rounded-lg border border-neutral-300 outline-white outline-4 shadow shadow-black shadow-xl">
      <div className="relative cursor-pointer" onClick={handleClick}>
        {/* Glow effect behind the vinyl */}
        {isSpinning && (
          <div className="absolute inset-0 blur-2xl opacity-50 bg-pink-500 rounded-full animate-pulse"></div>
        )}

        {/* Drop Zone */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
          <div
            className={`h-20 w-80 bg-indigo-800/80 backdrop-blur-sm flex justify-center items-center rounded-xl transition-all duration-1000 animate-bounce-medium  ${isSpinning || playlistImage ? 'opacity-0' : 'opacity-100'
              }`}
          >
            <h1 className="text-white  text-4xl">Drop Playlist Here</h1>
          </div>
        </div>

        {/* Vinyl record */}
        <div className='relative'>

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
            {playlistImage && 
              <Image  
                src={playlistImage.url}
                alt="Playlist Image"
                width={150}
                height={150}
                className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'
                ></Image>
                }

          </div>

          {/* Tonearm */}
          <div
            ref={tonearmRef}
            className='absolute -top-12 -right-5 z-50 w-[50%] h-[40%]'
            style={{
              transform: 'rotate(0deg)'
            }}
          >
            <Image
              src="/vinyl/tonearm-white-left.png"
              alt="tonearm"
              width={400}
              height={400}
              className="object-contain w-full h-full"
            />

          </div>
        </div>

        {/* Optional shadow */}
        <div className="absolute inset-0 rounded-full shadow-2xl shadow-black/50 z-0"></div>
      </div>
    </div>
  );
};

export default VinylAnimation;
