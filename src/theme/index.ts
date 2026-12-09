// Azeem theme — burgundy / RTL Arabic app
export const colors = {
  primary: '#7A1C30',
  primaryDark: '#4A0F1F',
  primarySoft: '#FBEFEC',
  primarySoftAlt: '#FFF7F4',
  accent: '#E0A800',
  star: '#F2B100',
  background: '#FFFFFF',
  surface: '#F7F2EE',
  surfaceCard: '#FFFFFF',
  border: '#EDE6E2',
  borderSoft: '#F2ECE8',
  textPrimary: '#1A1A1A',
  textSecondary: '#7A7A7A',
  textMuted: '#A8A29E',
  destructive: '#B3261E',
  success: '#1F8A4C',
  bubbleUser: '#F0D9DE',
  overlay: 'rgba(0,0,0,0.45)',
  white: '#FFFFFF',
  black: '#000000',
} as const;

export const radii = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  pill: 999,
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
} as const;

export const fontSizes = {
  xs: 11,
  sm: 12,
  md: 14,
  lg: 16,
  xl: 18,
  xxl: 22,
  xxxl: 28,
} as const;

export const shadow = {
  card: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  soft: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
} as const;

export const fonts = {
  regular: 'Tajawal_400Regular',
  medium: 'Tajawal_500Medium',
  bold: 'Tajawal_700Bold',
  extraBold: 'Tajawal_800ExtraBold',
} as const;

export const theme = { colors, radii, spacing, fontSizes, shadow, fonts };
export type Theme = typeof theme;
