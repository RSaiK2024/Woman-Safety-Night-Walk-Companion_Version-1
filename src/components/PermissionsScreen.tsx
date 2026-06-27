// ============================================================
// PermissionsScreen — first-launch permission request
// ============================================================
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Platform,
} from 'react-native';
import * as ExpoLocation from 'expo-location';
import * as Notifications from 'expo-notifications';
import { Audio } from 'expo-av';
import { COLORS, SPACING, RADIUS } from '../theme';

interface PermissionsScreenProps {
  onComplete: () => void;
}

interface PermItem {
  key: string;
  icon: string;
  title: string;
  reason: string;
  granted: boolean;
}

export function PermissionsScreen({ onComplete }: PermissionsScreenProps) {
  const [perms, setPerms] = useState<PermItem[]>([
    {
      key: 'mic',
      icon: '🎤',
      title: 'Microphone',
      reason: 'Used to monitor background audio and automatically detect distress sounds.',
      granted: false,
    },
    {
      key: 'location',
      icon: '📍',
      title: 'Location',
      reason: 'Used to include precise coordinates in emergency alerts sent to your contacts.',
      granted: false,
    },
    {
      key: 'notifications',
      icon: '🔔',
      title: 'Notifications',
      reason: 'Used to alert you when safety monitoring detects a potential threat.',
      granted: false,
    },
  ]);
  const [requesting, setRequesting] = useState(false);

  const requestAll = async () => {
    setRequesting(true);
    const updated = [...perms];

    // Microphone
    try {
      const { status } = await Audio.requestPermissionsAsync();
      updated[0].granted = status === 'granted';
    } catch { updated[0].granted = false; }

    // Location
    try {
      const { status } = await ExpoLocation.requestForegroundPermissionsAsync();
      updated[1].granted = status === 'granted';
    } catch { updated[1].granted = false; }

    // Notifications
    try {
      const { status } = await Notifications.requestPermissionsAsync();
      updated[2].granted = status === 'granted';
    } catch { updated[2].granted = false; }

    setPerms(updated);
    setRequesting(false);
    // Proceed regardless — permissions can be granted later in OS settings
    setTimeout(onComplete, 600);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.title}>Permissions Required</Text>
        <Text style={styles.subtitle}>
          Night Walk Companion needs access to the following to protect you. You can
          change these at any time in your device Settings.
        </Text>

        <View style={styles.permList}>
          {perms.map((p) => (
            <View key={p.key} style={styles.permItem}>
              <Text style={styles.permIcon}>{p.icon}</Text>
              <View style={styles.permText}>
                <Text style={styles.permTitle}>{p.title}</Text>
                <Text style={styles.permReason}>{p.reason}</Text>
              </View>
              <Text style={p.granted ? styles.granted : styles.pending}>
                {p.granted ? '✓' : '○'}
              </Text>
            </View>
          ))}
        </View>

        <TouchableOpacity
          style={[styles.button, requesting && styles.buttonDisabled]}
          onPress={requestAll}
          disabled={requesting}
        >
          <Text style={styles.buttonText}>
            {requesting ? 'Requesting…' : 'Grant Permissions'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.skipBtn} onPress={onComplete}>
          <Text style={styles.skipText}>Skip for now</Text>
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
  container: {
    flex: 1,
    padding: SPACING.lg,
    justifyContent: 'center',
    gap: SPACING.lg,
  },
  title: {
    color: COLORS.textPrimary,
    fontSize: 26,
    fontWeight: '800',
    textAlign: 'center',
  },
  subtitle: {
    color: COLORS.textSecondary,
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
  },
  permList: {
    gap: SPACING.sm,
  },
  permItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    gap: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  permIcon: {
    fontSize: 22,
  },
  permText: {
    flex: 1,
  },
  permTitle: {
    color: COLORS.textPrimary,
    fontSize: 15,
    fontWeight: '600',
  },
  permReason: {
    color: COLORS.textSecondary,
    fontSize: 12,
    lineHeight: 16,
    marginTop: 2,
  },
  granted: {
    color: COLORS.green,
    fontSize: 18,
    fontWeight: '700',
  },
  pending: {
    color: COLORS.textMuted,
    fontSize: 18,
  },
  button: {
    backgroundColor: COLORS.purple,
    borderRadius: RADIUS.md,
    padding: 18,
    alignItems: 'center',
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '700',
  },
  skipBtn: {
    alignItems: 'center',
    padding: SPACING.sm,
  },
  skipText: {
    color: COLORS.textMuted,
    fontSize: 14,
  },
});
