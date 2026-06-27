// ============================================================
// useSettings hook — app settings with AsyncStorage persistence
// ============================================================
import { useState, useEffect, useCallback } from 'react';
import { AppSettings } from '../types';
import { storageGet, storageSet, STORAGE_KEYS } from '../services/storageService';

const DEFAULT_SETTINGS: AppSettings = {
  audioMonitoringEnabled: false,
  locationMonitoringEnabled: false,
  audioSensitivity: 'medium',
  emergencyNumber: '112',
  language: 'en',
  firstLaunchDone: false,
};

export function useSettings() {
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    storageGet<AppSettings>(STORAGE_KEYS.SETTINGS).then((saved) => {
      if (saved) {
        setSettings({ ...DEFAULT_SETTINGS, ...saved });
      }
      setLoaded(true);
    });
  }, []);

  const updateSetting = useCallback(
    async <K extends keyof AppSettings>(key: K, value: AppSettings[K]) => {
      setSettings((prev) => {
        const updated = { ...prev, [key]: value };
        storageSet(STORAGE_KEYS.SETTINGS, updated);
        return updated;
      });
    },
    []
  );

  return { settings, loaded, updateSetting };
}
