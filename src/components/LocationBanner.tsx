import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Svg, { Path, Circle } from 'react-native-svg';
import { colors, spacing, fontSizes } from '../theme';

const ScooterSvg = ({ size = 16, color = colors.primary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M15 5h-4l-1 5H7l-3 3h3m12 0h-6" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <Circle cx="6" cy="16" r="2.5" stroke={color} strokeWidth="1.8" />
    <Circle cx="17" cy="16" r="2.5" stroke={color} strokeWidth="1.8" />
  </Svg>
);

interface Props {
  city: string;
  address: string;
  onPress?: () => void;
}

export const LocationBanner: React.FC<Props> = ({ city, address, onPress }) => (
  <TouchableOpacity activeOpacity={0.8} onPress={onPress} style={styles.wrap}>
    <Text style={styles.chev}>‹</Text>
    <View style={styles.textBlock}>
      <View style={styles.labelRow}><ScooterSvg size={16} color={colors.primary} /><Text style={styles.label}>توصيل الى ؟</Text></View>
      <Text style={styles.address} numberOfLines={1}>
        <Text style={styles.city}>{city}</Text> • {address}
      </Text>
    </View>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: spacing.lg, paddingVertical: spacing.md,
    backgroundColor: colors.primarySoft,
  },
  chev: { fontSize: 22, color: colors.primary, marginLeft: spacing.sm },
  textBlock: { flex: 1, alignItems: 'flex-start' },
  label: { fontSize: fontSizes.sm, color: colors.textSecondary, marginRight: 4 },
  labelRow: { flexDirection: 'row', alignItems: 'center' },
  address: { fontSize: fontSizes.md, color: colors.textPrimary, marginTop: 2, textAlign: 'right' },
  city: { fontFamily: 'Tajawal_800ExtraBold', color: colors.primary },
});
