// ============================================================
// Storage Service — typed AsyncStorage wrappers
// ============================================================
import AsyncStorage from '@react-native-async-storage/async-storage';

export async function storageGet<T>(key: string): Promise<T | null> {
  try {
    const raw = await AsyncStorage.getItem(key);
    if (raw === null) return null;
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export async function storageSet<T>(key: string, value: T): Promise<void> {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Silently fail — non-critical for emergency use
  }
}

export async function storageRemove(key: string): Promise<void> {
  try {
    await AsyncStorage.removeItem(key);
  } catch {}
}

// Storage keys — centralised to avoid typos
export const STORAGE_KEYS = {
  CONTACTS: 'nwc_contacts',
  SETTINGS: 'nwc_settings',
  LAST_LOCATION: 'nwc_last_location',
} as const;
