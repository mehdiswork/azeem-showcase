import React from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity,
} from 'react-native';
import Svg, { Path, Circle, Line, Rect, G } from 'react-native-svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, radii, spacing, fontSizes, shadow } from '../theme';
import type { RootStackScreenProps } from '../navigation/types';

const XSvg = ({ size = 18, color = colors.textPrimary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Line x1="18" y1="6" x2="6" y2="18" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
    <Line x1="6" y1="6" x2="18" y2="18" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
  </Svg>
);

const CardIllustration = () => (
  <Svg width={200} height={160} viewBox="0 0 200 160" fill="none">
    {/* Back card (tilted) */}
    <G transform="rotate(-8, 100, 80) translate(-10, 20)">
      <Rect x="20" y="40" width="140" height="88" rx="12" fill="#F9A8D4" />
      <Rect x="20" y="60" width="140" height="18" fill="#F472B6" opacity="0.6" />
      <Rect x="32" y="88" width="50" height="8" rx="4" fill="white" opacity="0.7" />
      <Rect x="32" y="100" width="80" height="6" rx="3" fill="white" opacity="0.5" />
    </G>
    {/* Front card */}
    <Rect x="25" y="20" width="150" height="95" rx="12" fill="#E11D48" />
    <Rect x="25" y="44" width="150" height="20" fill="#9F1239" opacity="0.5" />
    {/* Chip */}
    <Rect x="40" y="28" width="26" height="20" rx="4" fill="#FCD34D" />
    <Line x1="40" y1="36" x2="66" y2="36" stroke="#B45309" strokeWidth="1" />
    <Line x1="40" y1="40" x2="66" y2="40" stroke="#B45309" strokeWidth="1" />
    <Line x1="53" y1="28" x2="53" y2="48" stroke="#B45309" strokeWidth="1" />
    {/* Card number dots */}
    <Circle cx="42" cy="78" r="3" fill="white" opacity="0.8" />
    <Circle cx="52" cy="78" r="3" fill="white" opacity="0.8" />
    <Circle cx="62" cy="78" r="3" fill="white" opacity="0.8" />
    <Circle cx="72" cy="78" r="3" fill="white" opacity="0.8" />
    <Circle cx="88" cy="78" r="3" fill="white" opacity="0.8" />
    <Circle cx="98" cy="78" r="3" fill="white" opacity="0.8" />
    <Circle cx="108" cy="78" r="3" fill="white" opacity="0.8" />
    <Circle cx="118" cy="78" r="3" fill="white" opacity="0.8" />
    <Rect x="134" y="72" width="28" height="12" rx="2" fill="white" opacity="0.9" />
    {/* Name */}
    <Rect x="40" y="94" width="60" height="7" rx="3" fill="white" opacity="0.6" />
    {/* Green checkmark circle */}
    <Circle cx="148" cy="108" r="22" fill="#10B981" />
    <Path d="M138 108l7 7 14-14" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

export const PaymentSuccessScreen: React.FC<RootStackScreenProps<'PaymentSuccess'>> = ({ navigation }) => {
  const insets = useSafeAreaInsets();

  return (
    <View style={[s.root, { paddingTop: insets.top }]}>
      {/* Close button */}
      <View style={s.topRow}>
        <TouchableOpacity
          onPress={() => navigation.popToTop()}
          style={s.closeBtn}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
          <XSvg size={18} color={colors.textPrimary} />
        </TouchableOpacity>
      </View>

      {/* Body */}
      <View style={s.body}>
        <CardIllustration />

        <Text style={s.title}>تم تأكيد حجزك</Text>
        <Text style={s.subtitle}>
          {'تم الدفع بنجاح، وحجزنا لك المكان\nفي التاريخ الذي اخترته.'}
        </Text>
      </View>

      {/* Footer */}
      <View style={[s.footer, { paddingBottom: Math.max(insets.bottom, spacing.xl) }]}>
        <TouchableOpacity
          style={s.cta}
          activeOpacity={0.85}
          onPress={() => navigation.navigate('Main')}>
          <Text style={s.ctaTxt}>العودة الى الرئيسية</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={s.secondaryBtn}
          activeOpacity={0.7}
          onPress={() => navigation.navigate('BookingDetail')}>
          <Text style={s.secondaryTxt}>عرض تفاصيل الحجز</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.white },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
  },
  closeBtn: {
    width: 38, height: 38, borderRadius: 19,
    backgroundColor: colors.surface,
    alignItems: 'center', justifyContent: 'center',
  },
  body: {
    flex: 1, alignItems: 'center', justifyContent: 'center',
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.xxl,
  },
  title: {
    fontSize: fontSizes.xxl, fontFamily: 'Tajawal_800ExtraBold',
    color: colors.textPrimary, textAlign: 'center',
    marginTop: spacing.xl,
  },
  subtitle: {
    fontSize: fontSizes.md, color: colors.textSecondary,
    textAlign: 'center', lineHeight: 24, marginTop: spacing.md,
  },
  footer: {
    paddingHorizontal: spacing.lg, paddingTop: spacing.md,
    gap: spacing.sm,
  },
  cta: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.md + 2,
    borderRadius: radii.lg, alignItems: 'center',
  },
  ctaTxt: { fontSize: fontSizes.md, fontFamily: 'Tajawal_700Bold', color: colors.white },
  secondaryBtn: {
    paddingVertical: spacing.md,
    alignItems: 'center',
  },
  secondaryTxt: {
    fontSize: fontSizes.md, color: colors.primary,
    fontFamily: 'Tajawal_700Bold', textDecorationLine: 'underline',
  },
});
