import { DEMO_IMAGE_URI } from '../data/demoImage';
import React, { useState } from 'react';
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity, TextInput, Image,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path, Circle } from 'react-native-svg';
import { colors, radii, spacing, fontSizes, shadow } from '../theme';
import { PROVIDERS } from '../data/mock';
import type { RootStackScreenProps } from '../navigation/types';

// ─── SVG ICONS ─────────────────────────────────────────────

const BackChevSvg = ({ size = 22, color = colors.textPrimary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M9 18l6-6-6-6" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const GoldBadgeSvg = ({ size = 16 }: { size?: number }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M12 2l2.4 5.4L20 8.9l-4 4.2.94 5.9L12 16.4l-4.94 2.6.94-5.9-4-4.2 5.6-1.5z"
      fill="#E0A800" stroke="#E0A800" strokeWidth="0.5" />
    <Path d="M9 12l2 2 4-4" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const CookingPotSvg = ({ size = 20, color = colors.accent }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M4 9h16M5 9v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9M2 9h20M9 5v4M12 3v6M15 5v4"
      stroke={color} strokeWidth="1.6" strokeLinecap="round" />
  </Svg>
);

const ScooterSvg = ({ size = 20, color = colors.textSecondary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M19 17H5a3 3 0 0 1 0-6h1l2-5h6l2 5h1a3 3 0 0 1 2 5.2"
      stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    <Circle cx="7" cy="17" r="2" stroke={color} strokeWidth="1.6" />
    <Circle cx="17" cy="17" r="2" stroke={color} strokeWidth="1.6" />
  </Svg>
);

const EditSvg = ({ size = 14, color = colors.textSecondary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"
      stroke={color} strokeWidth="1.6" strokeLinecap="round" />
    <Path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"
      stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const PencilSvg = ({ size = 15, color = colors.textMuted }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"
      stroke={color} strokeWidth="1.6" strokeLinecap="round" />
    <Path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"
      stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const ChevRightSvg = ({ size = 16, color = colors.textSecondary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M9 18l6-6-6-6" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const MinusSvg = ({ size = 14, color = colors.textPrimary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M5 12h14" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
  </Svg>
);

const PlusSvg = ({ size = 14, color = colors.white }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M12 5v14M5 12h14" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
  </Svg>
);

// ─── SECTION CARD ──────────────────────────────────────────

const SectionCard: React.FC<{ children: React.ReactNode; style?: object }> = ({ children, style }) => (
  <View style={[sc.card, style]}>{children}</View>
);

const sc = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: radii.xl,
    padding: spacing.lg,
    marginBottom: spacing.md,
    ...shadow.card,
  },
});

// ─── MAIN SCREEN ───────────────────────────────────────────

export const ServiceOrderReviewScreen: React.FC<RootStackScreenProps<'ServiceOrderReview'>> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [qty, setQty] = useState(2);
  const [notes, setNotes] = useState('أريد هذا و ذاك باضاف كذا');
  const [deliveryNotes, setDeliveryNotes] = useState('لوريم ايبسوم تم اضافة');
  const provider = PROVIDERS[0];
  const ITEM_PRICE = 1000;
  const TAXES = 20;
  const DELIVERY = 20;
  const total = ITEM_PRICE * qty + TAXES + DELIVERY;

  return (
    <View style={s.root}>
      {/* HEADER */}
      <View style={[s.header, { paddingTop: insets.top + 8 }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={s.backBtn} activeOpacity={0.7}>
          <BackChevSvg size={22} color={colors.textPrimary} />
        </TouchableOpacity>
        <Text style={s.headerTitle}>مراجعة الطلب</Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[s.scroll, { paddingBottom: 90 + insets.bottom }]}
      >
        {/* Provider + Package card */}
        <SectionCard>
          {/* Provider row */}
          <View style={s.providerRow}>
            <View style={s.providerIconCircle}>
              <CookingPotSvg size={16} color={colors.accent} />
            </View>
            <GoldBadgeSvg size={14} />
            <Text style={s.providerName}>{provider.name}</Text>
          </View>
          <View style={s.dashedSep} />

          {/* Package row */}
          <View style={s.pkgRow}>
            {/* Qty */}
            <View style={s.qtyWrap}>
              <TouchableOpacity style={s.qtyBtn} onPress={() => setQty(q => Math.max(1, q - 1))} activeOpacity={0.7}>
                <MinusSvg size={12} color={colors.textPrimary} />
              </TouchableOpacity>
              <Text style={s.qtyTxt}>{qty}</Text>
              <TouchableOpacity style={[s.qtyBtn, s.qtyPlus]} onPress={() => setQty(q => q + 1)} activeOpacity={0.7}>
                <PlusSvg size={12} color={colors.white} />
              </TouchableOpacity>
            </View>
            <View style={s.pkgInfo}>
              <Text style={s.pkgTitle}>باقة بوفيه ايطالي من النوع المتميز</Text>
              <Text style={s.pkgPrice}>﷼ {ITEM_PRICE}</Text>
              <Text style={s.addonsCount}>+4 اضافات</Text>
            </View>
            <Image
              source={{ uri: DEMO_IMAGE_URI }}
              style={s.thumb}
              resizeMode="cover"
            />
          </View>

          {/* Notes */}
          <View style={s.notesWrap}>
            <PencilSvg size={14} color={colors.textMuted} />
            <TextInput
              style={s.notesInput}
              value={notes}
              onChangeText={setNotes}
              textAlign="right"
              multiline
              numberOfLines={2}
            />
          </View>
        </SectionCard>

        {/* Payment method */}
        <SectionCard>
          <Text style={s.sectionTitle}>طريقة الدفع</Text>
          <TouchableOpacity style={s.payMethodRow} onPress={() => navigation.navigate('ServicePayment', { total })} activeOpacity={0.8}>
            <ChevRightSvg size={16} />
            <View style={{ flex: 1 }}>
              <Text style={s.payMethodSub}>أبل باي ( @محمد **** )</Text>
            </View>
            <View style={s.applePayBadge}>
              <Text style={s.applePayTxt}>Apple Pay</Text>
            </View>
          </TouchableOpacity>
        </SectionCard>

        {/* Payment details */}
        <SectionCard>
          <Text style={s.sectionTitle}>تفاصيل الدفع</Text>
          <View style={s.payRow}>
            <Text style={s.payAmt}>﷼ {ITEM_PRICE * qty}</Text>
            <Text style={s.payLabel}>مجموع السلة</Text>
          </View>
          <View style={s.payRow}>
            <Text style={s.payAmt}>﷼ {TAXES}</Text>
            <Text style={s.payLabel}>الضرائب والرسوم</Text>
          </View>
          <View style={s.payRow}>
            <Text style={s.payAmt}>﷼ {DELIVERY}</Text>
            <Text style={s.payLabel}>التوصيل</Text>
          </View>
          <View style={s.payDivider} />
          <View style={s.payRow}>
            <Text style={s.totalAmt}>﷼ {total}</Text>
            <Text style={s.totalLabel}>المجموع</Text>
          </View>
        </SectionCard>

        {/* Delivery time */}
        <SectionCard>
          <View style={s.timingRow}>
            <EditSvg size={14} color={colors.textSecondary} />
            <Text style={s.timingTxt}>2 جانفي 2025 , 00:10 صباحاً</Text>
            <Text style={s.sectionTitle}>توقيت التوصيل</Text>
          </View>
        </SectionCard>

        {/* Delivery address */}
        <SectionCard>
          <View style={s.deliveryRow}>
            <View style={s.scooterCircle}>
              <ScooterSvg size={18} color={colors.textSecondary} />
            </View>
            <View style={s.deliveryInfo}>
              <Text style={s.deliveryTitle}>توصيل الى المنزل , الرياض</Text>
              <Text style={s.deliverySub}>عنوان كمثال الرياض شارع عبد الله</Text>
            </View>
          </View>
        </SectionCard>

        {/* Delivery notes */}
        <SectionCard>
          <View style={s.notesWrap}>
            <PencilSvg size={14} color={colors.textMuted} />
            <TextInput
              style={s.notesInput}
              value={deliveryNotes}
              onChangeText={setDeliveryNotes}
              textAlign="right"
              multiline
              numberOfLines={2}
            />
          </View>
        </SectionCard>

        {/* Cancel policy */}
        <SectionCard>
          <Text style={s.cancelTxt}>
            يمكنك إلغاء الحجز مجاناً خلال 48 ساعة من وقت الحجز.{' '}
            <Text style={s.cancelLink} onPress={() => {}}>تفاصيل</Text>
          </Text>
        </SectionCard>
      </ScrollView>

      {/* BOTTOM BAR */}
      <View style={[s.bottomBar, { paddingBottom: insets.bottom + 8 }]}>
        <TouchableOpacity
          style={s.payBtn}
          onPress={() => navigation.navigate('PaymentSuccess')}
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
  providerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: 6,
    marginBottom: spacing.md,
  },
  providerIconCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  providerName: {
    fontSize: fontSizes.md,
    fontFamily: 'Tajawal_700Bold',
    color: colors.textPrimary,
    textDecorationLine: 'underline',
  },
  dashedSep: {
    height: 1,
    borderStyle: 'dashed',
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.md,
  },
  pkgRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  qtyWrap: {
    flexDirection: 'column',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 4,
  },
  qtyBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  qtyPlus: { backgroundColor: colors.primary, borderColor: colors.primary },
  qtyTxt: { fontSize: fontSizes.md, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary, width: 20, textAlign: 'center' },
  pkgInfo: { flex: 1, alignItems: 'flex-start' },
  pkgTitle: { fontSize: fontSizes.sm, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary, textAlign: 'right', lineHeight: 20 },
  pkgPrice: { fontSize: fontSizes.lg, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary, marginTop: 4, textAlign: 'right' },
  addonsCount: { fontSize: fontSizes.xs, color: colors.textMuted, marginTop: 2 },
  thumb: { width: 70, height: 70, borderRadius: radii.md },
  notesWrap: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    padding: spacing.sm,
    gap: 6,
    borderWidth: 1,
    borderColor: colors.border,
  },
  notesInput: { flex: 1, fontSize: fontSizes.sm, color: colors.textPrimary, minHeight: 40 },
  sectionTitle: {
    fontSize: fontSizes.md,
    fontFamily: 'Tajawal_700Bold',
    color: colors.textPrimary,
    textAlign: 'right',
    marginBottom: spacing.sm,
  },
  payMethodRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    padding: spacing.sm,
  },
  payMethodSub: {
    fontSize: fontSizes.sm,
    color: colors.textSecondary,
    textAlign: 'right',
  },
  applePayBadge: {
    backgroundColor: '#000',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  applePayTxt: { color: '#fff', fontSize: 11, fontFamily: 'Tajawal_700Bold' },
  payRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  payLabel: { fontSize: fontSizes.sm, color: colors.textSecondary, textAlign: 'right' },
  payAmt: { fontSize: fontSizes.sm, color: colors.textPrimary, fontFamily: 'Tajawal_500Medium', textAlign: 'right' },
  payDivider: { height: 1, backgroundColor: colors.border, marginVertical: spacing.sm },
  totalLabel: { fontSize: fontSizes.lg, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary, textAlign: 'right' },
  totalAmt: { fontSize: fontSizes.lg, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary, textAlign: 'right' },
  timingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  timingTxt: { flex: 1, fontSize: fontSizes.sm, color: colors.textSecondary, textAlign: 'right' },
  deliveryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  scooterCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  deliveryInfo: { flex: 1, alignItems: 'flex-start' },
  deliveryTitle: { fontSize: fontSizes.md, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary, textAlign: 'right' },
  deliverySub: { fontSize: fontSizes.xs, color: colors.textSecondary, textAlign: 'right', marginTop: 2 },
  cancelTxt: { fontSize: fontSizes.sm, color: colors.textSecondary, textAlign: 'right', lineHeight: 22 },
  cancelLink: { fontFamily: 'Tajawal_700Bold', color: colors.primary, textDecorationLine: 'underline' },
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
  payBtnTxt: { fontSize: fontSizes.lg, fontFamily: 'Tajawal_700Bold', color: colors.white },
});

export default ServiceOrderReviewScreen;
