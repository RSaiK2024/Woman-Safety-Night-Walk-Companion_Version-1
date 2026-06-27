// ============================================================
// HomeScreen — main screen with SOS button and monitoring toggles
// ============================================================
import React, { useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SOSButton } from '../components/SOSButton';
import { MonitoringToggle } from '../components/MonitoringToggle';
import { useSettings } from '../hooks/useSettings';
import { useLocation } from '../hooks/useLocation';
import { useAudioMonitoring } from '../hooks/useAudioMonitoring';
import { formatCoordinates } from '../services/locationService';
import { COLORS, SPACING, RADIUS } from '../theme';
import { RootStackParamList } from '../navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList, 'Home'>;

export function HomeScreen() {
  const navigation = useNavigation<Nav>();
  const { settings, updateSetting } = useSettings();
  const { location } = useLocation(settings.locationMonitoringEnabled);

  const handleThreatDetected = useCallback(() => {
    navigation.navigate('SOS', { triggeredBy: 'ai' });
  }, [navigation]);

  const { simulateThreat } = useAudioMonitoring(
    settings.audioMonitoringEnabled,
    settings.audioSensitivity,
    handleThreatDetected
  );

  const handleSOSPress = useCallback(() => {
    navigation.navigate('SOS', { triggeredBy: 'manual' });
  }, [navigation]);

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.appTitle}>Night Walk Companion</Text>
        <TouchableOpacity
          style={styles.contactsIcon}
          onPress={() => navigation.navigate('Contacts')}
          accessibilityLabel="Emergency Contacts"
        >
          <Text style={styles.contactsIconText}>👥</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* SOS Button */}
        <View style={styles.sosContainer}>
          <SOSButton onPress={handleSOSPress} />
        </View>

        {/* Location indicator */}
        {settings.locationMonitoringEnabled && location && (
          <View style={styles.locationBadge}>
            <Text style={styles.locationDot}>●</Text>
            <Text style={styles.locationText}>
              {formatCoordinates(location)}
            </Text>
          </View>
        )}

        {/* Monitoring Toggles */}
        <View style={styles.toggleSection}>
          <MonitoringToggle
            label="Safety Monitoring"
            description="Listens for distress sounds and triggers SOS automatically"
            enabled={settings.audioMonitoringEnabled}
            onToggle={(v) => updateSetting('audioMonitoringEnabled', v)}
            disableWarning="Audio monitoring is active for your safety. It listens for distress sounds and can trigger an SOS alert automatically. Disabling it turns off this protection."
            icon="🎤"
            activeColor={COLORS.purple}
          />
          <MonitoringToggle
            label="Location Monitoring"
            description="Shares live coordinates in emergency alerts"
            enabled={settings.locationMonitoringEnabled}
            onToggle={(v) => updateSetting('locationMonitoringEnabled', v)}
            disableWarning="Your GPS location is used to send precise coordinates to your emergency contacts. Disabling it means no location data will be included in emergency alerts."
            icon="📍"
            activeColor={COLORS.green}
          />
        </View>

        {/* Dev: Simulate Threat */}
        {__DEV__ && settings.audioMonitoringEnabled && (
          <TouchableOpacity style={styles.devButton} onPress={simulateThreat}>
            <Text style={styles.devButtonText}>⚡ [DEV] Simulate Threat Detection</Text>
          </TouchableOpacity>
        )}
      </ScrollView>

      {/* Bottom Nav */}
      <View style={styles.bottomNav}>
        <TouchableOpacity
          style={[styles.navItem, styles.navItemActive]}
          accessibilityLabel="Home"
        >
          <Text style={styles.navIconActive}>🏠</Text>
          <Text style={[styles.navLabel, styles.navLabelActive]}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => navigation.navigate('Contacts')}
          accessibilityLabel="Emergency Contacts"
        >
          <Text style={styles.navIcon}>👥</Text>
          <Text style={styles.navLabel}>Contacts</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => navigation.navigate('Settings')}
          accessibilityLabel="Settings"
        >
          <Text style={styles.navIcon}>⚙️</Text>
          <Text style={styles.navLabel}>Settings</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
  },
  appTitle: {
    color: COLORS.purpleLight,
    fontSize: 17,
    fontWeight: '700',
  },
  contactsIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.card,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  contactsIconText: {
    fontSize: 18,
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: SPACING.lg,
    gap: SPACING.lg,
    paddingBottom: SPACING.lg,
  },
  sosContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.xxl,
    flex: 1,
    minHeight: 280,
  },
  locationBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.full,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    alignSelf: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  locationDot: {
    color: COLORS.green,
    fontSize: 10,
  },
  locationText: {
    color: COLORS.textSecondary,
    fontSize: 12,
    fontVariant: ['tabular-nums'],
  },
  toggleSection: {
    gap: SPACING.sm,
  },
  devButton: {
    backgroundColor: COLORS.dangerDim,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.danger,
  },
  devButtonText: {
    color: COLORS.danger,
    fontSize: 13,
    fontWeight: '600',
  },
  // Bottom Nav
  bottomNav: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    backgroundColor: COLORS.surface,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: SPACING.sm,
    gap: 2,
  },
  navItemActive: {
    borderTopWidth: 2,
    borderTopColor: COLORS.purple,
  },
  navIcon: {
    fontSize: 22,
    opacity: 0.5,
  },
  navIconActive: {
    fontSize: 22,
  },
  navLabel: {
    color: COLORS.textMuted,
    fontSize: 11,
  },
  navLabelActive: {
    color: COLORS.purple,
    fontWeight: '600',
  },
});
