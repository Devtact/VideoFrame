import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface DisplaySettingsProps {
  settings: any;
  onSettingsChange: (settings: any) => void;
}

export default function DisplaySettings({ settings, onSettingsChange }: DisplaySettingsProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const updateSettingMutation = useMutation({
    mutationFn: async ({ key, value }: { key: string; value: string }) => {
      await apiRequest('POST', '/api/settings', { key, value });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/settings'] });
      toast({
        title: "Settings saved",
        description: "Your preferences have been updated.",
      });
    },
  });

  const handleSettingChange = (key: string, value: any) => {
    const newSettings = { ...settings, [key]: value };
    onSettingsChange(newSettings);
    updateSettingMutation.mutate({ key, value: String(value) });
  };

  const ToggleSwitch = ({ checked, onChange }: { checked: boolean; onChange: (checked: boolean) => void }) => (
    <button
      onClick={() => onChange(!checked)}
      className={`toggle-switch ${checked ? 'active' : ''}`}
    >
      <div className="toggle-slider" />
    </button>
  );

  return (
    <div>
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-white mb-2">Display Settings</h3>
        <p className="text-gray-400">Customize your video frame experience</p>
      </div>

      <div className="space-y-6">
        {/* Playback Settings */}
        <div className="bg-gray-800 rounded-xl p-6">
          <h4 className="text-lg font-medium text-white mb-4">Playback</h4>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white font-medium">Auto-play on startup</p>
                <p className="text-gray-400 text-sm">Start playing video when app launches</p>
              </div>
              <ToggleSwitch
                checked={settings.autoPlay}
                onChange={(checked) => handleSettingChange('autoPlay', checked)}
              />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white font-medium">Loop videos</p>
                <p className="text-gray-400 text-sm">Continuously repeat the selected video</p>
              </div>
              <ToggleSwitch
                checked={settings.loopVideos}
                onChange={(checked) => handleSettingChange('loopVideos', checked)}
              />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white font-medium">Auto-hide controls</p>
                <p className="text-gray-400 text-sm">Hide player controls after inactivity</p>
              </div>
              <ToggleSwitch
                checked={settings.autoHideControls}
                onChange={(checked) => handleSettingChange('autoHideControls', checked)}
              />
            </div>
          </div>
        </div>

        {/* Video Quality Settings */}
        <div className="bg-gray-800 rounded-xl p-6">
          <h4 className="text-lg font-medium text-white mb-4">Video Quality</h4>
          <div className="space-y-4">
            <div>
              <label className="block text-white font-medium mb-2">Scaling Mode</label>
              <select
                value={settings.scalingMode}
                onChange={(e) => handleSettingChange('scalingMode', e.target.value)}
                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 text-white focus:border-blue-500 focus:outline-none"
              >
                <option value="fit">Fit to screen (maintain aspect ratio)</option>
                <option value="fill">Fill screen (crop if needed)</option>
                <option value="stretch">Stretch to fit</option>
              </select>
            </div>
            <div>
              <label className="block text-white font-medium mb-2">Default Volume</label>
              <input
                type="range"
                min="0"
                max="100"
                value={settings.defaultVolume}
                onChange={(e) => handleSettingChange('defaultVolume', Number(e.target.value))}
                className="w-full h-2 video-slider"
              />
              <div className="flex justify-between text-gray-400 text-sm mt-1">
                <span>Muted</span>
                <span>{settings.defaultVolume}%</span>
                <span>100%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Advanced Settings */}
        <div className="bg-gray-800 rounded-xl p-6">
          <h4 className="text-lg font-medium text-white mb-4">Advanced</h4>
          <div className="space-y-4">
            <div>
              <label className="block text-white font-medium mb-2">Control Hide Delay</label>
              <select
                value={settings.controlHideDelay}
                onChange={(e) => handleSettingChange('controlHideDelay', Number(e.target.value))}
                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 text-white focus:border-blue-500 focus:outline-none"
              >
                <option value={1000}>1 second</option>
                <option value={3000}>3 seconds</option>
                <option value={5000}>5 seconds</option>
                <option value={10000}>10 seconds</option>
                <option value={0}>Never hide</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
