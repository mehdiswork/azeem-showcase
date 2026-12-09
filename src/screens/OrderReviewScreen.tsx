import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Image, TextInput } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path, Circle } from 'react-native-svg';
import { colors, radii, spacing, fontSizes, shadow } from '../theme';

const ChevRightSvg = ({ size = 22, color = colors.textPrimary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M9 6l6 6-6 6" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);
const ChevLeftSvg = ({ size = 22, color = colors.textPrimary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M15 18l-6-6 6-6" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);
const ForkSvg = ({ size = 18, color = colors.primary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <Path d="M3 2v7c0 1.1.9 2 2 2h2v11h2V11h2a2 2 0 0 0 2-2V2h-2v5H7V2H5v5H3V2zM19 2c-1.7 0-3 1.3-3 3v6h2v11h2V2z" />
  </Svg>
);
const CheckSvg = ({ size = 10, color = colors.white }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M20 6L9 17l-5-5" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);
const PencilSvg = ({ size = 14, color = colors.primary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
  </Svg>
);
const ScooterSvg = ({ size = 20, color = colors.primary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M15 5h-4l-1 5H7l-3 3h3m12 0h-6" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <Circle cx="6" cy="16" r="2.5" stroke={color} strokeWidth="1.8" />
    <Circle cx="17" cy="16" r="2.5" stroke={color} strokeWidth="1.8" />
  </Svg>
);
import { PROVIDERS, MOCK_USER } from '../data/mock';
import type { RootStackScreenProps } from '../navigation/types';

export const OrderReviewScreen: React.FC<RootStackScreenProps<'OrderReview'>> = ({navigation }) => {
  const insets = useSafeAreaInsets();
  const provider = PROVIDERS[0];
  const [qty, setQty] = useState(2);
  const unit = 1000;
  const subtotal = unit * qty / 2; // placeholder calc
  const tax = 20;
  const delivery = 20;
  const total = 200; // figma shows 200

  return (
    <View style={[styles.safe, { paddingTop: insets.top }]}>
      <View style={styles.head}>
        <Text style={styles.title}>مراجعة الطلب</Text>
        <TouchableOpacity onPress={() => navigation.goBack()}><ChevRightSvg size={22} color={colors.textPrimary} /></TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={{ padding: spacing.lg, paddingBottom: 140 }}>
        <View style={styles.card}>
          <View style={styles.providerRow}>
            {provider.isVerified && <View style={styles.verified}><CheckSvg size={10} color={colors.white} /></View>}
            <Text style={styles.providerName}>{provider.name}</Text>
            <ForkSvg size={18} color={colors.primary} />
          </View>
          <View style={styles.dashed} />
          <View style={styles.itemRow}>
            <Image source={{ uri: provider.heroImages[0] }} style={styles.itemImg} />
            <View style={{ flex: 1 }}>
              <Text style={styles.itemTitle}>باقة بوفيه ايطالي من النوع المتميز</Text>
              <Text style={styles.itemPrice}>{unit} ﷼</Text>
              <Text style={styles.addons}>(+4 اضافات)</Text>
              <View style={styles.stepper}>
                <TouchableOpacity onPress={() => setQty(qty + 1)} style={styles.stepBtn}><Text style={styles.stepTxt}>+</Text></TouchableOpacity>
                <Text style={styles.stepNum}>{qty}</Text>
                <TouchableOpacity onPress={() => setQty(Math.max(1, qty - 1))} style={styles.stepBtn}><Text style={styles.stepTxt}>−</Text></TouchableOpacity>
              </View>
            </View>
          </View>
          <View style={styles.noteRow}>
            <PencilSvg size={14} color={colors.primary} />
            <Text style={styles.noteTxt}>أريد هذا و ذاك باضاف كذا</Text>
          </View>
        </View>

        <TouchableOpacity onPress={() => navigation.navigate('Payment', { total })} style={styles.payCard}>
          <ChevLeftSvg size={22} color={colors.textPrimary} />
          <View style={{ flex: 1 }}>
            <Text style={styles.payLabel}>طريقة الدفع</Text>
            <Text style={styles.paySub}> Pay  أبل باي  ( @{MOCK_USER.firstName} **** )</Text>
          </View>
        </TouchableOpacity>

        <View style={styles.priceCard}>
          <Text style={styles.sectionTitle}>تفاصيل الدفع</Text>
          <PriceRow label="مجموع السلة" value={`${unit}`} />
          <PriceRow label="الضرائب والرسوم" value={`${tax}`} />
          <PriceRow label="التوصيل" value={`${delivery}`} />
          <View style={styles.dashed} />
          <PriceRow label="المجموع" value={`${total}`} bold />
        </View>

        <View style={styles.card}>
          <View style={styles.timeRow}>
            <PencilSvg size={14} color={colors.primary} />
            <View style={{ flex: 1 }}>
              <Text style={styles.timeTitle}>توقيت التوصيل</Text>
              <Text style={styles.timeSub}>2 جانفي 2025 , 00 : 10 صباحا</Text>
            </View>
          </View>
          <View style={styles.dashed} />
          <View style={styles.addrRow}>
            <View style={styles.addrIconBg}><ScooterSvg size={18} color={colors.primary} /></View>
            <View style={{ flex: 1 }}>
              <Text style={styles.timeTitle}>توصيل الى المنزل , الرياض</Text>
              <Text style={styles.timeSub}>عنوان كمئال الرياض شارع عبد الله</Text>
            </View>
          </View>
          <View style={styles.noteRow2}>
            <PencilSvg size={14} color={colors.textMuted} />
            <Text style={styles.noteTxt2}>لوريم ايسوم تم اضافة</Text>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>سياسة الالغاء</Text>
          <Text style={styles.policyTxt}>
            يمكنك إلغاء الحجز مجاناً خلال 48 ساعة من وقت الحجز.{' '}
            <Text style={styles.policyLink}>تفاصيل</Text>
          </Text>
        </View>
      </ScrollView>

      <View style={styles.dotsRow}>
        <View style={styles.dot} />
        <View style={[styles.dot, styles.dotActive]} />
      </View>

      <View style={styles.footer}>
        <TouchableOpacity onPress={() => navigation.navigate('PaymentSuccess')} style={styles.cta}>
          <Text style={styles.ctaTxt}>{`دفع  •  ${total} ﷼`}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const PriceRow: React.FC<{ label: string; value: string; bold?: boolean }> = ({ label, value, bold }) => (
  <View style={styles.priceRow}>
    <View style={styles.priceVal}>
      <Text style={[styles.priceValue, bold && { fontFamily: 'Tajawal_800ExtraBold' }]}>{value}</Text>
      <Text style={[styles.priceCurrency, bold && { fontFamily: 'Tajawal_800ExtraBold' }]}>﷼</Text>
    </View>
    <Text style={[styles.priceLabel, bold && { fontFamily: 'Tajawal_800ExtraBold', color: colors.textPrimary }]}>{label}</Text>
  </View>
);

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.surface },
  head: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: spacing.lg, paddingVertical: spacing.md },
  title: { fontSize: fontSizes.xl, fontFamily: 'Tajawal_800ExtraBold', color: colors.textPrimary, textAlign: 'right' },
  chev: { fontSize: 22, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary },

  card: { backgroundColor: colors.white, borderRadius: radii.lg, padding: spacing.md, marginBottom: spacing.md, ...shadow.soft },
  providerRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  providerName: { fontSize: fontSizes.md, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary, textDecorationLine: 'underline', textAlign: 'right' },
  providerIcon: { fontSize: 18 },
  verified: { width: 16, height: 16, borderRadius: 8, backgroundColor: colors.star, alignItems: 'center', justifyContent: 'center' },
  dashed: { borderTopWidth: 1, borderTopColor: colors.border, borderStyle: 'dashed', marginVertical: spacing.sm },
  itemRow: { flexDirection: 'row', gap: spacing.md },
  itemImg: { width: 88, height: 88, borderRadius: radii.md },
  itemTitle: { fontSize: fontSizes.md, fontFamily: 'Tajawal_700Bold', textAlign: 'right', color: colors.textPrimary },
  itemPrice: { fontSize: fontSizes.md, color: colors.textPrimary, fontFamily: 'Tajawal_800ExtraBold', textAlign: 'right', marginTop: 4 },
  addons: { fontSize: fontSizes.xs, color: colors.textMuted, textAlign: 'right', marginTop: 2 },
  stepper: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, marginTop: spacing.sm },
  stepBtn: { width: 26, height: 26, borderRadius: 6, borderWidth: 1, borderColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  stepTxt: { color: colors.primary, fontFamily: 'Tajawal_800ExtraBold', fontSize: fontSizes.md },
  stepNum: { fontFamily: 'Tajawal_800ExtraBold', color: colors.textPrimary, fontSize: fontSizes.md, minWidth: 16, textAlign: 'center' },
  noteRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginTop: spacing.md, backgroundColor: colors.surface, borderRadius: radii.md, paddingHorizontal: spacing.md, height: 40 },
  noteIcon: { color: colors.primary, fontSize: 14 },
  noteTxt: { fontSize: fontSizes.sm, color: colors.textPrimary, flex: 1, textAlign: 'right' },

  payCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.white, borderRadius: radii.lg, padding: spacing.md, marginBottom: spacing.md, gap: spacing.md, ...shadow.soft },
  payLabel: { fontSize: fontSizes.md, fontFamily: 'Tajawal_800ExtraBold', color: colors.textPrimary, textAlign: 'right' },
  paySub: { fontSize: fontSizes.sm, color: colors.textSecondary, textAlign: 'right', marginTop: 2 },

  priceCard: { backgroundColor: colors.white, borderRadius: radii.lg, padding: spacing.md, marginBottom: spacing.md, ...shadow.soft },
  sectionTitle: { fontSize: fontSizes.lg, fontFamily: 'Tajawal_800ExtraBold', color: colors.textPrimary, textAlign: 'right', marginBottom: spacing.sm },
  priceRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 6 },
  priceLabel: { fontSize: fontSizes.md, color: colors.textSecondary, textAlign: 'right' },
  priceVal: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  priceValue: { fontSize: fontSizes.md, color: colors.textPrimary, fontFamily: 'Tajawal_700Bold', textAlign: 'right' },
  priceCurrency: { fontSize: fontSizes.sm, color: colors.textPrimary, textAlign: 'right' },

  timeRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  editIcon: { fontSize: 16, color: colors.primary },
  timeTitle: { fontSize: fontSizes.md, fontFamily: 'Tajawal_800ExtraBold', color: colors.textPrimary, textAlign: 'right' },
  timeSub: { fontSize: fontSizes.sm, color: colors.textSecondary, textAlign: 'right', marginTop: 2 },
  addrRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  addrIconBg: { width: 36, height: 36, borderRadius: radii.sm, backgroundColor: colors.surface, alignItems: 'center', justifyContent: 'center' },
  noteRow2: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginTop: spacing.md, backgroundColor: colors.surface, borderRadius: radii.md, paddingHorizontal: spacing.md, height: 40 },
  noteTxt2: { fontSize: fontSizes.sm, color: colors.textPrimary, flex: 1, textAlign: 'right' },
  policyTxt: { fontSize: fontSizes.sm, color: colors.textSecondary, textAlign: 'right', lineHeight: 22 },
  policyLink: { color: colors.primary, fontFamily: 'Tajawal_700Bold', textDecorationLine: 'underline' },

  dotsRow: { flexDirection: 'row', justifyContent: 'center', gap: spacing.sm, paddingVertical: spacing.sm, backgroundColor: colors.white },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.border },
  dotActive: { width: 20, backgroundColor: colors.primary },
  footer: { padding: spacing.lg, backgroundColor: colors.white, borderTopWidth: 1, borderTopColor: colors.border },
  cta: { backgroundColor: colors.primary, paddingVertical: spacing.md, borderRadius: radii.pill, alignItems: 'center' },
  ctaTxt: { color: colors.white, fontFamily: 'Tajawal_800ExtraBold', fontSize: fontSizes.md },
});
