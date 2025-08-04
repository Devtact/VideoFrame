// Browser-side storage utilities
export const localStorage = {
  get: (key: string, defaultValue: any = null) => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch {
      return defaultValue;
    }
  },

  set: (key: string, value: any) => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error('Failed to save to localStorage:', error);
    }
  },

  remove: (key: string) => {
    try {
      window.localStorage.removeItem(key);
    } catch (error) {
      console.error('Failed to remove from localStorage:', error);
    }
  }
};

// Storage keys
export const STORAGE_KEYS = {
  SETTINGS: 'videoframe_settings',
  CURRENT_VIDEO: 'videoframe_current_video',
  VOLUME: 'videoframe_volume',
} as const;
