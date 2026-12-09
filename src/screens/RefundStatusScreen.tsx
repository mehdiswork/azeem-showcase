import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView, Image,
} from 'react-native';
import Svg, { Path, Circle, Line, Rect } from 'react-native-svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, radii, spacing, fontSizes, shadow } from '../theme';
import { PLACES } from '../data/mock';
import type { RootStackScreenProps } from '../navigation/types';

const ChevRightSvg = ({ size = 20, color = colors.textPrimary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M9 18l6-6-6-6" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);
const HeadphoneSvg = ({ size = 20, color = colors.textSecondary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M3 18v-6a9 9 0 0 1 18 0v6" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3z" stroke={color} strokeWidth="1.8" />
    <Path d="M3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" stroke={color} strokeWidth="1.8" />
  </Svg>
);
const ChevDownSvg = ({ size = 16, color = colors.primary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M6 9l6 6 6-6" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);
const ChevUpSvg = ({ size = 16, color = colors.primary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M18 15l-6-6-6 6" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);
const PinSvg = ({ size = 13, color = colors.textMuted }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" stroke={color} strokeWidth="1.6" />
    <Circle cx="12" cy="10" r="3" stroke={color} strokeWidth="1.6" />
  </Svg>
);
const ApplePayLogoSvg = ({ width = 44, height = 22 }: { width?: number; height?: number }) => (
  <Svg width={width} height={height} viewBox="0 0 48 24" fill="none">
    <Rect width="48" height="24" rx="5" fill="#1A1A1A" />
    <Path d="M14.5 8.5c.6-.8.5-1.6.5-1.6s-.8.1-1.4.7c-.5.5-.6 1.3-.6 1.3s.8 0 1.5-.4z" fill="white" />
    <Path d="M14.4 9.2c-.8-.1-1.5.5-1.9.5-.4 0-1-.4-1.6-.4-1.6 0-3.2 1.4-3.2 3.8 0 1.5.6 3.1 1.3 4.1.6.9 1.2 1.6 2 1.6.8 0 1.1-.5 2.1-.5.9 0 1.2.5 2 .5.8 0 1.3-.7 1.9-1.5.5-.8.8-1.5.8-1.5s-1.7-.7-1.7-2.5c0-1.6 1.3-2.3 1.3-2.3s-.7-1.8-3-1.8z" fill="white" />
    <Path d="M24 7.5h-2v9h1.2v-3.2h1.5c1.5 0 2.5-.9 2.5-2.4 0-1.5-1-2.4-3.2-2.4zm.1 4.6H23.2V8.7h.9c1.2 0 1.8.5 1.8 1.7 0 1.1-.6 1.7-1.8 1.7z" fill="white" />
    <Path d="M30.1 16.6c.7 0 1.4-.3 1.8-.9v.8H33v-4.2c0-1.3-.9-2-2.4-2-1.4 0-2.4.7-2.5 1.9h1.2c.1-.6.6-.9 1.2-.9.8 0 1.2.4 1.2 1v.5l-1.6.1c-1.4.1-2.2.7-2.2 1.8 0 1.1.8 1.9 2.2 1.9zm.4-1c-.7 0-1.2-.3-1.2-1 0-.6.4-.9 1.3-.9l1.3-.1v.5c0 .9-.6 1.5-1.4 1.5z" fill="white" />
    <Path d="M35.5 20c1.2 0 1.8-.5 2.3-1.8L40 10.4h-1.3l-1.6 4.8-1.7-4.8H34l2.3 6-.1.4c-.2.7-.5.9-1.1.9h-.7v1h1.1z" fill="white" />
  </Svg>
);
const CheckCircleSvg = ({ size = 18, color = '#059669' }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M22 4L12 14.01l-3-3" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const TIMELINE_STEPS = [
  { label: '\u062a\u0645 \u0627\u0644\u0627\u0644\u063a\u0627\u0621', date: '12 \u062c\u0627\u0646\u0641\u064a 2025\u060c 10:00 \u0645\u0633\u0627\u0621\u0627', filled: true },
  { label: '\u062a\u0645 \u0625\u0631\u0633\u0627\u0644 \u0645\u0628\u0644\u063a \u0627\u0644\u0627\u0633\u062a\u0631\u062c\u0627\u0639', date: '12 \u062c\u0627\u0646\u0641\u064a 2025\u060c 10:00 \u0645\u0633\u0627\u0621\u0627', filled: false },
  { label: '\u0645\u0648\u0639\u062f \u0627\u0644\u0648\u0635\u0648\u0644 \u0627\u0644\u0645\u062a\u0648\u0642\u0639', date: '12 \u062c\u0627\u0646\u0641\u064a 2025\u060c 10:00 \u0645\u0633\u0627\u0621\u0627', filled: false },
];

export const RefundStatusScreen: React.FC<RootStackScreenProps<'RefundStatus'>> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [timelineOpen, setTimelineOpen] = useState(false);
  const place = PLACES[0];
  const imgSrc = typeof place.images[0] === 'number'
    ? place.images[0]
    : { uri: place.images[0] as string };

  return (
    <View style={[s.root, { paddingTop: insets.top }]}>
      {/* HEADER */}
      <View style={s.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={s.backBtn}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
          <ChevRightSvg size={22} />
        </TouchableOpacity>
        <View style={s.headerCenter}>
          <Text style={s.headerTitle}>\u062a\u0641\u0627\u0635\u064a\u0644 \u0627\u0644\u062d\u062c\u0632</Text>
          <Text style={s.headerSub} numberOfLines={1}>#TICK-1259  |  12 \u062c\u0627\u0646\u0641\u064a 2025 , 10:00 \u0645</Text>
        </View>
        <TouchableOpacity style={s.actionBtn}>
          <HeadphoneSvg size={19} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + 32 }}>

        {/* REFUND STATUS CARD */}
        <View style={[s.card, { marginTop: spacing.md }]}>
          <Text style={s.statusTitle}>\u062c\u0627\u0631\u064a \u0627\u0644\u0627\u0633\u062a\u0631\u062c\u0627\u0639 ...</Text>
          <Text style={s.statusSub}>
            \u0633\u064a\u062a\u0645 \u0627\u0633\u062a\u0631\u062c\u0627\u0639 \u0627\u0644\u0645\u0628\u0644\u063a \u0625\u0644\u0649 \u0648\u0633\u064a\u0644\u0629 \u0627\u0644\u062f\u0641\u0639 \u0627\u0644\u0623\u0635\u0644\u064a\u0629 \u062e\u0644\u0627\u0644 10 \u0623\u064a\u0627\u0645 \u0639\u0645\u0644.
          </Text>

          <TouchableOpacity style={s.toggleRow} onPress={() => setTimelineOpen(v => !v)} activeOpacity={0.7}>
            {timelineOpen ? <ChevUpSvg size={15} /> : <ChevDownSvg size={15} />}
            <Text style={s.toggleTxt}>{timelineOpen ? '\u0639\u0631\u0636 \u0623\u0642\u0644' : '\u062a\u0641\u0627\u0635\u064a\u0644'}</Text>
          </TouchableOpacity>

          {timelineOpen && (
            <View style={s.timeline}>
              {TIMELINE_STEPS.map((step, idx) => (
                <View key={idx} style={s.tlRow}>
                  <View style={s.tlRight}>
                    <Text style={[s.tlLabel, step.filled && { color: colors.destructive, fontFamily: 'Tajawal_700Bold' }]}>
                      {step.label}
                    </Text>
                    <Text style={s.tlDate}>{step.date}</Text>
                  </View>
                  <View style={s.tlIconCol}>
                    <View style={[s.tlDot, step.filled ? s.tlDotFilled : s.tlDotEmpty]} />
                    {idx < TIMELINE_STEPS.length - 1 && <View style={s.tlLine} />}
                  </View>
                </View>
              ))}
              <View style={s.thinDiv} />
              <View style={s.reasonRow}>
                <Text style={s.reasonVal}>\u0627\u0644\u0636\u064a\u0627\u0641\u0629 \u0623\u0644\u063a\u064a\u062a \u0648\u0645\u0627 \u0639\u0627\u062f \u0641\u064a \u062d\u0627\u062c\u0629 \u0644\u0644\u0645\u0643\u0627\u0646</Text>
                <Text style={s.reasonKey}>\u0633\u0628\u0628 \u0627\u0644\u0627\u0644\u063a\u0627\u0621</Text>
              </View>
            </View>
          )}
        </View>

        {/* REFUND AMOUNT + PAYMENT */}
        <View style={[s.card, { marginTop: spacing.sm }]}>
          <View style={s.amountRow}>
            <Text style={s.amountVal}>160 \u0631\u064a\u0627\u0644</Text>
            <Text style={s.amountKey}>\u0645\u0628\u0644\u063a \u0627\u0644\u0627\u0633\u062a\u0631\u062c\u0627\u0639</Text>
          </View>
          <View style={s.thinDiv} />
          <View style={s.amountRow}>
            <View style={s.payRight}>
              <ApplePayLogoSvg width={40} height={20} />
              <Text style={s.payRef}>@\u0645\u062d\u0645\u062f ****</Text>
            </View>
            <Text style={s.amountKey}>\u0637\u0631\u064a\u0642\u0629 \u0627\u0644\u062f\u0641\u0639</Text>
          </View>
        </View>

        {/* PLACE CARD with ملغى badge */}
        <View style={[s.card, { marginTop: spacing.sm }]}>
          <View style={s.placeRow}>
            <View style={s.placeInfo}>
              <View style={s.cancelledBadge}>
                <Text style={s.cancelledTxt}>\u0645\u0644\u063a\u0649</Text>
              </View>
              <Text style={s.placeName} numberOfLines={2}>{place.name}</Text>
              <View style={s.metaRow}>
                <PinSvg size={13} color={colors.textMuted} />
                <Text style={s.metaTxt}>\u0627\u0644\u0631\u064a\u0627\u0636 \u060c \u0627\u0644\u0633\u0639\u0648\u062f\u064a\u0629</Text>
              </View>
            </View>
            <Image source={imgSrc} style={s.placeImg} resizeMode="cover" />
          </View>
        </View>

        {/* PAYMENT DETAILS */}
        <View style={[s.card, { marginTop: spacing.sm }]}>
          <Text style={s.cardTitle}>\u062a\u0641\u0627\u0635\u064a\u0644 \u0627\u0644\u062f\u0641\u0639 \u0648 \u0627\u0644\u0627\u0633\u062a\u0631\u062f\u0627\u062f</Text>

          {/* Cancelled successfully */}
          <View style={s.statusRow}>
            <Text style={s.statusRowTxt}>\u062a\u0645 \u0627\u0644\u063a\u0627\u0621 \u0627\u0644\u062d\u062c\u0632 \u0628\u0646\u062c\u0627\u062d</Text>
            <CheckCircleSvg size={18} color="#059669" />
          </View>
          <View style={s.thinDiv} />

          <View style={s.priceRow}>
            <View style={s.priceLeft}>
              <Text style={s.priceVal}>40 \u0631\u064a\u0627\u0644</Text>
              <Text style={s.priceGreen}>\u0627\u0633\u062a\u0631\u062f\u0627\u062f 100% \u2192 40 \u0631\u064a\u0627\u0644</Text>
            </View>
            <Text style={s.priceLbl}>\u0627\u0644\u0636\u0631\u0627\u0626\u0628 \u0648\u0627\u0644\u0631\u0633\u0648\u0645</Text>
          </View>
          <View style={s.thickDiv} />

          <View style={s.priceRow}>
            <Text style={s.totalVal}>200 \u0631\u064a\u0627\u0644</Text>
            <Text style={s.totalLbl}>\u0625\u062c\u0645\u0627\u0644\u064a \u0645\u0628\u0644\u063a \u0627\u0644\u0627\u0633\u062a\u0631\u062f\u0627\u062f</Text>
          </View>
        </View>

        {/* CANCEL POLICY */}
        <View style={[s.card, { marginTop: spacing.sm }]}>
          <Text style={s.cardTitle}>\u0633\u064a\u0627\u0633\u0629 \u0627\u0644\u0627\u0644\u063a\u0627\u0621</Text>
          <Text style={s.policyTxt}>\u0627\u0633\u062a\u0631\u062c\u0627\u0639 \u0643\u0627\u0645\u0644 \u060c \u0633\u062a\u062d\u0635\u0644 \u0639\u0644\u0649 \u0643\u0627\u0645\u0644 \u0627\u0644\u0645\u0628\u0644\u063a \u0627\u0644\u0645\u062f\u0641\u0648\u0639.</Text>
          <TouchableOpacity hitSlop={8}><Text style={s.link}>\u062a\u0641\u0627\u0635\u064a\u0644</Text></TouchableOpacity>
        </View>

        {/* MANAGEMENT */}
        <View style={[s.card, { marginTop: spacing.sm }]}>
          <Text style={s.cardTitle}>\u0625\u062f\u0627\u0631\u0629 \u0627\u0644\u062d\u062c\u0632</Text>
          <TouchableOpacity style={s.mgmtRow} activeOpacity={0.7}>
            <ChevRightSvg size={16} color={colors.textMuted} />
            <Text style={s.mgmtTxt}>\u0627\u0644\u062d\u0635\u0648\u0644 \u0639\u0644\u0649 \u0627\u0644\u062f\u0639\u0645</Text>
            <View style={{ flex: 1 }} />
            <HeadphoneSvg size={20} color={colors.textSecondary} />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.surface },
  header: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: spacing.lg, paddingVertical: spacing.md,
    backgroundColor: colors.white,
    borderBottomWidth: 1, borderBottomColor: colors.border,
  },
  backBtn: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  headerCenter: { flex: 1, alignItems: 'center', paddingHorizontal: spacing.xs },
  headerTitle: { fontSize: fontSizes.lg, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary, textAlign: 'center' },
  headerSub: { fontSize: fontSizes.xs, color: colors.textMuted, marginTop: 2, textAlign: 'center' },
  actionBtn: { width: 34, height: 34, alignItems: 'center', justifyContent: 'center' },
  card: {
    backgroundColor: colors.white, marginHorizontal: spacing.lg,
    borderRadius: radii.lg, padding: spacing.lg, ...shadow.card,
  },
  cardTitle: {
    fontSize: fontSizes.md, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary,
    marginBottom: spacing.md, textAlign: 'right',
  },
  statusTitle: { fontSize: fontSizes.lg, fontFamily: 'Tajawal_800ExtraBold', color: colors.textPrimary, textAlign: 'right', marginBottom: spacing.xs },
  statusSub: { fontSize: fontSizes.sm, color: colors.textSecondary, textAlign: 'right', lineHeight: 20, marginBottom: spacing.md },
  toggleRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  toggleTxt: { fontSize: fontSizes.sm, color: colors.primary, fontFamily: 'Tajawal_700Bold', textDecorationLine: 'underline', textAlign: 'right' },
  timeline: { marginTop: spacing.md, gap: 0 },
  tlRow: { flexDirection: 'row', gap: spacing.md, marginBottom: spacing.sm },
  tlRight: { flex: 1, alignItems: 'flex-start', gap: 2 },
  tlLabel: { fontSize: fontSizes.sm, color: colors.textPrimary, textAlign: 'right' },
  tlDate: { fontSize: fontSizes.xs, color: colors.textMuted, textAlign: 'right' },
  tlIconCol: { width: 20, alignItems: 'center' },
  tlDot: { width: 12, height: 12, borderRadius: 6 },
  tlDotFilled: { backgroundColor: colors.destructive },
  tlDotEmpty: { borderWidth: 2, borderColor: colors.border, backgroundColor: colors.white },
  tlLine: { flex: 1, width: 2, backgroundColor: colors.border, marginTop: 2 },
  thinDiv: { height: 1, backgroundColor: colors.border, marginVertical: 4 },
  thickDiv: { height: 1.5, backgroundColor: colors.border, marginVertical: 4 },
  reasonRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: spacing.xs },
  reasonKey: { fontSize: fontSizes.xs, color: colors.textMuted, textAlign: 'right' },
  reasonVal: { fontSize: fontSizes.sm, color: colors.textSecondary, textAlign: 'right', flex: 1 },
  amountRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: spacing.xs },
  amountKey: { fontSize: fontSizes.sm, color: colors.textSecondary, textAlign: 'right' },
  amountVal: { fontSize: fontSizes.lg, fontFamily: 'Tajawal_800ExtraBold', color: colors.primary, textAlign: 'right' },
  payRight: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  payRef: { fontSize: fontSizes.sm, color: colors.textPrimary, textAlign: 'right' },
  placeRow: { flexDirection: 'row', gap: spacing.md },
  placeInfo: { flex: 1, alignItems: 'flex-start', gap: 6 },
  placeName: { fontSize: fontSizes.md, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary, textAlign: 'right' },
  placeImg: { width: 80, height: 80, borderRadius: radii.md },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  metaTxt: { fontSize: fontSizes.xs, color: colors.textMuted, textAlign: 'right' },
  cancelledBadge: { backgroundColor: '#FEE2E2', paddingHorizontal: spacing.sm, paddingVertical: 3, borderRadius: radii.pill, alignSelf: 'flex-start' },
  cancelledTxt: { fontSize: fontSizes.xs, color: colors.destructive, fontFamily: 'Tajawal_700Bold', textAlign: 'center' },
  statusRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-start', gap: spacing.sm, paddingVertical: spacing.xs },
  statusRowTxt: { fontSize: fontSizes.sm, color: '#059669', fontFamily: 'Tajawal_700Bold', textAlign: 'right' },
  priceRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: spacing.sm },
  priceLeft: { alignItems: 'flex-start', gap: 2 },
  priceVal: { fontSize: fontSizes.sm, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary, textAlign: 'right' },
  priceGreen: { fontSize: fontSizes.xs, color: '#059669', textAlign: 'right' },
  priceLbl: { fontSize: fontSizes.sm, color: colors.textSecondary, textAlign: 'right' },
  totalVal: { fontSize: fontSizes.lg, fontFamily: 'Tajawal_800ExtraBold', color: colors.primary, textAlign: 'right' },
  totalLbl: { fontSize: fontSizes.sm, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary, textAlign: 'right' },
  policyTxt: { fontSize: fontSizes.sm, color: colors.textSecondary, textAlign: 'right', lineHeight: 22, marginBottom: spacing.xs },
  link: { fontSize: fontSizes.sm, color: colors.primary, textDecorationLine: 'underline', textAlign: 'right' },
  mgmtRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, paddingVertical: spacing.sm + 2 },
  mgmtTxt: { fontSize: fontSizes.md, color: colors.textPrimary, fontFamily: 'Tajawal_500Medium', textAlign: 'right' },
});
