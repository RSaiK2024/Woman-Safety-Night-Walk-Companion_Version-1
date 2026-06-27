// ============================================================
// AlertSentScreen — shown after SOS dispatched
// ============================================================
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useContacts } from '../hooks/useContacts';
import { useSettings } from '../hooks/useSettings';
import { dialNumber } from '../services/sosService';
import { buildMapsUrl } from '../services/locationService';
import { COLORS, SPACING, RADIUS } from '../theme';
import { RootStackParamList } from '../navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList, 'AlertSent'>;
type Route = RouteProp<RootStackParamList, 'AlertSent'>;

export function AlertSentScreen() {
  const navigation = useNavigation<Nav>();
  const route = useRoute<Route>();
  const { location } = route.params;
  const { contacts } = useContacts();
  const { settings } = useSettings();

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Success header */}
        <View style={styles.successHeader}>
          <Text style={styles.successIcon}>✓</Text>
          <Text style={styles.successTitle}>Emergency Alert Sent</Text>
          <Text style={styles.successSubtitle}>
            {contacts.length > 0
              ? `Message dispatched to ${contacts.length} contact${contacts.length > 1 ? 's' : ''}.`
              : 'No contacts registered. Add contacts in the Contacts tab.'}
          </Text>
          {location && (
            <Text style={styles.locationNote}>
              📍 Location included: {buildMapsUrl(location)}
            </Text>
          )}
        </View>

        {/* Primary: Call Emergency Services */}
        <TouchableOpacity
          style={styles.emergencyCallBtn}
          onPress={() => dialNumber(settings.emergencyNumber)}
          accessibilityLabel={`Call ${settings.emergencyNumber}`}
        >
          <Text style={styles.emergencyCallIcon}>📞</Text>
          <View>
            <Text style={styles.emergencyCallTitle}>Call Emergency Services</Text>
            <Text style={styles.emergencyCallNumber}>{settings.emergencyNumber}</Text>
          </View>
        </TouchableOpacity>

        {/* Quick-call contacts */}
        {contacts.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionLabel}>Call a contact directly</Text>
            {contacts.map((c) => (
              <TouchableOpacity
                key={c.id}
                style={styles.contactRow}
                onPress={() => dialNumber(c.phone)}
                accessibilityLabel={`Call ${c.name}`}
              >
                <View style={styles.contactAvatar}>
                  <Text style={styles.contactAvatarText}>
                    {c.name.charAt(0).toUpperCase()}
                  </Text>
                </View>
                <View style={styles.contactInfo}>
                  <Text style={styles.contactName}>{c.name}</Text>
                  <Text style={styles.contactPhone}>{c.phone}</Text>
                </View>
                <View style={styles.callIcon}>
                  <Text style={styles.callIconText}>📞</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* I'm safe */}
        <TouchableOpacity
          style={styles.safeButton}
          onPress={() => navigation.navigate('Home')}
        >
          <Text style={styles.safeButtonText}>I'm Safe Now</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    padding: SPACING.lg,
    gap: SPACING.lg,
    flexGrow: 1,
    justifyContent: 'center',
  },
  successHeader: {
    alignItems: 'center',
    gap: SPACING.sm,
  },
  successIcon: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#145A32',
    textAlign: 'center',
    textAlignVertical: 'center',
    lineHeight: 72,
    fontSize: 36,
    color: COLORS.green,
    overflow: 'hidden',
  },
  successTitle: {
    color: COLORS.textPrimary,
    fontSize: 24,
    fontWeight: '800',
    textAlign: 'center',
  },
  successSubtitle: {
    color: COLORS.textSecondary,
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },
  locationNote: {
    color: COLORS.textMuted,
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 18,
  },
  emergencyCallBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    backgroundColor: COLORS.emergency,
    borderRadius: RADIUS.md,
    padding: SPACING.lg,
  },
  emergencyCallIcon: {
    fontSize: 28,
  },
  emergencyCallTitle: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '800',
  },
  emergencyCallNumber: {
    color: COLORS.white,
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: 1,
  },
  section: {
    gap: SPACING.sm,
  },
  sectionLabel: {
    color: COLORS.textMuted,
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    gap: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  contactAvatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: COLORS.purpleDim,
    alignItems: 'center',
    justifyContent: 'center',
  },
  contactAvatarText: {
    color: COLORS.purpleLight,
    fontSize: 18,
    fontWeight: '700',
  },
  contactInfo: {
    flex: 1,
  },
  contactName: {
    color: COLORS.textPrimary,
    fontSize: 15,
    fontWeight: '600',
  },
  contactPhone: {
    color: COLORS.textSecondary,
    fontSize: 13,
  },
  callIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#145A32',
    alignItems: 'center',
    justifyContent: 'center',
  },
  callIconText: {
    fontSize: 18,
  },
  safeButton: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    padding: 18,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  safeButtonText: {
    color: COLORS.textPrimary,
    fontSize: 16,
    fontWeight: '600',
  },
});
