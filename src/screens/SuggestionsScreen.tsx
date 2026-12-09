import React, { useState } from 'react';
import {
  View, Text, StyleSheet, FlatList, TouchableOpacity, Image, Dimensions, StatusBar,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path, Circle, Rect } from 'react-native-svg';
import { colors, radii, spacing, fontSizes, shadow } from '../theme';
import type { RootStackScreenProps } from '../navigation/types';

const { width: SW } = Dimensions.get('window');
const CARD_H = Math.round(SW * 0.58);

// ── Icons ─────────────────────────────────────────────────────────────────

const ChevRightSvg = () => (
  <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
    <Path d="M9 6l6 6-6 6" stroke={colors.textSecondary} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const PinSvg = () => (
  <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
    <Path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" fill={colors.primary} />
    <Circle cx="12" cy="9" r="2.5" fill={colors.white} />
  </Svg>
);

const ChevDownSvg = () => (
  <Svg width={12} height={12} viewBox="0 0 24 24" fill="none">
    <Path d="M6 9l6 6 6-6" stroke={colors.primary} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const CalendarSvg = () => (
  <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
    <Rect x="3" y="4" width="18" height="18" rx="2" stroke={colors.primary} strokeWidth={1.6} />
    <Path d="M16 2v4M8 2v4M3 10h18" stroke={colors.primary} strokeWidth={1.6} strokeLinecap="round" />
  </Svg>
);

const FilterSvg = () => (
  <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
    <Path d="M4 6h16M7 12h10M10 18h4" stroke={colors.textSecondary} strokeWidth={1.8} strokeLinecap="round" />
  </Svg>
);

const SortSvg = () => (
  <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
    <Path d="M3 6h18M7 12h10M11 18h2" stroke={colors.textSecondary} strokeWidth={1.8} strokeLinecap="round" />
  </Svg>
);

// ── Data ──────────────────────────────────────────────────────────────────

const VENUES = [
  { id: 'v1', name: '\u0642\u0627\u0639\u0629 \u0623\u0646\u064a\u0642\u0629 \u0644\u0644\u0645\u0646\u0627\u0633\u0628\u0627\u062a \u0627\u0644\u062e\u0627\u0635\u0629 \u0648\u0633\u0637 \u0627\u0644\u0645\u062f\u064a\u0646\u0629', price: 80, images: [require('../../assets/showcase-illustration.png'), require('../../assets/showcase-illustration.png'), require('../../assets/showcase-illustration.png')] },
  { id: 'v2', name: 'Lumina Hospitality', price: 120, images: [require('../../assets/showcase-illustration.png'), require('../../assets/showcase-illustration.png'), require('../../assets/showcase-illustration.png')] },
  { id: 'v3', name: 'SADU Hospitality', price: 95, images: [require('../../assets/showcase-illustration.png'), require('../../assets/showcase-illustration.png'), require('../../assets/showcase-illustration.png')] },
  { id: 'v4', name: 'Aurora Hospitality', price: 110, images: [require('../../assets/showcase-illustration.png'), require('../../assets/showcase-illustration.png'), require('../../assets/showcase-illustration.png')] },
];

// ── Venue Card ─────────────────────────────────────────────────────────────

const VenueCard: React.FC<{ item: typeof VENUES[0]; onPress: () => void }> = ({ item, onPress }) => {
  const [imgIdx, setImgIdx] = React.useState(0);
  return (
    <TouchableOpacity style={vc.card} activeOpacity={0.88} onPress={onPress}>
      <View style={vc.imgWrap}>
        <Image source={item.images[imgIdx]} style={vc.img} resizeMode="cover" />
        <View style={vc.dots}>
          {item.images.map((_, i) => (
            <TouchableOpacity key={i} onPress={() => setImgIdx(i)} style={[vc.dot, i === imgIdx && vc.dotActive]} />
          ))}
        </View>
      </View>
      <View style={vc.info}>
        <Text style={vc.name} numberOfLines={2}>{item.name}</Text>
        <Text style={vc.price}>
          {'\u20aa\u00a0'}{item.price} / {'\u0627\u0644\u064a\u0648\u0645'}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const vc = StyleSheet.create({
  card: { backgroundColor: colors.white, borderRadius: radii.xl, overflow: 'hidden', marginBottom: spacing.md, ...shadow.card },
  imgWrap: { position: 'relative', height: CARD_H },
  img: { width: '100%', height: '100%' },
  dots: { position: 'absolute', bottom: spacing.sm, left: 0, right: 0, flexDirection: 'row', justifyContent: 'center', gap: 5 },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: 'rgba(255,255,255,0.5)' },
  dotActive: { backgroundColor: colors.white, width: 18 },
  info: { paddingHorizontal: spacing.lg, paddingVertical: spacing.md, alignItems: 'flex-end' },
  name: { fontSize: fontSizes.lg, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary, textAlign: 'right' },
  price: { fontSize: fontSizes.md, color: colors.primary, fontFamily: 'Tajawal_700Bold', marginTop: 4, textAlign: 'right' },
});

// ── Screen ─────────────────────────────────────────────────────────────────

export const SuggestionsScreen: React.FC<RootStackScreenProps<'Suggestions'>> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const today = '12 \u062f\u064a\u0633\u0645\u0628\u0631 2025';

  return (
    <View style={[s.root, { paddingTop: insets.top }]}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.white} />

      {/* Top bar */}
      <View style={s.topBar}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={s.backBtn} activeOpacity={0.75}>
          <ChevRightSvg />
        </TouchableOpacity>
        <View style={s.dividerV} />
        <TouchableOpacity style={s.locationBtn} activeOpacity={0.8}>
          <PinSvg />
          <Text style={s.locMuted}> {'\u0645\u0643\u0627\u0646 \u0627\u0644\u0636\u064a\u0627\u0641\u0629 \u061f'}  </Text>
          <Text style={s.locCity}>{'\u0627\u0644\u0631\u064a\u0627\u0636'}</Text>
          <ChevDownSvg />
        </TouchableOpacity>
      </View>

      {/* Date bar */}
      <View style={s.dateBar}>
        <CalendarSvg />
        <Text style={s.dateText}>{today}</Text>
        <View style={s.dateDivider} />
        <Text style={s.todayLabel}>{'\u0627\u0644\u064a\u0648\u0645 \u061f'}</Text>
      </View>

      {/* Drag handle */}
      <View style={s.handleWrap}>
        <View style={s.handle} />
      </View>

      {/* Section header */}
      <View style={s.sectionHeader}>
        <View style={s.filterBtns}>
          <TouchableOpacity style={s.filterBtn} activeOpacity={0.8}>
            <SortSvg />
          </TouchableOpacity>
          <TouchableOpacity style={s.filterBtnLabel} activeOpacity={0.8}>
            <FilterSvg />
            <Text style={s.filterTxt}>{'\u0641\u0644\u0627\u062a\u0631'}</Text>
          </TouchableOpacity>
        </View>
        <Text style={s.sectionTitle}>{'\u0623\u0631\u0643\u0627\u0646 \u0636\u064a\u0627\u0641\u0629 \u0645\u062a\u0648\u0641\u0631\u0629'}</Text>
      </View>

      {/* List */}
      <FlatList
        data={VENUES}
        keyExtractor={v => v.id}
        contentContainerStyle={{ paddingHorizontal: spacing.lg, paddingTop: spacing.sm, paddingBottom: insets.bottom + 20 }}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <VenueCard item={item} onPress={() => navigation.navigate('ProductDetail', { id: item.id })} />
        )}
      />
    </View>
  );
};

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.white },
  topBar: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: spacing.lg, paddingVertical: spacing.sm, borderBottomWidth: 1, borderBottomColor: colors.borderSoft },
  backBtn: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  dividerV: { width: 1, height: 20, backgroundColor: colors.borderSoft, marginHorizontal: spacing.sm },
  locationBtn: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  locMuted: { fontSize: fontSizes.sm, color: colors.textSecondary, fontFamily: 'Tajawal_500Medium' },
  locCity: { fontSize: fontSizes.md, fontFamily: 'Tajawal_700Bold', color: colors.primary, marginRight: 4 },

  dateBar: {
    flexDirection: 'row', alignItems: 'center', gap: spacing.xs,
    marginHorizontal: spacing.lg, marginVertical: spacing.sm,
    backgroundColor: colors.surface, borderRadius: radii.lg,
    paddingHorizontal: spacing.md, paddingVertical: spacing.sm + 2,
    borderWidth: 1, borderColor: colors.border,
  },
  dateText: { fontSize: fontSizes.sm, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary, flex: 1, textAlign: 'center' },
  dateDivider: { width: 1, height: 16, backgroundColor: colors.border },
  todayLabel: { fontSize: fontSizes.sm, color: colors.textMuted, fontFamily: 'Tajawal_500Medium', textAlign: 'right' },

  handleWrap: { alignItems: 'center', paddingVertical: spacing.sm },
  handle: { width: 36, height: 4, borderRadius: 2, backgroundColor: colors.border },

  sectionHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: spacing.lg, paddingVertical: spacing.sm, borderBottomWidth: 1, borderBottomColor: colors.borderSoft },
  sectionTitle: { fontSize: fontSizes.xl, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary },
  filterBtns: { flexDirection: 'row', gap: spacing.xs },
  filterBtn: { width: 38, height: 38, borderRadius: radii.md, borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center' },
  filterBtnLabel: { flexDirection: 'row', alignItems: 'center', gap: 6, borderWidth: 1, borderColor: colors.border, borderRadius: radii.md, paddingHorizontal: spacing.md, height: 38 },
  filterTxt: { fontSize: fontSizes.sm, color: colors.textSecondary, fontFamily: 'Tajawal_500Medium' },
});
