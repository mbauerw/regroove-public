// components/SpotifyPlayer.tsx
'use client';

import { useEffect, useRef, useState } from 'react';

interface SpotifyPlayerProps {
  trackId: string | undefined;
  shouldPause: boolean;
  handleChangeTrack?: (trackId: string) => void;
  width?: string | number;
  height?: string | number;
  theme?: 'dark' | 'light';
  className?: string;
  mirrored?: boolean; // New prop
}

declare global {
  interface Window {
    onSpotifyIframeApiReady?: (IFrameAPI: any) => void;
    SpotifyIFrameAPI?: any;
  }
}

const SpotifyPlayer: React.FC<SpotifyPlayerProps> = ({ 
  trackId,
  shouldPause,
  handleChangeTrack,
  width = '50%', 
  height = '160',
  theme = 'dark',
  className = '',
  mirrored = true // Default to false
}) => {
  const embedRef = useRef<HTMLDivElement>(null);
  const controllerRef = useRef<any>(null);
  const [isReady, setIsReady] = useState(false);
  const [prevTrackId, setPrevTrackId] = useState<string>('');
  const [isPaused, setIsPaused] = useState<Boolean>(false);

  useEffect(() => {
    let script = document.querySelector('script[src="https://open.spotify.com/embed/iframe-api/v1"]') as HTMLScriptElement;
    
    if (!script) {
      script = document.createElement('script');
      script.src = 'https://open.spotify.com/embed/iframe-api/v1';
      script.async = true;
      document.body.appendChild(script);
    }

    if (!window.onSpotifyIframeApiReady) {
      window.onSpotifyIframeApiReady = (IFrameAPI: any) => {
        window.SpotifyIFrameAPI = IFrameAPI;
        setIsReady(true);
      };
    } else if (window.SpotifyIFrameAPI) {
      setIsReady(true);
    }

    return () => {
      if (controllerRef.current) {
        controllerRef.current.destroy();
        controllerRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (isReady && embedRef.current && window.SpotifyIFrameAPI && !controllerRef.current) {
      const defaultUri = trackId ? `spotify:track:${trackId.split('?')[0].trim()}` : '';

      const options = {
        uri: defaultUri || 'https://open.spotify.com/track/2bNCdW4rLnCTzgqUXTTDO1',
        width: width,
        height: height,
      };

      const callback = (EmbedController: any) => {
        controllerRef.current = EmbedController;

        EmbedController.addListener('ready', () => {
          console.log('Embed ready');
        });
      };

      window.SpotifyIFrameAPI.createController(embedRef.current, options, callback);
    }
  }, [isReady, trackId, width, height]);

  useEffect(() => {
    if (trackId == prevTrackId && shouldPause){
      console.log(' Previous track, pause');
      setTimeout(() => {
        controllerRef.current?.pause();
      }, 200);
      setIsPaused(true);
      return;
    }
    if (trackId == prevTrackId && !shouldPause){
      console.log(' unpause');
      
      controllerRef.current?.resume();
      
      setIsPaused(false);
      return;
    }
    if (controllerRef.current && trackId) {
      console.log("Why must I suffer");
      const cleanTrackId = trackId.split('?')[0].trim();
      controllerRef.current.loadUri(`spotify:track:${cleanTrackId}`);
      setPrevTrackId(trackId);
      setIsPaused(false);
      setTimeout(() => {
        controllerRef.current?.play();
      }, 300);
    }
  }, [trackId, shouldPause, handleChangeTrack]);

  return (
    <div
      ref={embedRef} 
      id="spotify-embed"
      className={`rounded-lg shadow-lg ${className}`}
    />
  );
};

export default SpotifyPlayer;