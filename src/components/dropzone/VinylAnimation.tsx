'use client'

import React, { useRef, useEffect, useState } from 'react';
import Image from 'next/image';
import { SpotifyImage } from '@/types';
import RandomnessDropdown from './RandomnessDropdown';

interface VinylAnimationProps {
  isSpinning: boolean;
  setIsSpinning: (val: boolean) => void;
  playlistImage: SpotifyImage | undefined;
  className?: string;
  randomness: string;
  setRandomness: (val: string) => void;
}

const VinylAnimation: React.FC<VinylAnimationProps> = ({ isSpinning, setIsSpinning, playlistImage, className, randomness, setRandomness }) => {
  const vinylRef = useRef<HTMLDivElement>(null);
  const tonearmRef = useRef<HTMLDivElement>(null);
  const requestRef = useRef<number>(0);
  const rotationRef = useRef<number>(0);
  const speedRef = useRef<number>(0); // degrees per frame-ish
  const targetSpeedRef = useRef<number>(0);

  const animate = () => {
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

  useEffect(() => {
    targetSpeedRef.current = isSpinning ? 1.3 : 0; // adjust 3 for faster spin, 0 to stop
  }, [isSpinning]);

  const handleClick = () => setIsSpinning(!isSpinning);

  return (
    <div onClick={handleClick} className={`aspect-square relative w-full cursor-pointer max-w-full max-h-full flex items-center justify-center bg-yellow-950 p-10 rounded-lg border border-neutral-300 outline-white outline-4 shadow shadow-black shadow-xl z-10`}>
    <div className='absolute bottom-2 left-0 h-10 w-20 bg-none z-10'>
            <RandomnessDropdown randomness={randomness} setRandomness={setRandomness} />
       </div>
      <div className="relative cursor-pointer" >
      
        {/* Glow effect behind the vinyl */}
        {isSpinning && (
          <div className="absolute inset-0 blur-2xl opacity-50 bg-pink-500 rounded-full animate-pulse"></div>
        )}

        {/* Vinyl record */}
        <div className='relative '>
          
          <div
            ref={vinylRef}
            className="w-full h-full "
            style={{ transformOrigin: 'center center' }}
          >
            <Image
              src="/vinyl/vinyl-icon-crop.png"
              alt="ReGroove Album"
              width={800}
              height={800}
              className="object-contain"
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
              className="object-contain w-full h-full pointer-events-none"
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