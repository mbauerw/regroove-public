'use client'

import { useState } from 'react';

interface RandomnessDropdownProp {
  randomness: string;
  setRandomness: (val: string) => void;
}

const RandomnessDropdown: React.FC<RandomnessDropdownProp> = ({randomness, setRandomness}) => {
  const [selectedOption, setSelectedOption] = useState<string>('option1');
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRandomness(event.target.value);
  };

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className='relative z-200 '>
      <button onClick={toggleMenu}>
        Menu {isOpen ? '▲' : '▼'}
      </button>

      {isOpen && (
        <div className='absolute top-full left-0 mt-2 p-3 border border-gray-300 bg-white shadow-lg z-50 min-w-[250px]'>
          <label style={{ display: 'block', marginBottom: '8px' }}>
            <input
              type="radio"
              name="myGroup"
              value={'1'}
              checked={randomness === '1'}
              onChange={handleChange}
            />
            {' '}Just the Classics
          </label>

          <label style={{ display: 'block', marginBottom: '8px' }}>
            <input
              type="radio"
              name="myGroup"
              value={'2'}
              checked={randomness === '2'}
              onChange={handleChange}
            />
            {' '}Mix of the Hits and Deep cuts
          </label>

          <label style={{ display: 'block', marginBottom: '8px' }}>
            <input
              type="radio"
              name="myGroup"
              value={'3'}
              checked={randomness === '3'}
              onChange={handleChange}
            />
            {' '}Anything Goes!
          </label>
        </div>
      )}

      <p>Selected: {selectedOption}</p>
    </div>
  );
}

export default RandomnessDropdown;