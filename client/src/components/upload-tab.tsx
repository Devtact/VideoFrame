import { useState, useRef } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { CloudUpload, File, Check, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface UploadProgress {
  file: File;
  progress: number;
  status: 'uploading' | 'completed' | 'error';
  error?: string;
}

export default function UploadTab() {
  const [isDragOver, setIsDragOver] = useState(false);
  const [uploads, setUploads] = useState<UploadProgress[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const uploadMutation = useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData();
      formData.append('video', file);

      const response = await fetch('/api/videos/upload', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Upload failed');
      }

      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/videos'] });
    },
  });

  const handleFiles = (files: FileList) => {
    const validFiles = Array.from(files).filter(file => {
      const validTypes = ['video/mp4', 'video/webm', 'video/quicktime'];
      const maxSize = 500 * 1024 * 1024; // 500MB

      if (!validTypes.includes(file.type)) {
        toast({
          title: "Invalid file type",
          description: `${file.name} is not a supported video format.`,
          variant: "destructive",
        });
        return false;
      }

      if (file.size > maxSize) {
        toast({
          title: "File too large",
          description: `${file.name} exceeds the 500MB limit.`,
          variant: "destructive",
        });
        return false;
      }

      return true;
    });

    validFiles.forEach(file => {
      const uploadProgress: UploadProgress = {
        file,
        progress: 0,
        status: 'uploading',
      };

      setUploads(prev => [...prev, uploadProgress]);

      uploadMutation.mutate(file, {
        onSuccess: () => {
          setUploads(prev => prev.map(up => 
            up.file === file 
              ? { ...up, progress: 100, status: 'completed' }
              : up
          ));
          toast({
            title: "Upload successful",
            description: `${file.name} has been uploaded to your library.`,
          });
        },
        onError: (error) => {
          setUploads(prev => prev.map(up => 
            up.file === file 
              ? { ...up, status: 'error', error: error.message }
              : up
          ));
          toast({
            title: "Upload failed",
            description: error.message,
            variant: "destructive",
          });
        },
      });
    });
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    if (e.dataTransfer.files) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      handleFiles(e.target.files);
    }
  };

  const removeUpload = (file: File) => {
    setUploads(prev => prev.filter(up => up.file !== file));
  };

  const formatFileSize = (bytes: number) => {
    const sizes = ['B', 'KB', 'MB', 'GB'];
    if (bytes === 0) return '0 B';
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return Math.round(bytes / Math.pow(1024, i) * 100) / 100 + ' ' + sizes[i];
  };

  return (
    <div>
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-white mb-2">Upload Video</h3>
        <p className="text-gray-400">Add new videos to your library</p>
      </div>

      {/* Drag and Drop Zone */}
      <div
        className={`border-2 border-dashed rounded-2xl p-12 text-center hover:border-blue-500/50 transition-colors cursor-pointer mb-6 ${
          isDragOver ? 'border-blue-500 bg-blue-500/5 drop-zone-active' : 'border-gray-600'
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
      >
        <div className="max-w-sm mx-auto">
          <CloudUpload className="w-16 h-16 text-gray-500 mx-auto mb-4" />
          <h4 className="text-xl font-semibold text-white mb-2">Drop your video here</h4>
          <p className="text-gray-400 mb-4">or click to browse files</p>
          <input
            ref={fileInputRef}
            type="file"
            accept="video/*"
            multiple
            className="hidden"
            onChange={handleFileSelect}
          />
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors">
            Choose Files
          </button>
          <p className="text-gray-500 text-sm mt-4">Supports MP4, WebM, MOV files up to 500MB</p>
        </div>
      </div>

      {/* Upload Progress */}
      {uploads.length > 0 && (
        <div className="space-y-3">
          {uploads.map((upload, index) => (
            <div key={index} className="bg-gray-800 rounded-xl p-4">
              <div className="flex items-center space-x-4 mb-3">
                <div className="w-12 h-12 bg-gray-700 rounded-lg flex items-center justify-center">
                  {upload.status === 'completed' ? (
                    <Check className="w-6 h-6 text-green-400" />
                  ) : upload.status === 'error' ? (
                    <X className="w-6 h-6 text-red-400" />
                  ) : (
                    <File className="w-6 h-6 text-white" />
                  )}
                </div>
                <div className="flex-1">
                  <p className="text-white font-medium">{upload.file.name}</p>
                  <p className="text-gray-400 text-sm">
                    {upload.status === 'completed' && "Upload complete"}
                    {upload.status === 'uploading' && `Uploading... ${upload.progress}%`}
                    {upload.status === 'error' && upload.error}
                    {" • "}
                    {formatFileSize(upload.file.size)}
                  </p>
                </div>
                <button
                  onClick={() => removeUpload(upload.file)}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              {upload.status === 'uploading' && (
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: '45%' }} // Simulated progress - in real app this would be actual progress
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
