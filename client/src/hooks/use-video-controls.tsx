import { useState, useEffect, useCallback, RefObject } from "react";

interface UseVideoControlsProps {
  autoPlay: boolean;
  autoHideControls: boolean;
  loopVideos: boolean;
  defaultVolume: number;
  scalingMode: string;
  controlHideDelay: number;
}

export function useVideoControls(
  videoRef: RefObject<HTMLVideoElement>,
  settings: UseVideoControlsProps
) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(settings.defaultVolume);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [progress, setProgress] = useState(0);
  const [showControls, setShowControls] = useState(true);
  const [controlsTimeout, setControlsTimeout] = useState<NodeJS.Timeout | null>(null);

  // Update video properties when settings change
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.volume = settings.defaultVolume / 100;
      setVolume(settings.defaultVolume);
    }
  }, [settings.defaultVolume, videoRef]);

  // Auto-hide controls functionality
  const resetControlsTimeout = useCallback(() => {
    if (controlsTimeout) {
      clearTimeout(controlsTimeout);
    }

    if (settings.autoHideControls && settings.controlHideDelay > 0 && isPlaying) {
      const timeout = setTimeout(() => {
        setShowControls(false);
      }, settings.controlHideDelay);
      setControlsTimeout(timeout);
    }
  }, [controlsTimeout, settings.autoHideControls, settings.controlHideDelay, isPlaying]);

  const showControlsTemporarily = useCallback(() => {
    setShowControls(true);
    resetControlsTimeout();
  }, [resetControlsTimeout]);

  // Video event handlers
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleLoadedMetadata = () => {
      setDuration(video.duration);
    };

    const handleTimeUpdate = () => {
      setCurrentTime(video.currentTime);
      if (video.duration) {
        setProgress((video.currentTime / video.duration) * 100);
      }
    };

    const handlePlay = () => {
      setIsPlaying(true);
      resetControlsTimeout();
    };

    const handlePause = () => {
      setIsPlaying(false);
      setShowControls(true);
      if (controlsTimeout) {
        clearTimeout(controlsTimeout);
      }
    };

    const handleVolumeChange = () => {
      setIsMuted(video.muted);
      setVolume(video.volume * 100);
    };

    video.addEventListener('loadedmetadata', handleLoadedMetadata);
    video.addEventListener('timeupdate', handleTimeUpdate);
    video.addEventListener('play', handlePlay);
    video.addEventListener('pause', handlePause);
    video.addEventListener('volumechange', handleVolumeChange);

    return () => {
      video.removeEventListener('loadedmetadata', handleLoadedMetadata);
      video.removeEventListener('timeupdate', handleTimeUpdate);
      video.removeEventListener('play', handlePlay);
      video.removeEventListener('pause', handlePause);
      video.removeEventListener('volumechange', handleVolumeChange);
    };
  }, [videoRef, resetControlsTimeout, controlsTimeout]);

  // Mouse movement handler for showing controls
  useEffect(() => {
    const handleMouseMove = () => {
      showControlsTemporarily();
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.code) {
        case 'Space':
          e.preventDefault();
          togglePlay();
          break;
        case 'KeyF':
          toggleFullscreen();
          break;
        case 'KeyM':
          toggleMute();
          break;
        case 'ArrowLeft':
          seek(Math.max(0, progress - 5));
          break;
        case 'ArrowRight':
          seek(Math.min(100, progress + 5));
          break;
      }
      showControlsTemporarily();
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [progress, showControlsTemporarily]);

  const togglePlay = useCallback(() => {
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play();
      } else {
        videoRef.current.pause();
      }
    }
  }, [videoRef]);

  const toggleMute = useCallback(() => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
    }
  }, [videoRef]);

  const handleVolumeChange = useCallback((newVolume: number) => {
    if (videoRef.current) {
      videoRef.current.volume = newVolume / 100;
      videoRef.current.muted = newVolume === 0;
      setVolume(newVolume);
    }
  }, [videoRef]);

  const seek = useCallback((percentage: number) => {
    if (videoRef.current && duration) {
      const newTime = (percentage / 100) * duration;
      videoRef.current.currentTime = newTime;
      setProgress(percentage);
    }
  }, [videoRef, duration]);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  }, []);

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (controlsTimeout) {
        clearTimeout(controlsTimeout);
      }
    };
  }, [controlsTimeout]);

  return {
    isPlaying,
    isMuted,
    volume,
    currentTime,
    duration,
    progress,
    showControls,
    togglePlay,
    toggleMute,
    setVolume: handleVolumeChange,
    seek,
    toggleFullscreen,
  };
}
