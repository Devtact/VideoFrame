import { useState } from "react";
import { X } from "lucide-react";
import VideoLibrary from "./video-library";
import UploadTab from "./upload-tab";
import DisplaySettings from "./display-settings";
import AboutTab from "./about-tab";
import type { Video } from "@shared/schema";

interface SettingsOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  videos: Video[];
  currentVideo: Video | null;
  onVideoSelect: (video: Video) => void;
  settings: any;
  onSettingsChange: (settings: any) => void;
}

type TabType = 'videos' | 'upload' | 'display' | 'about';

export default function SettingsOverlay({
  isOpen,
  onClose,
  videos,
  currentVideo,
  onVideoSelect,
  settings,
  onSettingsChange,
}: SettingsOverlayProps) {
  const [activeTab, setActiveTab] = useState<TabType>('videos');

  if (!isOpen) return null;

  const tabs = [
    { id: 'videos', label: 'Video Library', icon: '🎥' },
    { id: 'upload', label: 'Upload Video', icon: '📤' },
    { id: 'display', label: 'Display Settings', icon: '🖥️' },
    { id: 'about', label: 'About', icon: 'ℹ️' },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'videos':
        return (
          <VideoLibrary
            videos={videos}
            currentVideo={currentVideo}
            onVideoSelect={onVideoSelect}
          />
        );
      case 'upload':
        return <UploadTab />;
      case 'display':
        return (
          <DisplaySettings
            settings={settings}
            onSettingsChange={onSettingsChange}
          />
        );
      case 'about':
        return <AboutTab videos={videos} />;
      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-gray-900 rounded-2xl w-full max-w-4xl h-[80vh] flex overflow-hidden shadow-2xl">
        {/* Settings Sidebar */}
        <div className="w-1/3 bg-black p-6 border-r border-gray-700">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-semibold text-white">Settings</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <nav className="space-y-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as TabType)}
                className={`w-full text-left px-4 py-3 rounded-lg transition-colors flex items-center space-x-3 ${
                  activeTab === tab.id
                    ? 'bg-blue-600/20 text-blue-400'
                    : 'text-white hover:bg-gray-700/30'
                }`}
              >
                <span className="text-lg">{tab.icon}</span>
                <span>{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Settings Content Area */}
        <div className="flex-1 p-6 overflow-y-auto">
          {renderContent()}
        </div>
      </div>
    </div>
  );
}
