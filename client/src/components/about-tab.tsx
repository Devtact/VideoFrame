import { Play } from "lucide-react";
import type { Video } from "@shared/schema";

interface AboutTabProps {
  videos: Video[];
}

export default function AboutTab({ videos }: AboutTabProps) {
  const totalSize = videos.reduce((acc, video) => acc + video.size, 0);
  const maxStorage = 1024 * 1024 * 1024; // 1GB for demo
  const storagePercent = (totalSize / maxStorage) * 100;

  const formatFileSize = (bytes: number) => {
    const sizes = ['B', 'KB', 'MB', 'GB'];
    if (bytes === 0) return '0 B';
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return Math.round(bytes / Math.pow(1024, i) * 100) / 100 + ' ' + sizes[i];
  };

  return (
    <div>
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-white mb-2">About Video Frame</h3>
        <p className="text-gray-400">Digital video display application</p>
      </div>

      <div className="space-y-6">
        {/* App Info */}
        <div className="bg-gray-800 rounded-xl p-6 text-center">
          <div className="w-20 h-20 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Play className="w-10 h-10 text-white" />
          </div>
          <h4 className="text-2xl font-bold text-white mb-2">Video Frame</h4>
          <p className="text-gray-400 mb-4">Version 1.0.0</p>
          <p className="text-gray-300 text-sm max-w-md mx-auto">
            Transform any display into a beautiful digital video frame. 
            Perfect for ambient displays, digital art, and continuous video playback.
          </p>
        </div>

        {/* Supported Formats */}
        <div className="bg-gray-800 rounded-xl p-6">
          <h4 className="text-lg font-medium text-white mb-4">Supported Formats</h4>
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-4 bg-gray-700/50 rounded-lg">
              <div className="w-12 h-12 bg-blue-600/20 rounded-lg flex items-center justify-center mx-auto mb-2">
                <Play className="w-6 h-6 text-blue-400" />
              </div>
              <p className="text-white font-medium">MP4</p>
            </div>
            <div className="text-center p-4 bg-gray-700/50 rounded-lg">
              <div className="w-12 h-12 bg-blue-600/20 rounded-lg flex items-center justify-center mx-auto mb-2">
                <Play className="w-6 h-6 text-blue-400" />
              </div>
              <p className="text-white font-medium">WebM</p>
            </div>
            <div className="text-center p-4 bg-gray-700/50 rounded-lg">
              <div className="w-12 h-12 bg-blue-600/20 rounded-lg flex items-center justify-center mx-auto mb-2">
                <Play className="w-6 h-6 text-blue-400" />
              </div>
              <p className="text-white font-medium">MOV</p>
            </div>
          </div>
        </div>

        {/* Storage Info */}
        <div className="bg-gray-800 rounded-xl p-6">
          <h4 className="text-lg font-medium text-white mb-4">Storage</h4>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-400">Videos stored</span>
              <span className="text-white font-medium">{videos.length} files</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-400">Storage used</span>
              <span className="text-white font-medium">{formatFileSize(totalSize)}</span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2">
              <div 
                className="bg-blue-600 h-2 rounded-full transition-all duration-300" 
                style={{ width: `${Math.min(storagePercent, 100)}%` }}
              />
            </div>
            <p className="text-gray-400 text-sm">
              {Math.round(storagePercent)}% of {formatFileSize(maxStorage)} used
            </p>
          </div>
        </div>

        {/* Features */}
        <div className="bg-gray-800 rounded-xl p-6">
          <h4 className="text-lg font-medium text-white mb-4">Features</h4>
          <ul className="space-y-2 text-gray-300">
            <li className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-blue-600 rounded-full" />
              <span>Auto-loop video playback</span>
            </li>
            <li className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-blue-600 rounded-full" />
              <span>Drag and drop file upload</span>
            </li>
            <li className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-blue-600 rounded-full" />
              <span>Auto-hiding player controls</span>
            </li>
            <li className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-blue-600 rounded-full" />
              <span>Multiple scaling modes</span>
            </li>
            <li className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-blue-600 rounded-full" />
              <span>Fullscreen support</span>
            </li>
            <li className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-blue-600 rounded-full" />
              <span>Persistent settings</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
