import { useRef, useCallback } from "react";
import { useVideoControls } from "@/hooks/use-video-controls";
import type { Video } from "@shared/schema";
import { Play, Pause, Volume2, VolumeX, Maximize } from "lucide-react";

interface VideoPlayerProps {
  video: Video;
  settings: {
    autoPlay: boolean;
    autoHideControls: boolean;
    loopVideos: boolean;
    defaultVolume: number;
    scalingMode: string;
    controlHideDelay: number;
  };
}

export default function VideoPlayer({ video, settings }: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  
  const {
    isPlaying,
    isMuted,
    volume,
    currentTime,
    duration,
    progress,
    showControls,
    togglePlay,
    toggleMute,
    setVolume,
    seek,
    toggleFullscreen,
  } = useVideoControls(videoRef, settings);

  const formatTime = useCallback((time: number) => {
    if (!time || !isFinite(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  }, []);

  const getScalingClass = () => {
    switch (settings.scalingMode) {
      case 'fill':
        return 'object-cover';
      case 'stretch':
        return 'object-fill';
      default:
        return 'object-contain';
    }
  };

  return (
    <>
      {/* Video Element */}
      <video
        ref={videoRef}
        className={`w-full h-full ${getScalingClass()}`}
        src={video.path}
        loop={settings.loopVideos}
        autoPlay={settings.autoPlay}
        muted={isMuted}
        playsInline
      />

      {/* Loading State */}
      {!duration && (
        <div className="absolute inset-0 bg-black/80 flex items-center justify-center">
          <div className="text-center">
            <div className="w-12 h-12 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-white text-lg">Loading video...</p>
          </div>
        </div>
      )}

      {/* Video Controls */}
      <div
        className={`absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-black/60 backdrop-blur-sm rounded-full px-6 py-3 flex items-center space-x-4 transition-opacity duration-300 controls-fade ${
          showControls ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {/* Play/Pause Button */}
        <button
          onClick={togglePlay}
          className="text-white hover:text-blue-400 transition-colors p-2"
        >
          {isPlaying ? (
            <Pause className="w-5 h-5" />
          ) : (
            <Play className="w-5 h-5" />
          )}
        </button>

        {/* Volume Control */}
        <div className="flex items-center space-x-2">
          <button
            onClick={toggleMute}
            className="text-white hover:text-blue-400 transition-colors"
          >
            {isMuted || volume === 0 ? (
              <VolumeX className="w-4 h-4" />
            ) : (
              <Volume2 className="w-4 h-4" />
            )}
          </button>
          <input
            type="range"
            min="0"
            max="100"
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            className="w-20 h-1 video-slider"
          />
        </div>

        {/* Progress Bar */}
        <div className="flex items-center space-x-2 min-w-[200px]">
          <span className="text-white text-sm font-mono">
            {formatTime(currentTime)}
          </span>
          <input
            type="range"
            min="0"
            max="100"
            value={progress}
            onChange={(e) => seek(Number(e.target.value))}
            className="flex-1 h-1 video-slider"
          />
          <span className="text-white text-sm font-mono">
            {formatTime(duration)}
          </span>
        </div>

        {/* Fullscreen Toggle */}
        <button
          onClick={toggleFullscreen}
          className="text-white hover:text-blue-400 transition-colors p-2"
        >
          <Maximize className="w-4 h-4" />
        </button>
      </div>
    </>
  );
}
