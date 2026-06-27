// ============================================================
// Audio Safety Service — modular AI audio monitor
// Replace the placeholder implementation with a real ML model
// without touching any UI code.
// ============================================================
import { Audio } from 'expo-av';
import { AudioDetectionResult } from '../types';

// Threshold map — amplitude (0–1 scale approx from metering)
const SENSITIVITY_THRESHOLDS: Record<string, number> = {
  low: -15,     // dBFS — only very loud screams
  medium: -25,  // dBFS — moderate distress sounds
  high: -35,    // dBFS — sensitive to raised voices
};

// Minimum consecutive detections to confirm a threat (avoids false positives)
const CONFIRMATION_FRAMES = 3;

export interface AudioSafetyService {
  start(
    sensitivity: 'low' | 'medium' | 'high',
    onThreatDetected: (result: AudioDetectionResult) => void
  ): Promise<void>;
  stop(): Promise<void>;
  isRunning(): boolean;
}

class PlaceholderAudioSafetyService implements AudioSafetyService {
  private recording: Audio.Recording | null = null;
  private intervalId: ReturnType<typeof setInterval> | null = null;
  private active = false;
  private consecutiveDetections = 0;

  async start(
    sensitivity: 'low' | 'medium' | 'high',
    onThreatDetected: (result: AudioDetectionResult) => void
  ): Promise<void> {
    if (this.active) return;

    try {
      await Audio.setAudioModeAsync({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true,
      });

      const { recording } = await Audio.Recording.createAsync(
        Audio.RecordingOptionsPresets.LOW_QUALITY,
        undefined,
        100 // status update interval ms
      );

      this.recording = recording;
      this.active = true;
      this.consecutiveDetections = 0;

      const threshold = SENSITIVITY_THRESHOLDS[sensitivity] ?? SENSITIVITY_THRESHOLDS.medium;

      this.intervalId = setInterval(async () => {
        if (!this.recording || !this.active) return;
        try {
          const status = await this.recording.getStatusAsync();
          if (!status.isRecording) return;

          const db = status.metering ?? -160;

          if (db > threshold) {
            this.consecutiveDetections++;
            if (this.consecutiveDetections >= CONFIRMATION_FRAMES) {
              const confidence = Math.min(1, (db - threshold) / 20 + 0.6);
              onThreatDetected({
                isThreat: true,
                confidence,
                label: 'Distress audio detected',
              });
              this.consecutiveDetections = 0; // reset after trigger
            }
          } else {
            this.consecutiveDetections = 0;
          }
        } catch {
          // Recording may have stopped — ignore
        }
      }, 500);
    } catch (error) {
      this.active = false;
      throw error;
    }
  }

  async stop(): Promise<void> {
    this.active = false;
    if (this.intervalId !== null) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    if (this.recording) {
      try {
        await this.recording.stopAndUnloadAsync();
      } catch {}
      this.recording = null;
    }
  }

  isRunning(): boolean {
    return this.active;
  }
}

// Singleton — replace this export to swap in a real model
export const audioSafetyService: AudioSafetyService =
  new PlaceholderAudioSafetyService();

export async function requestMicrophonePermission(): Promise<boolean> {
  const { status } = await Audio.requestPermissionsAsync();
  return status === 'granted';
}
