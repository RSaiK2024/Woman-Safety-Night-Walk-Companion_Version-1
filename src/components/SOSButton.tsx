// ============================================================
// SOSButton — Large red emergency button
// ============================================================
import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import { COLORS, FONTS } from '../theme';

interface SOSButtonProps {
  onPress: () => void;
}

export function SOSButton({ onPress }: SOSButtonProps) {
  const handlePress = async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    onPress();
  };

  return (
    <View style={styles.wrapper}>
      <TouchableOpacity
        style={styles.button}
        onPress={handlePress}
        activeOpacity={0.85}
        accessibilityLabel="Press in emergency"
        accessibilityRole="button"
      >
        <Text style={styles.text}>PRESS IN{'\n'}EMERGENCY</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  button: {
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: COLORS.emergency,
    alignItems: 'center',
    justifyContent: 'center',
    // Elevation for Android shadow
    elevation: 12,
    shadowColor: COLORS.emergency,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
  },
  text: {
    color: '#FFFFFF',
    fontSize: 20,
    fontFamily: FONTS.bold,
    fontWeight: '800',
    letterSpacing: 1.5,
    textAlign: 'center',
    lineHeight: 28,
  },
});
