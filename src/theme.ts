// ============================================================
// Theme — centralised design tokens
// ============================================================

export const COLORS = {
  background: '#0A0B10',
  surface: '#12131A',
  card: '#1A1B27',
  border: '#252636',
  emergency: '#FF3B30',
  emergencyDark: '#CC2E25',
  purple: '#7C3AED',
  purpleLight: '#9F7AEA',
  purpleDim: '#2D1B69',
  green: '#22C55E',
  amber: '#F59E0B',
  textPrimary: '#F1F5F9',
  textSecondary: '#94A3B8',
  textMuted: '#64748B',
  white: '#FFFFFF',
  danger: '#FF3B30',
  dangerDim: '#3D1010',
  success: '#22C55E',
} as const;

export const FONTS = {
  regular: undefined, // system default
  bold: undefined,
} as const;

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const RADIUS = {
  sm: 8,
  md: 14,
  lg: 20,
  full: 999,
} as const;
