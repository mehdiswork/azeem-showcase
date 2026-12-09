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
const XSvg = ({ size = 18, color = colors.textMuted }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Line x1="18" y1="6" x2="6" y2="18" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
    <Line x1="6" y1="6" x2="18" y2="18" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
  </Svg>
);
const PinSvg = ({ size = 13, color = colors.textMuted }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" stroke={color} strokeWidth="1.6" />
    <Circle cx="12" cy="10" r="3" stroke={color} strokeWidth="1.6" />
  </Svg>
);
const CalendarSvg = ({ size = 13, color = colors.textMuted }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Rect x="3" y="4" width="18" height="18" rx="2" stroke={color} strokeWidth="1.6" />
    <Line x1="3" y1="9" x2="21" y2="9" stroke={color} strokeWidth="1.6" />
    <Line x1="8" y1="2" x2="8" y2="6" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
    <Line x1="16" y1="2" x2="16" y2="6" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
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

export const CancelConfirmScreen: React.FC<RootStackScreenProps<'CancelConfirm'>> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [refundOpen, setRefundOpen] = useState(true);
  const place = PLACES[0];
  const imgSrc = typeof place.images[0] === 'number'
    ? place.images[0]
    : { uri: place.images[0] as string };

  const handleConfirm = () => {
    navigation.navigate('RefundStatus');
  };

  return (
    <View style={[s.root, { paddingTop: insets.top }]}>
      {/* HEADER */}
      <View style={s.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={s.backBtn}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
          <ChevRightSvg size={22} />
        </TouchableOpacity>
        <Text style={s.headerTitle}>\u062a\u0623\u0643\u064a\u062f \u0627\u0644\u063a\u0627\u0621 \u0627\u0644\u062d\u062c\u0632</Text>
        <TouchableOpacity onPress={() => navigation.goBack()} style={s.closeBtn}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
          <XSvg size={18} color={colors.textMuted} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + 100 }}>

        {/* PLACE CARD */}
        <View style={[s.card, { marginTop: spacing.md }]}>
          <View style={s.placeRow}>
            <View style={s.placeInfo}>
              <Text style={s.placeName} numberOfLines={2}>{place.name}</Text>
              <View style={s.metaRow}>
                <PinSvg size={13} color={colors.textMuted} />
                <Text style={s.metaTxt}>\u0627\u0644\u0631\u064a\u0627\u0636 \u060c \u0627\u0644\u0633\u0639\u0648\u062f\u064a\u0629</Text>
              </View>
              <View style={s.metaRow}>
                <CalendarSvg size={13} color={colors.textMuted} />
                <Text style={s.metaTxt}>13 - 14 \u062c\u0627\u0646\u0641\u064a 2025</Text>
              </View>
            </View>
            <Image source={imgSrc} style={s.placeImg} resizeMode="cover" />
          </View>
        </View>

        {/* CANCEL POLICY */}
        <View style={[s.card, { marginTop: spacing.sm }]}>
          <Text style={s.sectionTitle}>\u0633\u064a\u0627\u0633\u0629 \u0627\u0644\u0627\u0644\u063a\u0627\u0621</Text>
          <Text style={s.policyTxt}>\u0627\u0633\u062a\u0631\u062c\u0627\u0639 \u0643\u0627\u0645\u0644 \u060c \u0633\u062a\u062d\u0635\u0644 \u0639\u0644\u0649 \u0643\u0627\u0645\u0644 \u0627\u0644\u0645\u0628\u0644\u063a \u0627\u0644\u0645\u062f\u0641\u0648\u0639.</Text>
          <TouchableOpacity hitSlop={8}>
            <Text style={s.link}>\u062a\u0641\u0627\u0635\u064a\u0644</Text>
          </TouchableOpacity>
        </View>

        {/* REFUND DETAILS */}
        <View style={[s.card, { marginTop: spacing.sm }]}>
          <TouchableOpacity style={s.sectionHeader} onPress={() => setRefundOpen(v => !v)} activeOpacity={0.7}>
            {refundOpen ? <ChevUpSvg size={18} /> : <ChevDownSvg size={18} />}
            <Text style={s.sectionTitle}>\u062a\u0641\u0627\u0635\u064a\u0644 \u0627\u0644\u0627\u0633\u062a\u0631\u062c\u0627\u0639</Text>
          </TouchableOpacity>

          {refundOpen && (
            <View style={{ marginTop: spacing.sm }}>
              {/* Row: 80 x يومين */}
              <View style={s.refundRow}>
                <View style={s.refundLeft}>
                  <Text style={s.refundSubtitle}>160 \u0631\u064a\u0627\u0644</Text>
                  <Text style={s.refundBadge}>\u0627\u0633\u062a\u0631\u062f\u0627\u062f 100%</Text>
                </View>
                <Text style={s.refundRight}>80 \u0631\u064a\u0627\u0644 \u00d7 \u064a\u0648\u0645\u064a\u0646</Text>
              </View>

              <View style={s.thinDiv} />

              {/* Row: taxes */}
              <View style={s.refundRow}>
                <View style={s.refundLeft}>
                  <Text style={s.refundSubtitle}>40 \u0631\u064a\u0627\u0644</Text>
                  <Text style={s.refundBadge}>\u0627\u0633\u062a\u0631\u062f\u0627\u062f 100%</Text>
                </View>
                <Text style={s.refundRight}>\u0627\u0644\u0636\u0631\u0627\u0626\u0628 \u0648\u0627\u0644\u0631\u0633\u0648\u0645</Text>
              </View>

              <View style={s.thickDiv} />

              {/* Total */}
              <View style={s.refundRow}>
                <Text style={s.refundTotal}>200 \u0631\u064a\u0627\u0644</Text>
                <Text style={s.refundTotalLabel}>\u0625\u062c\u0645\u0627\u0644\u064a \u0645\u0628\u0644\u063a \u0627\u0644\u0627\u0633\u062a\u0631\u062f\u0627\u062f</Text>
              </View>
            </View>
          )}
        </View>

        {/* NOTE */}
        <View style={[s.noteCard, { marginHorizontal: spacing.lg, marginTop: spacing.sm }]}>
          <Text style={s.noteTxt}>
            \u0633\u064a\u062a\u0645 \u0627\u0644\u063a\u0627\u0621 \u0627\u0644\u062d\u062c\u0632 \u0641\u0648\u0631\u0627\u064b. \u0648\u0633\u064a\u062a\u0645 \u0627\u0633\u062a\u0631\u062c\u0627\u0639 \u0627\u0644\u0645\u0628\u0644\u063a \u0625\u0644\u0649 \u0648\u0633\u064a\u0644\u0629 \u0627\u0644\u062f\u0641\u0639 \u0627\u0644\u0623\u0635\u0644\u064a\u0629 \u062e\u0644\u0627\u0644 8- 10 \u0623\u064a\u0627\u0645 \u0639\u0645\u0644.
          </Text>
        </View>
      </ScrollView>

      {/* CTA */}
      <View style={[s.footer, { paddingBottom: Math.max(insets.bottom, spacing.lg) }]}>
        <TouchableOpacity style={s.cta} activeOpacity={0.8} onPress={handleConfirm}>
          <Text style={s.ctaTxt}>\u062a\u0623\u0643\u064a\u062f \u0627\u0644\u0625\u0644\u063a\u0627\u0621</Text>
        </TouchableOpacity>
      </View>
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
  closeBtn: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center',
    backgroundColor: colors.surface, borderRadius: 18 },
  headerTitle: {
    flex: 1, textAlign: 'center',
    fontSize: fontSizes.lg, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary,
  },
  card: {
    backgroundColor: colors.white, marginHorizontal: spacing.lg,
    borderRadius: radii.lg, padding: spacing.lg, ...shadow.card,
  },
  placeRow: { flexDirection: 'row', gap: spacing.md },
  placeInfo: { flex: 1, alignItems: 'flex-start', gap: 6 },
  placeName: { fontSize: fontSizes.md, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary, textAlign: 'right' },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  metaTxt: { fontSize: fontSizes.xs, color: colors.textMuted, textAlign: 'right' },
  placeImg: { width: 80, height: 80, borderRadius: radii.md },
  sectionTitle: {
    fontSize: fontSizes.md, fontFamily: 'Tajawal_700Bold',
    color: colors.textPrimary, textAlign: 'right', marginBottom: spacing.sm,
  },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  policyTxt: {
    fontSize: fontSizes.sm, color: colors.textSecondary,
    textAlign: 'right', lineHeight: 22, marginBottom: spacing.xs,
  },
  link: { fontSize: fontSizes.sm, color: colors.primary, textDecorationLine: 'underline', textAlign: 'right' },
  refundRow: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingVertical: spacing.sm,
  },
  refundLeft: { alignItems: 'flex-start', gap: 3 },
  refundSubtitle: { fontSize: fontSizes.sm, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary, textAlign: 'right' },
  refundBadge: { fontSize: fontSizes.xs, color: '#059669', fontFamily: 'Tajawal_700Bold', textAlign: 'right' },
  refundRight: { fontSize: fontSizes.sm, color: colors.textSecondary, textAlign: 'right' },
  refundTotal: { fontSize: fontSizes.lg, fontFamily: 'Tajawal_800ExtraBold', color: colors.primary, textAlign: 'right' },
  refundTotalLabel: { fontSize: fontSizes.sm, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary, textAlign: 'right' },
  thinDiv: { height: 1, backgroundColor: colors.border, marginVertical: 2 },
  thickDiv: { height: 1.5, backgroundColor: colors.border, marginVertical: 4 },
  noteCard: {
    backgroundColor: '#FEF3C7', borderRadius: radii.md,
    padding: spacing.md,
  },
  noteTxt: { fontSize: fontSizes.sm, color: '#92400E', textAlign: 'right', lineHeight: 22 },
  footer: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    backgroundColor: colors.white,
    paddingHorizontal: spacing.lg, paddingTop: spacing.md,
    borderTopWidth: 1, borderTopColor: colors.border,
  },
  cta: {
    backgroundColor: colors.destructive,
    paddingVertical: spacing.md + 2,
    borderRadius: radii.lg, alignItems: 'center',
  },
  ctaTxt: { fontSize: fontSizes.md, fontFamily: 'Tajawal_700Bold', color: colors.white },
});
