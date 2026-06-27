// ============================================================
// SOS Service — compose and dispatch emergency alerts
// Architected for clean future integration with real SMS/call APIs
// ============================================================
import { Linking } from 'react-native';
import { EmergencyContact, LocationData } from '../types';
import { buildMapsUrl } from './locationService';

/**
 * Build the pre-written emergency SMS body.
 * Replace the template here to customise the message.
 */
export function buildEmergencyMessage(
  location: LocationData | null
): string {
  if (location) {
    const mapsUrl = buildMapsUrl(location);
    return (
      `EMERGENCY! I need immediate help. ` +
      `My current location: ${mapsUrl} ` +
      `(Lat: ${location.latitude.toFixed(5)}, Lng: ${location.longitude.toFixed(5)}). ` +
      `Please call me or contact authorities immediately.`
    );
  }
  return (
    `EMERGENCY! I need immediate help. ` +
    `I am unable to share my location right now. ` +
    `Please call me or contact the police immediately.`
  );
}

/**
 * Open the SMS intent for a single contact.
 * Future: replace with a Twilio / gateway API call.
 */
export async function sendEmergencySMS(
  contact: EmergencyContact,
  message: string
): Promise<void> {
  const encoded = encodeURIComponent(message);
  const phone = contact.phone.replace(/\s/g, '');
  await Linking.openURL(`sms:${phone}?body=${encoded}`);
}

/**
 * Dispatch emergency SMS to all contacts sequentially.
 * On a real platform integration, replace the body with parallel API calls.
 */
export async function dispatchEmergencyAlerts(
  contacts: EmergencyContact[],
  location: LocationData | null
): Promise<void> {
  const message = buildEmergencyMessage(location);
  for (const contact of contacts) {
    try {
      await sendEmergencySMS(contact, message);
      // Small delay to avoid overwhelming the intent system
      await new Promise((r) => setTimeout(r, 300));
    } catch {
      // Continue to next contact even if one fails
    }
  }
}

/**
 * Open the native phone dialer for a given number.
 */
export function dialNumber(phoneNumber: string): void {
  const clean = phoneNumber.replace(/\s/g, '');
  Linking.openURL(`tel:${clean}`).catch(() => {});
}

/**
 * Open the SMS composer for a single contact (non-emergency use).
 */
export function openSMSComposer(phone: string, body?: string): void {
  const clean = phone.replace(/\s/g, '');
  const query = body ? `?body=${encodeURIComponent(body)}` : '';
  Linking.openURL(`sms:${clean}${query}`).catch(() => {});
}
