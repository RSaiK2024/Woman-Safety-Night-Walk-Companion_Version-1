// ============================================================
// useAudioMonitoring hook — wraps audioSafetyService lifecycle
// ============================================================
import { useEffect, useRef, useCallback } from 'react';
import { audioSafetyService } from '../services/audioSafetyService';
import { AudioDetectionResult } from '../types';

export function useAudioMonitoring(
  enabled: boolean,
  sensitivity: 'low' | 'medium' | 'high',
  onThreatDetected: (result: AudioDetectionResult) => void
) {
  const callbackRef = useRef(onThreatDetected);
  callbackRef.current = onThreatDetected;

  const simulateThreat = useCallback(() => {
    callbackRef.current({
      isThreat: true,
      confidence: 0.92,
      label: '[DEV] Simulated threat trigger',
    });
  }, []);

  useEffect(() => {
    if (!enabled) {
      if (audioSafetyService.isRunning()) {
        audioSafetyService.stop().catch(() => {});
      }
      return;
    }

    audioSafetyService
      .start(sensitivity, (result) => callbackRef.current(result))
      .catch(() => {
        // Permission may have been denied — fail silently, UI handles state
      });

    return () => {
      audioSafetyService.stop().catch(() => {});
    };
  }, [enabled, sensitivity]);

  return { simulateThreat };
}
