// ============================================================
// Navigation types — typed route params for all screens
// ============================================================
import { LocationData } from '../types';

export type RootStackParamList = {
  Home: undefined;
  SOS: { triggeredBy: 'manual' | 'ai' };
  AlertSent: { location: LocationData | null };
  Contacts: undefined;
  Settings: undefined;
};
