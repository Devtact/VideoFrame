import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Play, Trash2, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { Video } from "@shared/schema";

interface VideoLibraryProps {
  videos: Video[];
  currentVideo: Video | null;
  onVideoSelect: (video: Video) => void;
}

export default function VideoLibrary({ videos, currentVideo, onVideoSelect }: VideoLibraryProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const deleteVideoMutation = useMutation({
    mutationFn: async (videoId: string) => {
      await apiRequest('DELETE', `/api/videos/${videoId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/videos'] });
      toast({
        title: "Video deleted",
        description: "The video has been removed from your library.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete video.",
        variant: "destructive",
      });
    },
  });

  const setDefaultVideoMutation = useMutation({
    mutationFn: async (videoId: string) => {
      await apiRequest('POST', '/api/settings', { key: 'defaultVideoId', value: videoId });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/settings'] });
      toast({
        title: "Default video set",
        description: "This video will now play automatically on startup.",
      });
    },
  });

  const formatFileSize = (bytes: number) => {
    const sizes = ['B', 'KB', 'MB', 'GB'];
    if (bytes === 0) return '0 B';
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return Math.round(bytes / Math.pow(1024, i) * 100) / 100 + ' ' + sizes[i];
  };

  const formatDuration = (seconds: number | null) => {
    if (!seconds) return 'Unknown';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div>
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-white mb-2">Video Library</h3>
        <p className="text-gray-400">Select a video to display on your frame</p>
      </div>

      {currentVideo && (
        <div className="bg-gray-800 rounded-xl p-4 mb-6">
          <div className="flex items-center space-x-4">
            <div className="w-20 h-12 bg-gray-700 rounded-lg flex items-center justify-center">
              <Play className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <p className="text-white font-medium">{currentVideo.originalName}</p>
              <p className="text-gray-400 text-sm">
                Currently playing • {formatDuration(currentVideo.duration)} • {currentVideo.width}x{currentVideo.height}
              </p>
            </div>
            <div className="flex items-center space-x-2">
              <span className="bg-blue-600/20 text-blue-400 px-2 py-1 rounded text-xs font-medium">
                ACTIVE
              </span>
            </div>
          </div>
        </div>
      )}

      {videos.length === 0 ? (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gray-700 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Play className="w-8 h-8 text-gray-400" />
          </div>
          <h4 className="text-lg font-medium text-white mb-2">No videos yet</h4>
          <p className="text-gray-400 mb-6">Upload your first video to get started</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4">
          {videos.map((video) => (
            <div
              key={video.id}
              className="video-item bg-gray-800 rounded-xl p-4 hover:bg-gray-700/50 transition-all duration-200 cursor-pointer border-2 border-transparent hover:border-blue-600/30 relative group"
              onClick={() => onVideoSelect(video)}
            >
              <div className="aspect-video bg-gray-700 rounded-lg mb-3 flex items-center justify-center">
                <Play className="w-8 h-8 text-gray-400" />
              </div>
              <p className="text-white font-medium truncate mb-1">{video.originalName}</p>
              <p className="text-gray-400 text-sm">
                {formatDuration(video.duration)} • {video.width && video.height ? `${video.width}x${video.height}` : 'Unknown'} • {formatFileSize(video.size)}
              </p>

              {currentVideo?.id === video.id && (
                <div className="absolute top-3 right-3">
                  <CheckCircle className="w-5 h-5 text-blue-400" />
                </div>
              )}

              <div className="absolute top-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity flex space-x-1">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setDefaultVideoMutation.mutate(video.id);
                  }}
                  className="bg-blue-600 hover:bg-blue-700 text-white p-1.5 rounded text-xs"
                  title="Set as default"
                >
                  Set Default
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteVideoMutation.mutate(video.id);
                  }}
                  className="bg-red-600 hover:bg-red-700 text-white p-1.5 rounded"
                  title="Delete video"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
