import { useCallback, useEffect, useRef, useState } from 'react';
import { createArabicMusicController } from '../utils/arabicMusic';

export function useBackgroundMusic(musicUrl) {
  const controllerRef = useRef(null);
  const [state, setState] = useState(() => ({
    started: false,
    isMuted: false,
    isSupported: Boolean(
      musicUrl || (typeof window !== 'undefined' && (window.AudioContext || window.webkitAudioContext))
    ),
  }));

  useEffect(() => {
    const controller = createArabicMusicController(musicUrl, setState);
    controllerRef.current = controller;

    const handleVisibility = () => {
      if (document.hidden) controller.pauseForVisibility();
      else controller.resumeFromVisibility();
    };

    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      controller.dispose();
      if (controllerRef.current === controller) {
        controllerRef.current = null;
      }
    };
  }, [musicUrl]);

  const start = useCallback(() => {
    controllerRef.current?.start();
  }, []);

  const toggle = useCallback(() => {
    controllerRef.current?.toggle();
  }, []);

  return {
    ...state,
    start,
    toggle,
  };
}
