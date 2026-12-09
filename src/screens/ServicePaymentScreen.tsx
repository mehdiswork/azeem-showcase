import React, { useState } from 'react';
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path, Circle } from 'react-native-svg';
import { colors, radii, spacing, fontSizes, shadow } from '../theme';
import type { RootStackScreenProps } from '../navigation/types';

// ─── SVG ICONS ─────────────────────────────────────────────

const BackChevSvg = ({ size = 22, color = colors.textPrimary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M9 18l6-6-6-6" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const RadioFilledSvg = ({ size = 22, checked = false }: { size?: number; checked?: boolean }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Circle cx="12" cy="12" r="10" stroke={checked ? colors.primary : colors.border} strokeWidth="2" />
    {checked && <Circle cx="12" cy="12" r="6" fill={colors.primary} />}
  </Svg>
);

// ─── BADGE STYLES (must be defined before PAYMENT_OPTIONS) ────────────────

const badgeStyles = StyleSheet.create({
  applePay: {
    backgroundColor: '#000',
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  applePayTxt: {
    color: '#fff',
    fontSize: 12,
    fontFamily: 'Tajawal_700Bold',
    letterSpacing: 0.3,
  },
  cardBadge: {
    backgroundColor: '#EB001B',
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 3,
  },
  visaCard: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#DDD',
  },
  cardBadgeTxt: {
    color: '#fff',
    fontSize: 10,
    fontFamily: 'Tajawal_800ExtraBold',
  },
  tamaraBadge: {
    backgroundColor: '#F0F9FF',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: '#1BA8F5',
  },
  tamaraTxt: {
    color: '#1BA8F5',
    fontSize: 12,
    fontFamily: 'Tajawal_700Bold',
  },
  tabbyBadge: {
    backgroundColor: '#3EB489',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  tabbyTxt: {
    color: '#fff',
    fontSize: 12,
    fontFamily: 'Tajawal_700Bold',
  },
});

// ─── PAYMENT OPTIONS ───────────────────────────────────────

const PAYMENT_OPTIONS = [
  {
    id: 'apple_pay',
    label: 'أبل باي',
    badge: (
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
        <View style={badgeStyles.applePay}>
          <Text style={badgeStyles.applePayTxt}>Apple Pay</Text>
        </View>
      </View>
    ),
  },
  {
    id: 'card',
    label: 'عن طريق بطاقة',
    badge: (
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
        <View style={badgeStyles.cardBadge}>
          <Text style={badgeStyles.cardBadgeTxt}>MC</Text>
        </View>
        <View style={[badgeStyles.cardBadge, badgeStyles.visaCard]}>
          <Text style={[badgeStyles.cardBadgeTxt, { color: '#1434CB', fontStyle: 'italic', fontFamily: 'Tajawal_800ExtraBold' }]}>VISA</Text>
        </View>
      </View>
    ),
  },
  {
    id: 'tamara',
    label: 'تمارا',
    badge: (
      <View style={badgeStyles.tamaraBadge}>
        <Text style={badgeStyles.tamaraTxt}>tamara</Text>
      </View>
    ),
  },
  {
    id: 'tabby',
    label: 'تابي',
    badge: (
      <View style={badgeStyles.tabbyBadge}>
        <Text style={badgeStyles.tabbyTxt}>tabby</Text>
      </View>
    ),
  },
] as const;

// ─── MAIN SCREEN ───────────────────────────────────────────

export const ServicePaymentScreen: React.FC<RootStackScreenProps<'ServicePayment'>> = ({ navigation, route }) => {
  const insets = useSafeAreaInsets();
  const [selectedMethod, setSelectedMethod] = useState<string>('apple_pay');
  const total = route.params.total;

  return (
    <View style={s.root}>
      {/* HEADER */}
      <View style={[s.header, { paddingTop: insets.top + 8 }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={s.backBtn} activeOpacity={0.7}>
          <BackChevSvg size={22} color={colors.textPrimary} />
        </TouchableOpacity>
        <Text style={s.headerTitle}>طريقة الدفع</Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[s.scroll, { paddingBottom: 90 + insets.bottom }]}
      >
        {/* Payment options card */}
        <View style={s.card}>
          {PAYMENT_OPTIONS.map((opt, idx) => (
            <React.Fragment key={opt.id}>
              <TouchableOpacity
                style={s.optionRow}
                onPress={() => setSelectedMethod(opt.id)}
                activeOpacity={0.8}
              >
                {/* Radio on left (visually) */}
                <RadioFilledSvg size={22} checked={selectedMethod === opt.id} />

                {/* Spacer */}
                <View style={{ flex: 1 }} />

                {/* Label + badge on right */}
                <View style={s.optionRight}>
                  <Text style={s.optionLabel}>{opt.label}</Text>
                  {opt.badge}
                </View>
              </TouchableOpacity>
              {idx < PAYMENT_OPTIONS.length - 1 && <View style={s.divider} />}
            </React.Fragment>
          ))}
        </View>
      </ScrollView>

      {/* BOTTOM BAR */}
      <View style={[s.bottomBar, { paddingBottom: insets.bottom + 8 }]}>
        <TouchableOpacity
          style={s.payBtn}
          onPress={() => navigation.navigate('ServiceOrderReview')}
          activeOpacity={0.85}
        >
          <Text style={s.payBtnTxt}>دفع  •  ﷼ {total}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

// ─── STYLES ────────────────────────────────────────────────

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 0,
  },
  headerTitle: {
    flex: 1,
    fontSize: fontSizes.xl,
    fontFamily: 'Tajawal_700Bold',
    color: colors.textPrimary,
    textAlign: 'right',
    marginRight: spacing.sm,
  },
  scroll: {
    padding: spacing.lg,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: radii.xl,
    ...shadow.card,
    overflow: 'hidden',
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
    gap: spacing.sm,
  },
  optionRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  optionLabel: {
    fontSize: fontSizes.md,
    color: colors.textPrimary,
    fontFamily: 'Tajawal_500Medium',
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginHorizontal: spacing.lg,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.white,
    paddingHorizontal: spacing.lg,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  payBtn: {
    backgroundColor: colors.primary,
    borderRadius: radii.pill,
    paddingVertical: 16,
    alignItems: 'center',
  },
  payBtnTxt: {
    fontSize: fontSizes.lg,
    fontFamily: 'Tajawal_700Bold',
    color: colors.white,
  },
});

export default ServicePaymentScreen;
