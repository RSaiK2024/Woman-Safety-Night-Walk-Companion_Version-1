// ============================================================
// Core Types — Night Walk Companion
// ============================================================

export interface EmergencyContact {
  id: string;
  name: string;
  phone: string;
  relationship?: string;
}

export interface LocationData {
  latitude: number;
  longitude: number;
  accuracy?: number;
  timestamp: number;
}

export interface AppSettings {
  audioMonitoringEnabled: boolean;
  locationMonitoringEnabled: boolean;
  audioSensitivity: 'low' | 'medium' | 'high';
  emergencyNumber: string;
  language: string;
  firstLaunchDone: boolean;
}

export type SOSTriggerSource = 'manual' | 'ai';

export interface SOSPayload {
  triggeredBy: SOSTriggerSource;
  location: LocationData | null;
  contacts: EmergencyContact[];
}

export interface AudioDetectionResult {
  isThreat: boolean;
  confidence: number; // 0–1
  label: string;
}
