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
  mirrored?: boolean;
}

// Define types for Spotify IFrame API
interface SpotifyEmbedController {
  loadUri: (uri: string) => void;
  play: () => void;
  pause: () => void;
  resume: () => void;
  destroy: () => void;
  addListener: (event: string, callback: () => void) => void;
}

interface SpotifyIFrameAPI {
  createController: (
    element: HTMLElement,
    options: { uri: string; width: string | number; height: string | number },
    callback: (controller: SpotifyEmbedController) => void
  ) => void;
}

declare global {
  interface Window {
    onSpotifyIframeApiReady?: (IFrameAPI: SpotifyIFrameAPI) => void;
    SpotifyIFrameAPI?: SpotifyIFrameAPI;
  }
}

const SpotifyPlayer: React.FC<SpotifyPlayerProps> = ({ 
  trackId,
  shouldPause,
  handleChangeTrack: _handleChangeTrack,
  width = '50%', 
  height = '160',
  theme: _theme = 'dark',
  className = '',
  mirrored: _mirrored = true
}) => {
  const embedRef = useRef<HTMLDivElement>(null);
  const controllerRef = useRef<SpotifyEmbedController | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [prevTrackId, setPrevTrackId] = useState<string>('');

  useEffect(() => {
    let script = document.querySelector('script[src="https://open.spotify.com/embed/iframe-api/v1"]') as HTMLScriptElement;
    
    if (!script) {
      script = document.createElement('script');
      script.src = 'https://open.spotify.com/embed/iframe-api/v1';
      script.async = true;
      document.body.appendChild(script);
    }

    if (!window.onSpotifyIframeApiReady) {
      window.onSpotifyIframeApiReady = (IFrameAPI: SpotifyIFrameAPI) => {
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
        uri: defaultUri || 'https://open.spotify.com/track/5CsQiYEc9glNTs8h7GygyC?si=887141beed754804',
        width: width,
        height: height,
      };

      const callback = (EmbedController: SpotifyEmbedController) => {
        controllerRef.current = EmbedController;

        EmbedController.addListener('ready', () => {
          // Player is ready
        });
      };

      window.SpotifyIFrameAPI.createController(embedRef.current, options, callback);
    }
  }, [isReady, trackId, width, height]);

  useEffect(() => {
    if (trackId === prevTrackId && shouldPause) {
      setTimeout(() => {
        controllerRef.current?.pause();
      }, 200);
      return;
    }
    if (trackId === prevTrackId && !shouldPause) {
      controllerRef.current?.resume();
      return;
    }
    if (controllerRef.current && trackId) {
      const cleanTrackId = trackId.split('?')[0].trim();
      controllerRef.current.loadUri(`spotify:track:${cleanTrackId}`);
      setPrevTrackId(trackId);
      setTimeout(() => {
        controllerRef.current?.play();
      }, 300);
    }
  }, [trackId, shouldPause, prevTrackId]);

  return (
    <div
      ref={embedRef} 
      id="spotify-embed"
      className={`rounded-lg shadow-lg ${className}`}
    />
  );
};

export default SpotifyPlayer;