// ============================================================
// MonitoringToggle — toggle card with disable warning modal
// ============================================================
import React, { useState } from 'react';
import {
  View,
  Text,
  Switch,
  StyleSheet,
  Modal,
  TouchableOpacity,
  Pressable,
} from 'react-native';
import { COLORS, SPACING, RADIUS } from '../theme';

interface MonitoringToggleProps {
  label: string;
  description: string;
  enabled: boolean;
  onToggle: (value: boolean) => void;
  disableWarning: string;
  icon: string; // emoji icon
  activeColor?: string;
}

export function MonitoringToggle({
  label,
  description,
  enabled,
  onToggle,
  disableWarning,
  icon,
  activeColor = COLORS.purple,
}: MonitoringToggleProps) {
  const [showWarning, setShowWarning] = useState(false);

  const handleToggle = (value: boolean) => {
    if (!value && enabled) {
      // User is trying to disable — show warning first
      setShowWarning(true);
    } else {
      onToggle(value);
    }
  };

  return (
    <>
      <View style={[styles.card, enabled && { borderColor: activeColor, borderWidth: 1 }]}>
        <View style={styles.iconContainer}>
          <Text style={styles.icon}>{icon}</Text>
        </View>
        <View style={styles.textContainer}>
          <View style={styles.row}>
            <Text style={styles.label}>{label}</Text>
            {enabled && (
              <View style={[styles.activeBadge, { backgroundColor: activeColor + '22' }]}>
                <View style={[styles.activeDot, { backgroundColor: activeColor }]} />
                <Text style={[styles.activeText, { color: activeColor }]}>Active</Text>
              </View>
            )}
          </View>
          <Text style={styles.description}>{description}</Text>
        </View>
        <Switch
          value={enabled}
          onValueChange={handleToggle}
          trackColor={{ false: COLORS.border, true: activeColor + '66' }}
          thumbColor={enabled ? activeColor : COLORS.textMuted}
          accessibilityLabel={`Toggle ${label}`}
        />
      </View>

      {/* Disable Warning Modal */}
      <Modal
        visible={showWarning}
        transparent
        animationType="fade"
        onRequestClose={() => setShowWarning(false)}
      >
        <Pressable style={styles.overlay} onPress={() => setShowWarning(false)}>
          <View style={styles.modal} onStartShouldSetResponder={() => true}>
            <Text style={styles.warningTitle}>⚠ Disable {label}?</Text>
            <Text style={styles.warningText}>{disableWarning}</Text>
            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={styles.keepButton}
                onPress={() => setShowWarning(false)}
              >
                <Text style={styles.keepButtonText}>Keep On</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.disableButton}
                onPress={() => {
                  setShowWarning(false);
                  onToggle(false);
                }}
              >
                <Text style={styles.disableButtonText}>Disable</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Pressable>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    gap: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontSize: 20,
  },
  textContainer: {
    flex: 1,
    gap: 2,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  label: {
    color: COLORS.textPrimary,
    fontSize: 15,
    fontWeight: '600',
  },
  description: {
    color: COLORS.textSecondary,
    fontSize: 12,
    lineHeight: 16,
  },
  activeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: RADIUS.full,
    gap: 4,
  },
  activeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  activeText: {
    fontSize: 11,
    fontWeight: '600',
  },
  // Modal
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.75)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
  },
  modal: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    width: '100%',
    gap: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  warningTitle: {
    color: COLORS.amber,
    fontSize: 17,
    fontWeight: '700',
  },
  warningText: {
    color: COLORS.textSecondary,
    fontSize: 14,
    lineHeight: 20,
  },
  modalButtons: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  keepButton: {
    flex: 1,
    backgroundColor: COLORS.purple,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    alignItems: 'center',
  },
  keepButtonText: {
    color: COLORS.white,
    fontWeight: '700',
    fontSize: 15,
  },
  disableButton: {
    flex: 1,
    backgroundColor: COLORS.dangerDim,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.danger,
  },
  disableButtonText: {
    color: COLORS.danger,
    fontWeight: '700',
    fontSize: 15,
  },
});
