// ============================================================
// SettingsScreen — app settings and About section
// ============================================================
import React from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useSettings } from '../hooks/useSettings';
import { COLORS, SPACING, RADIUS } from '../theme';
import { RootStackParamList } from '../navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList, 'Settings'>;

const SENSITIVITY_OPTIONS: Array<{ value: 'low' | 'medium' | 'high'; label: string; desc: string }> = [
  { value: 'low', label: 'Low', desc: 'Only very loud screams' },
  { value: 'medium', label: 'Medium', desc: 'Raised voice / distress sounds' },
  { value: 'high', label: 'High', desc: 'Any elevated audio level' },
];

export function SettingsScreen() {
  const navigation = useNavigation<Nav>();
  const { settings, updateSetting } = useSettings();

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Settings</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>

        {/* Emergency Number */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Emergency Number</Text>
          <View style={styles.card}>
            <Text style={styles.fieldLabel}>Emergency services number</Text>
            <TextInput
              style={styles.input}
              value={settings.emergencyNumber}
              onChangeText={(v) => updateSetting('emergencyNumber', v)}
              keyboardType="phone-pad"
              placeholder="112"
              placeholderTextColor={COLORS.textMuted}
            />
            <Text style={styles.hint}>Default: 112 (India / EU standard)</Text>
          </View>
        </View>

        {/* Audio Sensitivity */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Audio Detection Sensitivity</Text>
          <View style={styles.card}>
            <Text style={styles.cardSubtext}>
              Controls how sensitive the safety monitoring is to background sounds.
            </Text>
            <View style={styles.sensitivityRow}>
              {SENSITIVITY_OPTIONS.map((opt) => (
                <TouchableOpacity
                  key={opt.value}
                  style={[
                    styles.sensitivityBtn,
                    settings.audioSensitivity === opt.value && styles.sensitivityBtnActive,
                  ]}
                  onPress={() => updateSetting('audioSensitivity', opt.value)}
                  accessibilityLabel={`Sensitivity ${opt.label}: ${opt.desc}`}
                >
                  <Text
                    style={[
                      styles.sensitivityLabel,
                      settings.audioSensitivity === opt.value && styles.sensitivityLabelActive,
                    ]}
                  >
                    {opt.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
            <Text style={styles.sensitivityDesc}>
              {SENSITIVITY_OPTIONS.find((o) => o.value === settings.audioSensitivity)?.desc}
            </Text>
          </View>
        </View>

        {/* About */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About</Text>
          <View style={styles.card}>
            <Text style={styles.aboutTitle}>Night Walk Companion</Text>
            <Text style={styles.aboutText}>
              A personal safety application designed to protect women during night travel,
              especially in rural and low-connectivity areas. When activated, it alerts
              your emergency contacts with your location and connects you to emergency services instantly.
            </Text>
            <View style={styles.divider} />
            <Text style={styles.aboutInspiration}>
              🇮🇳 Inspired by the{' '}
              <Text style={styles.aboutHighlight}>Nirbhaya Fund</Text> and India's
              National Mission for the Safety of Women in Public Spaces.
            </Text>
            <View style={styles.divider} />
            <Text style={styles.aboutVersion}>Version 1.0.0</Text>
          </View>
        </View>

      </ScrollView>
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
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    gap: SPACING.sm,
  },
  backBtn: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backArrow: {
    color: COLORS.textPrimary,
    fontSize: 22,
  },
  title: {
    color: COLORS.textPrimary,
    fontSize: 18,
    fontWeight: '700',
  },
  content: {
    padding: SPACING.md,
    gap: SPACING.lg,
    paddingBottom: SPACING.xxl,
  },
  section: {
    gap: SPACING.sm,
  },
  sectionTitle: {
    color: COLORS.textMuted,
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    paddingHorizontal: SPACING.xs,
  },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    gap: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  fieldLabel: {
    color: COLORS.textSecondary,
    fontSize: 13,
  },
  input: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: SPACING.md,
    paddingVertical: 12,
    color: COLORS.textPrimary,
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: 2,
  },
  hint: {
    color: COLORS.textMuted,
    fontSize: 11,
  },
  cardSubtext: {
    color: COLORS.textSecondary,
    fontSize: 13,
    lineHeight: 18,
  },
  sensitivityRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  sensitivityBtn: {
    flex: 1,
    padding: SPACING.sm,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  sensitivityBtnActive: {
    backgroundColor: COLORS.purpleDim,
    borderColor: COLORS.purple,
  },
  sensitivityLabel: {
    color: COLORS.textMuted,
    fontSize: 13,
    fontWeight: '600',
  },
  sensitivityLabelActive: {
    color: COLORS.purpleLight,
  },
  sensitivityDesc: {
    color: COLORS.textMuted,
    fontSize: 12,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
  },
  aboutTitle: {
    color: COLORS.textPrimary,
    fontSize: 16,
    fontWeight: '700',
  },
  aboutText: {
    color: COLORS.textSecondary,
    fontSize: 14,
    lineHeight: 22,
  },
  aboutInspiration: {
    color: COLORS.textSecondary,
    fontSize: 13,
    lineHeight: 20,
  },
  aboutHighlight: {
    color: COLORS.purpleLight,
    fontWeight: '600',
  },
  aboutVersion: {
    color: COLORS.textMuted,
    fontSize: 13,
    textAlign: 'right',
  },
});
