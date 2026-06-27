// ============================================================
// Location Service — GPS coordinate management
// ============================================================
import * as ExpoLocation from 'expo-location';
import { LocationData } from '../types';
import { storageGet, storageSet, STORAGE_KEYS } from './storageService';

export async function requestLocationPermission(): Promise<boolean> {
  const { status } = await ExpoLocation.requestForegroundPermissionsAsync();
  return status === 'granted';
}

export async function getCurrentLocation(): Promise<LocationData | null> {
  try {
    const position = await ExpoLocation.getCurrentPositionAsync({
      accuracy: ExpoLocation.Accuracy.High,
    });
    const loc: LocationData = {
      latitude: position.coords.latitude,
      longitude: position.coords.longitude,
      accuracy: position.coords.accuracy ?? undefined,
      timestamp: position.timestamp,
    };
    // Cache latest location for emergency use
    await storageSet(STORAGE_KEYS.LAST_LOCATION, loc);
    return loc;
  } catch {
    return null;
  }
}

export async function getLastKnownLocation(): Promise<LocationData | null> {
  return storageGet<LocationData>(STORAGE_KEYS.LAST_LOCATION);
}

export function buildMapsUrl(loc: LocationData): string {
  return `https://maps.google.com/?q=${loc.latitude},${loc.longitude}`;
}

export function formatCoordinates(loc: LocationData): string {
  return `${loc.latitude.toFixed(5)}, ${loc.longitude.toFixed(5)}`;
}
