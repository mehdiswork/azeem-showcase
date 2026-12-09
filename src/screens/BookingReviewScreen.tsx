import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, Image,
  StatusBar,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path, Circle, Rect } from 'react-native-svg';
import { colors, radii, spacing, fontSizes, shadow } from '../theme';
import type { RootStackScreenProps } from '../navigation/types';

// ── Icons ──────────────────────────────────────────────────────────────────

const CloseSvg = () => (
  <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
    <Path d="M18 6L6 18M6 6l12 12" stroke={colors.textPrimary} strokeWidth={2} strokeLinecap="round" />
  </Svg>
);

const ChevRightSvg = ({ size = 16 }: { size?: number }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M9 6l6 6-6 6" stroke={colors.textSecondary} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const CalendarSvg = () => (
  <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
    <Rect x="3" y="4" width="18" height="18" rx="2" stroke={colors.primary} strokeWidth={1.6} />
    <Path d="M16 2v4M8 2v4M3 10h18" stroke={colors.primary} strokeWidth={1.6} strokeLinecap="round" />
  </Svg>
);

const PencilSvg = () => (
  <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
    <Path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" stroke={colors.textMuted} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" stroke={colors.textMuted} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const ChevDownSvg = () => (
  <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
    <Path d="M6 9l6 6 6-6" stroke={colors.primary} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const BikeDeliverySvg = () => (
  <Svg width={28} height={28} viewBox="0 0 24 24" fill="none">
    <Circle cx="5" cy="17" r="3" stroke={colors.textSecondary} strokeWidth={1.5} />
    <Circle cx="19" cy="17" r="3" stroke={colors.textSecondary} strokeWidth={1.5} />
    <Path d="M5 17h14M8 17l2-5h6l2 5" stroke={colors.textSecondary} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M12 12V8l3 2" stroke={colors.textSecondary} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const ClockSvg = () => (
  <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
    <Circle cx="12" cy="12" r="9" stroke={colors.textMuted} strokeWidth={1.6} />
    <Path d="M12 7v5l3 3" stroke={colors.textMuted} strokeWidth={1.6} strokeLinecap="round" />
  </Svg>
);

const ApplePaySvg = () => (
  <Svg width={40} height={22} viewBox="0 0 40 22" fill="none">
    <Rect x="0.5" y="0.5" width="39" height="21" rx="3.5" stroke={colors.border} />
    <Path d="M10 7.5c.5-.6 1.3-.9 2-.9.1.8-.2 1.5-.7 2.1-.5.6-1.2.9-1.9.9-.1-.8.2-1.6.6-2.1z" fill={colors.textPrimary} />
    <Path d="M12 9.7c-1.1 0-2 .7-2.5.7-.5 0-1.3-.6-2.2-.6-1.1 0-2.1.7-2.7 1.7-1.1 2-.3 4.9.8 6.5.5.8 1.2 1.6 2 1.6.8 0 1.1-.5 2.1-.5s1.2.5 2.1.5c.9 0 1.5-.8 2-1.6.4-.5.5-.8.8-1.4-2.2-.8-2.5-4-.4-5.1-.5-.5-1.2-.8-2-.8z" fill={colors.textPrimary} />
    <Path d="M24 7h1.5l1.5 6.5 1.5-6.5H30l-2 8h-1.8L24 7zM31 7h1.3v8H31V7zM33 7h2.5c1.5 0 2.5.8 2.5 2.1 0 1.4-1.1 2.2-2.6 2.2H34V15h-1V7zm1 3.5h1.2c.9 0 1.4-.4 1.4-1.2 0-.7-.5-1.1-1.4-1.1H34v2.3z" fill={colors.textPrimary} />
  </Svg>
);

// ── Data ───────────────────────────────────────────────────────────────────

const THUMBNAILS = [
  require('../../assets/showcase-illustration.png'),
  require('../../assets/showcase-illustration.png'),
  require('../../assets/showcase-illustration.png'),
];

const EXTRA_COUNT = 5;
const DESIGN_CODE = '#azeem-1289f41';

// ── Screen ─────────────────────────────────────────────────────────────────

export const BookingReviewScreen: React.FC<RootStackScreenProps<'BookingReview'>> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [detailsExpanded, setDetailsExpanded] = useState(false);
  const itemsTotal = 1000;
  const daily = 80;
  const days = 2;
  const taxes = 20;
  const delivery = 20;
  const total = daily * days + taxes + delivery;

  return (
    <View style={[s.root, { paddingTop: insets.top }]}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.white} />

      {/* Header */}
      <View style={s.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} activeOpacity={0.75} style={s.closeBtn}>
          <CloseSvg />
        </TouchableOpacity>
        <Text style={s.headerTitle}>
          {'\u0645\u0631\u0627\u062c\u0639\u0629 \u0627\u0644\u062d\u062c\u0632'}
        </Text>
        <View style={{ width: 36 }} />
      </View>

      <ScrollView contentContainerStyle={{ padding: spacing.lg, gap: spacing.md, paddingBottom: insets.bottom + 100 }} showsVerticalScrollIndicator={false}>

        {/* Card 1: Stand Summary */}
        <View style={s.card}>
          <View style={s.standRow}>
            <View style={s.standInfo}>
              <Text style={s.standTitle}>
                {'\u0631\u0643\u0646 \u0636\u064a\u0627\u0641\u0629'}
              </Text>
              <View style={s.codePill}>
                <Text style={s.codeText}>{DESIGN_CODE}</Text>
              </View>
              <Text style={s.standPrice}>
                {'\u20aa\u00a0'}{itemsTotal}
              </Text>
            </View>
            <View style={s.thumbGrid}>
              <View style={s.thumbRow}>
                <Image source={THUMBNAILS[0]} style={s.thumb} resizeMode="cover" />
                <Image source={THUMBNAILS[1]} style={s.thumb} resizeMode="cover" />
              </View>
              <View style={s.thumbRow}>
                <View style={[s.thumb, s.thumbExtra]}>
                  <Text style={s.thumbExtraCount}>+{EXTRA_COUNT}</Text>
                  <Text style={s.thumbExtraLabel}>
                    {'\u0639\u0646\u0627\u0635\u0631'}
                  </Text>
                </View>
                <Image source={THUMBNAILS[2]} style={s.thumb} resizeMode="cover" />
              </View>
            </View>
          </View>
        </View>

        {/* Card 2: Booking Date */}
        <View style={s.card}>
          <View style={s.rowBetween}>
            <TouchableOpacity style={s.editDateBtn} activeOpacity={0.8}>
              <CalendarSvg />
              <Text style={s.editDateTxt}>
                {'\u062a\u0639\u062f\u064a\u0644'}
              </Text>
            </TouchableOpacity>
            <View style={s.dateRight}>
              <Text style={s.sectionTitle}>
                {'\u064a\u0648\u0645 \u0627\u0644\u062d\u062c\u0632'}
              </Text>
              <Text style={s.dateValue}>
                13 - 14 {'\u062c\u0627\u0646\u0641\u064a'} 2025
              </Text>
            </View>
          </View>
          <View style={s.divider} />
          <View style={s.notesRow}>
            <PencilSvg />
            <Text style={s.notesTxt}>
              {'\u0623\u0631\u064a\u062f \u0647\u0630\u0627 \u0648 \u0630\u0627\u0643 \u0628\u0627\u0636\u0627\u0641\u0629 \u0643\u0630\u0627'}
            </Text>
          </View>
        </View>

        {/* Card 3: Payment Method */}
        <View style={s.card}>
          <View style={s.rowBetween}>
            <ChevRightSvg size={16} />
            <View style={s.payRight}>
              <Text style={s.sectionTitle}>
                {'\u0637\u0631\u064a\u0642\u0629 \u0627\u0644\u062f\u0641\u0639'}
              </Text>
              <View style={s.payRow}>
                <ApplePaySvg />
                <Text style={s.payTxt}>
                  {'\u0623\u0628\u0644 \u0628\u0627\u064a ( @\u0645\u062d\u0645\u062f **** )'}
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Card 4: Payment Breakdown */}
        <View style={s.card}>
          <Text style={s.sectionTitle}>
            {'\u062a\u0641\u0627\u0635\u064a\u0644 \u0627\u0644\u062f\u0641\u0639'}
          </Text>
          <View style={s.breakdownRow}>
            <Text style={s.breakdownAmt}>
              {'\u20aa\u00a0'}{itemsTotal}
            </Text>
            <Text style={s.breakdownLabel}>
              {'\u0645\u062c\u0645\u0648\u0639 \u0627\u0644\u0639\u0646\u0627\u0635\u0631'}
            </Text>
          </View>
          <TouchableOpacity style={s.detailsLink} onPress={() => setDetailsExpanded(!detailsExpanded)} activeOpacity={0.75}>
            <ChevDownSvg />
            <Text style={s.detailsLinkTxt}>
              {'\u062a\u0641\u0627\u0635\u064a\u0644'}
            </Text>
          </TouchableOpacity>
          {detailsExpanded && (
            <View style={s.expandedDetails}>
              <View style={s.breakdownRow}>
                <Text style={s.breakdownAmt}>{'\u20aa\u00a0'}{daily * days}</Text>
                <Text style={s.breakdownLabel}>{'\u20aa\u00a0'}{daily} \u00d7 {'\u064a\u0648\u0645\u064a\u0646'}</Text>
              </View>
              <View style={s.breakdownRow}>
                <Text style={s.breakdownAmt}>{'\u20aa\u00a0'}{taxes}</Text>
                <Text style={s.breakdownLabel}>
                  {'\u0627\u0644\u0636\u0631\u0627\u0626\u0628 \u0648\u0627\u0644\u0631\u0633\u0648\u0645'}
                </Text>
              </View>
              <View style={s.breakdownRow}>
                <Text style={s.breakdownAmt}>{'\u20aa\u00a0'}{delivery}</Text>
                <Text style={s.breakdownLabel}>
                  {'\u0627\u0644\u062a\u0648\u0635\u064a\u0644'}
                </Text>
              </View>
            </View>
          )}
          <View style={s.divider} />
          <View style={s.breakdownRow}>
            <Text style={[s.breakdownAmt, s.totalAmt]}>{'\u20aa\u00a0'}{total}</Text>
            <Text style={[s.breakdownLabel, s.totalLabel]}>
              {'\u0627\u0644\u0645\u062c\u0645\u0648\u0639'}
            </Text>
          </View>
        </View>

        {/* Card 5: Delivery Timing */}
        <View style={s.card}>
          <View style={s.rowBetween}>
            <PencilSvg />
            <View style={s.deliveryRight}>
              <Text style={s.sectionTitle}>
                {'\u062a\u0648\u0642\u064a\u062a \u0627\u0644\u062a\u0648\u0635\u064a\u0644'}
              </Text>
              <View style={s.deliveryTimeRow}>
                <ClockSvg />
                <Text style={s.deliveryTimeVal}>
                  2 {'\u062c\u0627\u0646\u0641\u064a'} 2025, 00 : 10 {'\u0635\u0628\u0627\u062d\u0627'}
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Delivery Address Row */}
        <View style={s.addressRow}>
          <View style={s.addressIcon}>
            <BikeDeliverySvg />
          </View>
          <View style={s.addressInfo}>
            <Text style={s.addressTitle}>
              {'\u062a\u0648\u0635\u064a\u0644 \u0627\u0644\u0649 \u0627\u0644\u0645\u0646\u0632\u0644 , \u0627\u0644\u0631\u064a\u0627\u0636'}
            </Text>
            <Text style={s.addressSub}>
              {'\u0639\u0646\u0648\u0627\u0646 \u0643\u0645\u062b\u0627\u0644 \u0627\u0644\u0631\u064a\u0627\u0636 \u0634\u0627\u0631\u0639 \u0639\u0628\u062f \u0627\u0644\u0644\u0647'}
            </Text>
          </View>
          <ChevRightSvg size={16} />
        </View>

      </ScrollView>

      {/* Pay Button */}
      <View style={[s.footer, { paddingBottom: Math.max(insets.bottom, spacing.md) }]}>
        <TouchableOpacity style={s.payBtn} activeOpacity={0.85}>
          <Text style={s.payBtnTxt}>
            {'\u062f\u0641\u0639 \u00b7 \u20aa\u00a0'}{total}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

// ── Styles ─────────────────────────────────────────────────────────────────

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.surface },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: spacing.lg, paddingVertical: spacing.md,
    backgroundColor: colors.white, borderBottomWidth: 1, borderBottomColor: colors.borderSoft,
  },
  headerTitle: { fontSize: fontSizes.lg, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary, textAlign: 'center' },
  closeBtn: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },

  card: {
    backgroundColor: colors.white, borderRadius: radii.xl,
    padding: spacing.lg, ...shadow.card,
  },

  // Stand Summary
  standRow: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between' },
  standInfo: { flex: 1, alignItems: 'flex-end', paddingLeft: spacing.sm },
  standTitle: { fontSize: fontSizes.lg, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary, textAlign: 'right' },
  codePill: { backgroundColor: colors.primary, borderRadius: radii.sm, paddingHorizontal: spacing.sm, paddingVertical: 3, marginTop: spacing.xs },
  codeText: { fontSize: fontSizes.xs, color: colors.white, fontFamily: 'Tajawal_500Medium' },
  standPrice: { fontSize: fontSizes.md, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary, marginTop: spacing.xs, textAlign: 'right' },

  thumbGrid: { width: 130, gap: 4 },
  thumbRow: { flexDirection: 'row', gap: 4 },
  thumb: { width: 62, height: 62, borderRadius: radii.md, backgroundColor: colors.surface, overflow: 'hidden' },
  thumbExtra: { backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center' },
  thumbExtraCount: { fontSize: fontSizes.md, fontFamily: 'Tajawal_800ExtraBold', color: colors.primary },
  thumbExtraLabel: { fontSize: fontSizes.xs, fontFamily: 'Tajawal_500Medium', color: colors.primary },

  // Date
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  editDateBtn: {
    flexDirection: 'row', alignItems: 'center', gap: spacing.xs,
    backgroundColor: colors.surface, borderRadius: radii.md, paddingHorizontal: spacing.md, paddingVertical: spacing.sm,
    borderWidth: 1, borderColor: colors.border,
  },
  editDateTxt: { fontSize: fontSizes.sm, color: colors.primary, fontFamily: 'Tajawal_700Bold' },
  dateRight: { alignItems: 'flex-end', flex: 1, paddingRight: spacing.sm },
  dateValue: { fontSize: fontSizes.sm, color: colors.textSecondary, fontFamily: 'Tajawal_500Medium', marginTop: 2, textAlign: 'right' },

  divider: { height: 1, backgroundColor: colors.borderSoft, marginVertical: spacing.md },
  notesRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  notesTxt: { fontSize: fontSizes.sm, color: colors.textSecondary, fontFamily: 'Tajawal_400Regular', flex: 1, textAlign: 'right' },

  // Payment
  payRight: { flex: 1, alignItems: 'flex-end', paddingRight: spacing.sm },
  payRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginTop: spacing.xs },
  payTxt: { fontSize: fontSizes.sm, color: colors.textSecondary, fontFamily: 'Tajawal_500Medium', textAlign: 'right' },

  // Breakdown
  sectionTitle: { fontSize: fontSizes.md, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary, textAlign: 'right', marginBottom: spacing.sm },
  breakdownRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.xs },
  breakdownLabel: { fontSize: fontSizes.sm, color: colors.textSecondary, fontFamily: 'Tajawal_400Regular', textAlign: 'right' },
  breakdownAmt: { fontSize: fontSizes.sm, color: colors.textPrimary, fontFamily: 'Tajawal_700Bold' },
  totalLabel: { fontFamily: 'Tajawal_700Bold', color: colors.textPrimary },
  totalAmt: { fontSize: fontSizes.lg, color: colors.primary, fontFamily: 'Tajawal_800ExtraBold' },
  detailsLink: { flexDirection: 'row', alignItems: 'center', gap: 4, alignSelf: 'flex-start', marginBottom: spacing.sm },
  detailsLinkTxt: { fontSize: fontSizes.sm, color: colors.primary, fontFamily: 'Tajawal_700Bold' },
  expandedDetails: { backgroundColor: colors.surface, borderRadius: radii.md, padding: spacing.sm, marginBottom: spacing.sm },

  // Delivery timing
  deliveryRight: { flex: 1, alignItems: 'flex-end', paddingRight: spacing.sm },
  deliveryTimeRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs, marginTop: spacing.xs },
  deliveryTimeVal: { fontSize: fontSizes.sm, color: colors.textSecondary, fontFamily: 'Tajawal_400Regular', textAlign: 'right' },

  // Address row
  addressRow: {
    flexDirection: 'row', alignItems: 'center', gap: spacing.sm,
    backgroundColor: colors.white, borderRadius: radii.xl, padding: spacing.md, ...shadow.card,
  },
  addressIcon: { width: 44, height: 44, borderRadius: 22, backgroundColor: colors.surface, alignItems: 'center', justifyContent: 'center' },
  addressInfo: { flex: 1, alignItems: 'flex-end' },
  addressTitle: { fontSize: fontSizes.sm, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary, textAlign: 'right' },
  addressSub: { fontSize: fontSizes.xs, color: colors.textMuted, fontFamily: 'Tajawal_400Regular', textAlign: 'right', marginTop: 2 },

  footer: { backgroundColor: colors.white, paddingHorizontal: spacing.lg, paddingTop: spacing.md, borderTopWidth: 1, borderTopColor: colors.borderSoft },
  payBtn: { backgroundColor: colors.primary, borderRadius: radii.pill, paddingVertical: spacing.md + 4, alignItems: 'center' },
  payBtnTxt: { color: colors.white, fontSize: fontSizes.lg, fontFamily: 'Tajawal_700Bold' },
});
