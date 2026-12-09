import React, { useState } from 'react';
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path, Circle, Rect, Line } from 'react-native-svg';
import { colors, radii, spacing, fontSizes, shadow } from '../theme';
import type { RootStackScreenProps } from '../navigation/types';

/* ── SVG Icons ── */
const ChevRightSvg = ({ size = 20, color = colors.textPrimary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M9 6l6 6-6 6" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);
const RadioFilledSvg = () => (
  <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
    <Circle cx="12" cy="12" r="10" stroke={colors.primary} strokeWidth="1.8" />
    <Circle cx="12" cy="12" r="6" fill={colors.primary} />
  </Svg>
);
const RadioEmptySvg = () => (
  <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
    <Circle cx="12" cy="12" r="10" stroke={colors.border} strokeWidth="1.8" />
  </Svg>
);
const ApplePaySvg = () => (
  <Svg width={44} height={24} viewBox="0 0 44 24" fill="none">
    <Rect width="44" height="24" rx="4" fill="#000" />
    <Path d="M10 7.5c.7-.8 1.6-.7 1.6-.7s.2 1-.5 1.7c-.7.8-1.5.7-1.5.7S9.3 8.3 10 7.5zm-.6 1.8c.4 0 1-.5 2-.5s1.6.6 1.6.6-.5.3-.5 1.3.7 1.4.7 1.4-.4 1.3-1 1.3c-.6 0-.8-.4-1.5-.4s-1 .4-1.5.4c-.6 0-1.1-1.3-1.1-2.6 0-1 .9-1.5.9-1.5h.4z" fill="#fff" />
    <Path d="M19 8h1.5l2 5.5h-1.3l-.4-1.2h-2.1l-.4 1.2H17L19 8zm1.4 3.3l-.7-2.1-.7 2.1h1.4zm3.1-3.3h1.2v5.5H23.5V8zm2.4 0h2c1.4 0 2.2.8 2.2 2s-.8 2-2.2 2H27v1.5h-1.2V8zm1.2 3H28c.6 0 1-.3 1-.9s-.4-1-1-1h-.9v1.9zm3 2.5V8h1.2v3.5l2.2-3.5H35l-2.3 3.5 2.4 2H34l-2.1-1.5V13.5H29.1z" fill="#fff" />
  </Svg>
);
const VisaSvg = () => (
  <Svg width={36} height={22} viewBox="0 0 36 22" fill="none">
    <Rect width="36" height="22" rx="4" fill="#1A1F71" />
    <Path d="M14 15l2-8h2l-2 8h-2zm7.3-8l-2.5 5.1-.3-1.5c-.5-1.6-1.8-2.7-3.3-3.3l2 7.7h2.3l3.4-8h-1.6zm3.5 0h-1.9l-2.4 8h2l.4-1.4h2.5l.3 1.4h1.8L24.8 7zm-1.4 5.1l1-3.2.7 3.2h-1.7zm-11.7-5.1h-3.2l-.1.5c2.4.6 4 2.2 4.7 4L11.9 8l-1.3.1z" fill="#fff" />
  </Svg>
);
const MadaSvg = () => (
  <Svg width={36} height={22} viewBox="0 0 36 22" fill="none">
    <Rect width="36" height="22" rx="4" fill="#003f7f" />
    <Path d="M7 11h22" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
    <Path d="M12 7l-5 4 5 4" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M24 7l5 4-5 4" stroke="#00a651" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M16 6v10" stroke="#fff" strokeWidth="1.2" strokeLinecap="round" />
    <Path d="M20 6v10" stroke="#fff" strokeWidth="1.2" strokeLinecap="round" />
  </Svg>
);
const TamaraSvg = () => (
  <Svg width={60} height={22} viewBox="0 0 60 22" fill="none">
    <Rect width="60" height="22" rx="4" fill="#5A0096" />
    <Path d="M10 7h6M13 7v8" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
    <Path d="M19 7v8M19 11h4M23 7v8" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
    <Path d="M27 7l2 8 2-8 2 8 2-8" stroke="#fff" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M38 7v8M38 7c2 0 3.5.9 3.5 2.5S40 12 38 12" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" />
    <Path d="M44 7v8M44 7l4 4-4 4" stroke="#fff" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);
const TabbySvg = () => (
  <Svg width={48} height={22} viewBox="0 0 48 22" fill="none">
    <Rect width="48" height="22" rx="4" fill="#1CBF73" />
    <Path d="M8 7h6M11 7v8" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
    <Path d="M17 7v8M17 7c2 0 3 .8 3 2s-1 2-3 2v0c2 0 3.5.9 3.5 2.1S21.5 15 19 15h-2" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" />
    <Path d="M26 7v11M26 9.5c.5-.8 1.5-1 2.2-1 1.8 0 2.8 1.3 2.8 3s-1 3-2.8 3c-.7 0-1.7-.3-2.2-1" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" />
    <Path d="M34 7v11M34 9.5c.5-.8 1.5-1 2.2-1 1.8 0 2.8 1.3 2.8 3s-1 3-2.8 3c-.7 0-1.7-.3-2.2-1" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" />
    <Path d="M41 18h6" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" />
  </Svg>
);

const METHODS = [
  {
    id: 'apple',
    label: 'أبل باي',
    sublabel: null,
    logo: 'apple',
  },
  {
    id: 'card',
    label: 'عن طريق بطاقة',
    sublabel: 'VISA / Mastercard / Mada',
    logo: 'card',
  },
  {
    id: 'tamara',
    label: 'تمارا',
    sublabel: 'ادفع لاحقاً',
    logo: 'tamara',
  },
  {
    id: 'tabby',
    label: 'تابي',
    sublabel: 'قسّم على 4 دفعات بدون فوائد',
    logo: 'tabby',
  },
] as const;

type MethodId = typeof METHODS[number]['id'];

const MethodLogo = ({ id }: { id: string }) => {
  if (id === 'apple') return <ApplePaySvg />;
  if (id === 'tamara') return <TamaraSvg />;
  if (id === 'tabby') return <TabbySvg />;
  return (
    <View style={{ flexDirection: 'row', gap: 4 }}>
      <VisaSvg /><MadaSvg />
    </View>
  );
};

export const PaymentScreen: React.FC<RootStackScreenProps<'Payment'>> = ({ navigation, route }) => {
  const insets = useSafeAreaInsets();
  const [sel, setSel] = useState<MethodId | ''>('');
  const total = route.params?.total ?? 200;
  const flow = route.params?.flow;

  const handleCta = () => {
    if (!sel) return;
    if (sel === 'card') {
      navigation.navigate('AddCard');
    } else if (flow === 'booking') {
      navigation.navigate('BookingReview');
    } else {
      navigation.navigate('OrderReview');
    }
  };

  return (
    <View style={[s.root, { paddingTop: insets.top }]}>
      {/* HEADER */}
      <View style={s.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={s.backBtn} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
          <ChevRightSvg size={22} />
        </TouchableOpacity>
        <Text style={s.headerTitle}>طريقة الدفع</Text>
        <View style={{ width: 36 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: spacing.lg, paddingBottom: 120 }}>
        {/* Total summary */}
        <View style={s.totalCard}>
          <Text style={s.totalLabel}>إجمالي الدفع</Text>
          <Text style={s.totalAmount}>{total} ﷼</Text>
        </View>

        {/* Methods */}
        <Text style={s.sectionTitle}>اختر طريقة الدفع</Text>
        {METHODS.map((m) => {
          const isSelected = sel === m.id;
          return (
            <TouchableOpacity
              key={m.id}
              style={[s.methodCard, isSelected && s.methodCardActive]}
              onPress={() => setSel(m.id)}
              activeOpacity={0.8}
            >
              {/* RTL: right=radio, then label, left=logo */}
              <View style={s.methodLeft}>
                {isSelected ? <RadioFilledSvg /> : <RadioEmptySvg />}
              </View>
              <View style={s.methodCenter}>
                <Text style={[s.methodLabel, isSelected && s.methodLabelActive]}>{m.label}</Text>
                {m.sublabel && <Text style={s.methodSub}>{m.sublabel}</Text>}
              </View>
              <View style={s.methodRight}>
                <MethodLogo id={m.id} />
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* FOOTER CTA */}
      <View style={[s.footer, { paddingBottom: insets.bottom + spacing.md }]}>
        <TouchableOpacity
          style={[s.cta, !sel && s.ctaDisabled]}
          onPress={handleCta}
          activeOpacity={sel ? 0.85 : 1}
        >
          <Text style={s.ctaText}>تأكيد الدفع — {total} ﷼</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },

  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: spacing.lg, paddingVertical: spacing.md,
    borderBottomWidth: 1, borderBottomColor: colors.border,
    backgroundColor: colors.white,
  },
  backBtn: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { fontSize: fontSizes.lg, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary, textAlign: 'right' },

  totalCard: {
    backgroundColor: colors.primarySoft, borderRadius: radii.lg,
    padding: spacing.lg, alignItems: 'center',
    marginBottom: spacing.xl,
    gap: 4,
  },
  totalLabel: { fontSize: fontSizes.sm, color: colors.textSecondary, textAlign: 'center' },
  totalAmount: { fontSize: fontSizes.xxxl, fontFamily: 'Tajawal_800ExtraBold', color: colors.primary, textAlign: 'center' },

  sectionTitle: {
    fontSize: fontSizes.md, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary,
    textAlign: 'right', marginBottom: spacing.md,
  },

  methodCard: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: colors.white, borderRadius: radii.lg,
    borderWidth: 1.5, borderColor: colors.border,
    paddingHorizontal: spacing.md, paddingVertical: spacing.md,
    marginBottom: spacing.sm, gap: spacing.sm,
    ...shadow.card,
  },
  methodCardActive: {
    borderColor: colors.primary,
    backgroundColor: colors.primarySoft,
  },
  methodLeft: { width: 26, alignItems: 'center' },
  methodCenter: { flex: 1, alignItems: 'flex-start', gap: 2 },
  methodRight: { alignItems: 'center', justifyContent: 'center', minWidth: 44 },
  methodLabel: { fontSize: fontSizes.md, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary, textAlign: 'right' },
  methodLabelActive: { color: colors.primary },
  methodSub: { fontSize: fontSizes.xs, color: colors.textSecondary, textAlign: 'right' },

  footer: {
    backgroundColor: colors.white,
    borderTopWidth: 1, borderTopColor: colors.border,
    paddingHorizontal: spacing.lg, paddingTop: spacing.md,
  },
  cta: {
    backgroundColor: colors.primary, borderRadius: radii.lg,
    paddingVertical: spacing.md + 2, alignItems: 'center',
  },
  ctaDisabled: { backgroundColor: colors.border },
  ctaText: { color: colors.white, fontSize: fontSizes.md, fontFamily: 'Tajawal_700Bold' },
});
