'use client';

import React, { createContext, useContext } from 'react';
import { useSession } from 'next-auth/react';

interface SpotifyContextType {
  isAuthenticated: boolean;
  isLoading: boolean;
  userId: string | null;
}

const SpotifyContext = createContext<SpotifyContextType | undefined>(undefined);

export const SpotifyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { data: session, status } = useSession();

  const value: SpotifyContextType = {
    isAuthenticated: status === 'authenticated',
    isLoading: status === 'loading',
    userId: session?.user?.id || null,
  };

  return (
    <SpotifyContext.Provider value={value}>
      {children}
    </SpotifyContext.Provider>
  );
};

export const useSpotifyContext = () => {
  const context = useContext(SpotifyContext);
  if (!context) {
    throw new Error('useSpotifyContext must be used within a SpotifyProvider');
  }
  return context;
};