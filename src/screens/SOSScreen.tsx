// ============================================================
// SOSScreen — 5-second countdown with cancel
// Handles both manual and AI-triggered activations
// ============================================================
import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Animated,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import * as Haptics from 'expo-haptics';
import { useContacts } from '../hooks/useContacts';
import { getLastKnownLocation } from '../services/locationService';
import { dispatchEmergencyAlerts } from '../services/sosService';
import { COLORS, SPACING, RADIUS } from '../theme';
import { RootStackParamList } from '../navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList, 'SOS'>;
type Route = RouteProp<RootStackParamList, 'SOS'>;

const COUNTDOWN_SECONDS = 5;

export function SOSScreen() {
  const navigation = useNavigation<Nav>();
  const route = useRoute<Route>();
  const { triggeredBy } = route.params;

  const { contacts } = useContacts();
  const [count, setCount] = useState(COUNTDOWN_SECONDS);
  const [dispatching, setDispatching] = useState(false);
  const countRef = useRef(count);
  countRef.current = count;

  const scaleAnim = useRef(new Animated.Value(1)).current;

  // Pulse the countdown number
  const pulse = useCallback(() => {
    Animated.sequence([
      Animated.timing(scaleAnim, { toValue: 1.3, duration: 150, useNativeDriver: true }),
      Animated.timing(scaleAnim, { toValue: 1, duration: 150, useNativeDriver: true }),
    ]).start();
  }, [scaleAnim]);

  useEffect(() => {
    if (dispatching) return;
    if (count <= 0) return;

    const timer = setTimeout(async () => {
      pulse();
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      setCount((c) => c - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [count, dispatching, pulse]);

  // When countdown reaches 0, dispatch alerts
  useEffect(() => {
    if (count > 0 || dispatching) return;
    setDispatching(true);

    (async () => {
      const location = await getLastKnownLocation();
      await dispatchEmergencyAlerts(contacts, location);
      navigation.replace('AlertSent', { location });
    })();
  }, [count, contacts, dispatching, navigation]);

  const handleCancel = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const isAI = triggeredBy === 'ai';

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        {/* AI trigger banner */}
        {isAI && (
          <View style={styles.aiBanner}>
            <Text style={styles.aiBannerText}>
              ⚠ Safety Monitoring Detected a Threat
            </Text>
          </View>
        )}

        <View style={styles.centerContent}>
          <Text style={styles.sendingLabel}>
            {isAI ? 'Auto-Sending Alert In' : 'Sending Alert In'}
          </Text>

          {/* Countdown ring */}
          <View style={styles.countdownRing}>
            <View style={styles.countdownSosLabel}>
              <Text style={styles.countdownSosText}>SOS</Text>
              <Text style={styles.countdownSosText}>EMERGENCY</Text>
            </View>
            <Animated.Text
              style={[styles.countdownNumber, { transform: [{ scale: scaleAnim }] }]}
            >
              {count}
            </Animated.Text>
          </View>

          <Text style={styles.description}>
            An emergency message with your location will be sent to your contacts.
          </Text>
        </View>

        {/* Cancel button */}
        <TouchableOpacity
          style={styles.cancelButton}
          onPress={handleCancel}
          accessibilityLabel="Cancel emergency alert"
        >
          <Text style={styles.cancelText}>Cancel</Text>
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
    justifyContent: 'space-between',
  },
  aiBanner: {
    backgroundColor: '#3D2B00',
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.amber,
  },
  aiBannerText: {
    color: COLORS.amber,
    fontSize: 14,
    fontWeight: '700',
    textAlign: 'center',
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: SPACING.xl,
  },
  sendingLabel: {
    color: COLORS.textPrimary,
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'center',
  },
  countdownRing: {
    width: 200,
    height: 200,
    borderRadius: 100,
    borderWidth: 4,
    borderColor: COLORS.emergency + '44',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.emergency + '10',
  },
  countdownSosLabel: {
    position: 'absolute',
    alignItems: 'center',
    opacity: 0.12,
  },
  countdownSosText: {
    color: COLORS.emergency,
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: 4,
  },
  countdownNumber: {
    color: COLORS.emergency,
    fontSize: 90,
    fontWeight: '900',
    lineHeight: 100,
  },
  description: {
    color: COLORS.textSecondary,
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 22,
    maxWidth: 280,
  },
  cancelButton: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  cancelText: {
    color: COLORS.textPrimary,
    fontSize: 17,
    fontWeight: '600',
  },
});
