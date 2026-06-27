// ============================================================
// useLocation hook — continuous GPS tracking
// ============================================================
import { useState, useEffect, useRef } from 'react';
import * as ExpoLocation from 'expo-location';
import { LocationData } from '../types';
import { storageSet, STORAGE_KEYS } from '../services/storageService';

export function useLocation(enabled: boolean) {
  const [location, setLocation] = useState<LocationData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const subscriptionRef = useRef<ExpoLocation.LocationSubscription | null>(null);

  useEffect(() => {
    if (!enabled) {
      subscriptionRef.current?.remove();
      subscriptionRef.current = null;
      return;
    }

    let cancelled = false;

    (async () => {
      const { status } = await ExpoLocation.getForegroundPermissionsAsync();
      if (status !== 'granted') {
        if (!cancelled) setError('Location permission not granted.');
        return;
      }

      subscriptionRef.current = await ExpoLocation.watchPositionAsync(
        {
          accuracy: ExpoLocation.Accuracy.Balanced,
          timeInterval: 15000,  // every 15 s
          distanceInterval: 20, // or every 20 m
        },
        async (pos) => {
          if (cancelled) return;
          const loc: LocationData = {
            latitude: pos.coords.latitude,
            longitude: pos.coords.longitude,
            accuracy: pos.coords.accuracy ?? undefined,
            timestamp: pos.timestamp,
          };
          setLocation(loc);
          await storageSet(STORAGE_KEYS.LAST_LOCATION, loc);
        }
      );
    })().catch((e) => {
      if (!cancelled) setError(String(e));
    });

    return () => {
      cancelled = true;
      subscriptionRef.current?.remove();
      subscriptionRef.current = null;
    };
  }, [enabled]);

  return { location, error };
}
