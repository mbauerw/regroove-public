'use client'

import { useState, useRef } from 'react';
import { IoMdArrowDropdownCircle } from 'react-icons/io';
import { IoIosInformationCircleOutline } from 'react-icons/io';

interface RandomnessDropdownProp {
  randomness: string;
  setRandomness: (val: string) => void;
}

const RandomnessDropdown: React.FC<RandomnessDropdownProp> = ({ randomness, setRandomness }) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const closeTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    event.stopPropagation();
    setRandomness(event.target.value);
  };

  const toggleMenu = (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
    e.stopPropagation();
    setIsOpen(!isOpen);
  };

  const handleMouseLeave = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setIsOpen(false);
    }, 500);
  };

  const handleMouseEnter = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  };

  return (
    <div 
    onMouseLeave={handleMouseLeave}
    onMouseEnter={handleMouseEnter}
    className="relative flex flex-row items-center justify-center w-[160px] h-[30px] mt-2 ml-2 
      bg-gradient-to-br from-yellow-950 via-amber-950 to-yellow-950 
      shadow-[0_2px_6px_rgba(0,0,0,0.4)] outline outline-[2px] outline-gray-900/60 rounded-sm
      backdrop-blur-md text-gray-400 shadow shadow-md shadow-black  text-sm tracking-wide z-250 transition-all duration-200">
      
      {/* Main button */}
      <button 
        onClick={(e) => toggleMenu(e)} 
        className="flex flex-row justify-center items-center gap-2 text-center text-[14px] font-medium tracking-wide uppercase
        hover:text-gray-300 hover:scale-[1.02] active:scale-[0.98]  transition-all duration-200"
      >
        Source
        <IoMdArrowDropdownCircle 
          className={`w-4 h-4 transition-transform duration-500 ease-in-out ${isOpen ? 'rotate-180' : ''}`} 
        />
      </button>

      {/* Info icon + tooltip */}
      <div className="absolute top-1 right-1 group cursor-help">
        <IoIosInformationCircleOutline className="h-[13px] w-[13px] opacity-70 group-hover:opacity-100 transition-opacity" />
        <div className="absolute left-1/2 -translate-x-1/2 bottom-full bg-gray-200 text-gray-800 text-[10px] mb-2
          px-3 py-2  shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible 
          transition-all duration-300 pointer-events-none z-[100] w-[280px] text-left leading-snug border border-gray-700">
          Choose the range of potential tracks ReGroove will source from.<br />
          <strong>Just the Classics:</strong> Most popular songs only.<br />
          <strong>Mix of Hits and Deep Cuts:</strong> Balanced range of catalog.<br />
          <strong>Surprise Me!:</strong> Almost completely random.
        </div>
      </div>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute top-full left-0 outline outline-[1px] outline-gray-900/60 bg-gray-800 text-gray-400 
          backdrop-blur-sm  shadow-xl !z-600 w-[160px] overflow-hidden animate-fade-in text-[11px]">
          
          {[
            { value: '1', label: 'Just the Classics' },
            { value: '2', label: '(default) Mix of Hits and Deep Cuts' },
            { value: '3', label: 'Anything Goes!' }
          ].map((opt) => (
            <label 
              key={opt.value}
              className="flex items-center gap-2 px-3 py-2 hover:bg-gray-700/70 cursor-pointer border border-gray-900 border-1 transition-colors"
            >
              <input
                type="radio"
                name="randomness"
                value={opt.value}
                checked={randomness === opt.value}
                onChange={handleChange}
                className="accent-black"
              />
              {opt.label}
            </label>
          ))}
        </div>
      )}
    </div>
  );
};

export default RandomnessDropdown;
