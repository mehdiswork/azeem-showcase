import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, StatusBar,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path, Circle, Rect } from 'react-native-svg';
import { colors, radii, spacing, fontSizes } from '../theme';
import type { RootStackScreenProps } from '../navigation/types';

// ── Icons ─────────────────────────────────────────────────────────────────

const ChevRightSvg = () => (
  <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
    <Path d="M9 6l6 6-6 6" stroke={colors.primary} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const ChevUpSvg = () => (
  <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
    <Path d="M18 15l-6-6-6 6" stroke={colors.primary} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const ChevDownSvg2 = () => (
  <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
    <Path d="M6 9l6 6 6-6" stroke={colors.primary} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const CalendarSvg = () => (
  <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
    <Rect x="3" y="4" width="18" height="18" rx="2" stroke={colors.primary} strokeWidth={1.6} />
    <Path d="M16 2v4M8 2v4M3 10h18" stroke={colors.primary} strokeWidth={1.6} strokeLinecap="round" />
  </Svg>
);

const ShareSvg = () => (
  <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
    <Path d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8M16 6l-4-4-4 4M12 2v13" stroke={colors.white} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

// ── Data ──────────────────────────────────────────────────────────────────

const ITEMS = [
  { id: 'chairs', label: '\u0643\u0631\u0627\u0633\u064a', qty: 10, unitPrice: 40 },
  { id: 'tables', label: '\u0637\u0627\u0648\u0644\u0627\u062a', qty: 1, unitPrice: 40 },
  { id: 'lighting', label: '\u0627\u0636\u0627\u0621\u0629', qty: 14, unitPrice: 40 },
  { id: 'stands', label: '\u0633\u062a\u0627\u0646\u062f\u0627\u062a', qty: 2, unitPrice: 40 },
  { id: 'backgrounds', label: '\u062e\u0644\u0641\u064a\u0627\u062a', qty: 1, unitPrice: 40 },
  { id: 'carts', label: '\u0639\u0631\u0628\u0627\u062a', qty: 3, unitPrice: 40 },
  { id: 'balloons', label: '\u0628\u0627\u0644\u0648\u0646\u0627\u062a', qty: 20, unitPrice: 40 },
  { id: 'vases', label: '\u0641\u0627\u0632\u0627\u062a', qty: 4, unitPrice: 40 },
];

const itemsTotal = ITEMS.reduce((s, i) => s + i.unitPrice * i.qty, 0);
const daily = 80;
const days = 2;
const dailyCost = daily * days;
const grandTotal = 200;

// ── Screen ─────────────────────────────────────────────────────────────────

export const PriceDetailsScreen: React.FC<RootStackScreenProps<'PriceDetails'>> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [expanded, setExpanded] = useState(true);

  return (
    <View style={[s.root]}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

      {/* Hero */}
      <View style={[s.heroWrap, { paddingTop: insets.top }]}>
        <Image source={require('../../assets/showcase-illustration.png')} style={s.heroImg} resizeMode="cover" />
        <View style={s.heroOverlay} />
        <View style={[s.heroActions, { top: insets.top + spacing.sm }]}>
          <TouchableOpacity style={s.heroBtn} onPress={() => navigation.goBack()} activeOpacity={0.8}>
            <ShareSvg />
          </TouchableOpacity>
          <TouchableOpacity style={s.heroBtn} onPress={() => navigation.goBack()} activeOpacity={0.8}>
            <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
              <Path d="M9 6l6 6-6 6" stroke={colors.white} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
            </Svg>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView style={s.content} contentContainerStyle={{ paddingHorizontal: spacing.lg, paddingBottom: insets.bottom + 100 }} showsVerticalScrollIndicator={false}>
        {/* Back */}
        <TouchableOpacity style={s.backRow} onPress={() => navigation.goBack()} activeOpacity={0.75}>
          <ChevRightSvg />
          <Text style={s.backTxt}>{'\u0631\u062c\u0648\u0639'}</Text>
        </TouchableOpacity>

        {/* Date */}
        <Text style={s.sectionTitle}>{'\u0627\u0644\u062a\u0627\u0631\u064a\u062e'}</Text>
        <View style={s.dateRow}>
          <TouchableOpacity style={s.editBtn} activeOpacity={0.8}>
            <CalendarSvg />
            <Text style={s.editTxt}>{'\u062a\u0639\u062f\u064a\u0644'}</Text>
          </TouchableOpacity>
          <Text style={s.dateVal}>12 - 13 {'\u062f\u064a\u0633\u0645\u0628\u0631'}</Text>
        </View>

        <View style={s.divider} />

        {/* Price Details */}
        <Text style={s.sectionTitle}>{'\u062a\u0641\u0627\u0635\u064a\u0644 \u0627\u0644\u0633\u0639\u0631'}</Text>

        {/* Facilities Total */}
        <View style={s.breakRow}>
          <Text style={s.breakAmt}>{'\u20aa\u00a0'}{itemsTotal}</Text>
          <Text style={s.breakLabel}>{'\u0645\u062c\u0645\u0648\u0639 \u0627\u0644\u0645\u0631\u0627\u0641\u0642'}</Text>
        </View>

        {/* Item rows */}
        {ITEMS.map(item => (
          <View key={item.id} style={s.itemRow}>
            <Text style={s.itemAmt}>{'\u20aa\u00a0'}{item.unitPrice * item.qty}</Text>
            <View style={s.itemRight}>
              <Text style={s.itemQty}>{item.qty}x {'\u20aa\u00a0'}{item.unitPrice}</Text>
              <Text style={s.itemLabel}>{item.label}</Text>
            </View>
          </View>
        ))}

        {/* Toggle link */}
        <TouchableOpacity style={s.toggleRow} onPress={() => setExpanded(!expanded)} activeOpacity={0.75}>
          {expanded ? <ChevUpSvg /> : <ChevDownSvg2 />}
          <Text style={s.toggleTxt}>{expanded ? '\u0639\u0631\u0636 \u0623\u0642\u0644' : '\u0639\u0631\u0636 \u0627\u0644\u0643\u0644'}</Text>
        </TouchableOpacity>

        {/* Daily rate */}
        <View style={s.breakRow}>
          <Text style={s.breakAmt}>{'\u20aa\u00a0'}{dailyCost}</Text>
          <Text style={s.breakLabel}>{'\u20aa\u00a0'}{daily} \u00d7 {'\u064a\u0648\u0645\u064a\u0646'}</Text>
        </View>

        <View style={s.divider} />

        {/* Total */}
        <View style={s.breakRow}>
          <Text style={[s.breakAmt, s.totalAmt]}>{'\u20aa\u00a0'}{grandTotal}</Text>
          <Text style={[s.breakLabel, s.totalLabel]}>{'\u0627\u0644\u0645\u062c\u0645\u0648\u0639'}</Text>
        </View>
      </ScrollView>

      {/* Book button */}
      <View style={[s.footer, { paddingBottom: Math.max(insets.bottom, spacing.md) }]}>
        <TouchableOpacity style={s.bookBtn} activeOpacity={0.85} onPress={() => navigation.navigate('BookingReview')}>
          <Text style={s.bookBtnTxt}>{'\u062d\u062c\u0632 \u0627\u0644\u0631\u0643\u0646'}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.white },
  heroWrap: { height: 200, position: 'relative' },
  heroImg: { width: '100%', height: '100%', position: 'absolute' },
  heroOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.2)' },
  heroActions: { position: 'absolute', left: spacing.lg, right: spacing.lg, flexDirection: 'row', justifyContent: 'space-between' },
  heroBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(0,0,0,0.35)', alignItems: 'center', justifyContent: 'center' },

  content: { flex: 1, backgroundColor: colors.white, borderTopLeftRadius: radii.xl, borderTopRightRadius: radii.xl, marginTop: -16 },
  backRow: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingTop: spacing.lg, paddingBottom: spacing.sm },
  backTxt: { fontSize: fontSizes.sm, color: colors.primary, fontFamily: 'Tajawal_700Bold' },

  sectionTitle: { fontSize: fontSizes.xl, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary, textAlign: 'right', marginBottom: spacing.sm, marginTop: spacing.sm },
  dateRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.md },
  editBtn: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: colors.surface, borderRadius: radii.md, paddingHorizontal: spacing.md, paddingVertical: spacing.sm, borderWidth: 1, borderColor: colors.border },
  editTxt: { fontSize: fontSizes.sm, color: colors.primary, fontFamily: 'Tajawal_700Bold' },
  dateVal: { fontSize: fontSizes.md, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary, textAlign: 'right' },

  divider: { height: 1, backgroundColor: colors.borderSoft, marginVertical: spacing.md },

  breakRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.xs },
  breakLabel: { fontSize: fontSizes.sm, color: colors.textSecondary, fontFamily: 'Tajawal_400Regular', textAlign: 'right' },
  breakAmt: { fontSize: fontSizes.sm, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary },
  totalLabel: { fontSize: fontSizes.lg, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary },
  totalAmt: { fontSize: fontSizes.xl, fontFamily: 'Tajawal_800ExtraBold', color: colors.primary },

  itemRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: spacing.xs + 2 },
  itemRight: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  itemLabel: { fontSize: fontSizes.sm, color: colors.textSecondary, fontFamily: 'Tajawal_500Medium', textAlign: 'right' },
  itemQty: { fontSize: fontSizes.xs, color: colors.textMuted, fontFamily: 'Tajawal_400Regular' },
  itemAmt: { fontSize: fontSizes.sm, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary },

  toggleRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: spacing.md, marginTop: spacing.xs },
  toggleTxt: { fontSize: fontSizes.sm, color: colors.primary, fontFamily: 'Tajawal_700Bold' },

  footer: { backgroundColor: colors.white, paddingHorizontal: spacing.lg, paddingTop: spacing.md, borderTopWidth: 1, borderTopColor: colors.borderSoft },
  bookBtn: { backgroundColor: colors.primary, borderRadius: radii.pill, paddingVertical: spacing.md + 4, alignItems: 'center' },
  bookBtnTxt: { color: '#fff', fontSize: fontSizes.lg, fontFamily: 'Tajawal_700Bold' },
});
