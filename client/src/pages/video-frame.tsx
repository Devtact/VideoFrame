import { useState, useEffect } from "react";
import VideoPlayer from "@/components/video-player";
import SettingsOverlay from "@/components/settings-overlay";
import { Settings } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { Video } from "@shared/schema";

interface VideoFrameSettings {
  defaultVideoId?: string;
  autoPlay: boolean;
  autoHideControls: boolean;
  loopVideos: boolean;
  defaultVolume: number;
  scalingMode: string;
  controlHideDelay: number;
}

export default function VideoFrame() {
  const [showSettings, setShowSettings] = useState(false);
  const [currentVideo, setCurrentVideo] = useState<Video | null>(null);
  const [settings, setSettings] = useState<VideoFrameSettings>({
    autoPlay: true,
    autoHideControls: true,
    loopVideos: true,
    defaultVolume: 50,
    scalingMode: 'fit',
    controlHideDelay: 3000,
  });

  const { data: videos = [] } = useQuery<Video[]>({
    queryKey: ['/api/videos'],
  });

  const { data: settingsData } = useQuery<Record<string, string>>({
    queryKey: ['/api/settings'],
  });

  // Load settings and set default video
  useEffect(() => {
    if (settingsData) {
      const newSettings = {
        defaultVideoId: settingsData.defaultVideoId,
        autoPlay: settingsData.autoPlay === 'true',
        autoHideControls: settingsData.autoHideControls === 'true',
        loopVideos: settingsData.loopVideos === 'true',
        defaultVolume: parseInt(settingsData.defaultVolume || '50'),
        scalingMode: settingsData.scalingMode || 'fit',
        controlHideDelay: parseInt(settingsData.controlHideDelay || '3000'),
      };
      setSettings(newSettings);

      // Set current video from default setting
      if (newSettings.defaultVideoId && videos.length > 0) {
        const defaultVideo = videos.find(v => v.id === newSettings.defaultVideoId);
        if (defaultVideo) {
          setCurrentVideo(defaultVideo);
        }
      } else if (videos.length > 0 && !currentVideo) {
        // If no default set, use first video
        setCurrentVideo(videos[0]);
      }
    }
  }, [settingsData, videos, currentVideo]);

  const handleVideoSelect = (video: Video) => {
    setCurrentVideo(video);
  };

  return (
    <div className="h-screen w-screen relative overflow-hidden">
      {/* Video Player */}
      <div className="absolute inset-0">
        {currentVideo ? (
          <VideoPlayer
            video={currentVideo}
            settings={settings}
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center max-w-md">
              <div className="w-16 h-16 mx-auto mb-6 rounded-2xl flex items-center justify-center">
                <svg className="w-12 h-12 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </div>
              <h2 className="text-2xl font-semibold mb-4">No Video Selected</h2>
              <p className="text-gray-400 mb-8">Upload a video or select one from your library to get started</p>
              <button
                onClick={() => setShowSettings(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-medium transition-colors"
              >
                Choose Video
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Settings Button */}
      <button
        onClick={() => setShowSettings(true)}
        className="absolute top-6 right-6 bg-black/60 backdrop-blur-sm hover:bg-black/80 text-white p-3 rounded-full transition-all duration-300 group controls-fade"
        style={{ opacity: showSettings ? 1 : 0.7 }}
      >
        <Settings className="w-6 h-6 group-hover:rotate-45 transition-transform duration-300" />
      </button>

      {/* Settings Overlay */}
      <SettingsOverlay
        isOpen={showSettings}
        onClose={() => setShowSettings(false)}
        videos={videos}
        currentVideo={currentVideo}
        onVideoSelect={handleVideoSelect}
        settings={settings}
        onSettingsChange={setSettings}
      />
    </div>
  );
}
