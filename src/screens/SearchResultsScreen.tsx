import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, FlatList,
  Image, Dimensions, StatusBar,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path, Circle, Rect } from 'react-native-svg';
import { colors, radii, spacing, fontSizes, shadow } from '../theme';
import { PLACES } from '../data/mock';
import { SortFilterModal } from '../components/SortFilterModal';
import type { RootStackScreenProps } from '../navigation/types';

const { width: SW } = Dimensions.get('window');
const CARD_W = (SW - spacing.lg * 2 - spacing.sm) / 2;

// ── SVG Icons ─────────────────────────────────────────────────────────────

const BackSvg = () => (
  <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
    <Path d="M15 18l-6-6 6-6" stroke={colors.textPrimary} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const SearchSvg = () => (
  <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
    <Circle cx="11" cy="11" r="7" stroke={colors.textMuted} strokeWidth={1.8} />
    <Path d="M16.5 16.5L21 21" stroke={colors.textMuted} strokeWidth={1.8} strokeLinecap="round" />
  </Svg>
);

const FilterSvg = () => (
  <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
    <Path d="M22 3H2l8 9.46V19l4 2v-8.54L22 3z" stroke={colors.primary} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const HeartOutSvg = () => (
  <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
    <Path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" stroke={colors.white} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const StarSvg = () => (
  <Svg width={11} height={11} viewBox="0 0 24 24" fill={colors.accent}>
    <Path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </Svg>
);

// ── Category Tabs ─────────────────────────────────────────────────────────

const TABS = [
  { id: 'venues', label: 'أماكن المناسبات' },
  { id: 'buffet', label: 'بوفيهات' },
  { id: 'food_truck', label: 'فوود تراك' },
];

// ── Venue Card ─────────────────────────────────────────────────────────────

interface VenueCardItem {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  image: any;
  rating: number;
  favorited: boolean;
}

const VENUE_CARDS: VenueCardItem[] = [
  { id: 'v1', name: 'Aurora Hospitality', subtitle: 'قاعة أثيرة للمناسبات الخاصة وسط المدينة', price: 80, image: require('../../assets/showcase-illustration.png'), rating: 4.8, favorited: false },
  { id: 'v2', name: 'Lumina Hospitality', subtitle: 'قاعة فاخرة مع إطلالة على المدينة', price: 120, image: require('../../assets/showcase-illustration.png'), rating: 4.6, favorited: true },
  { id: 'v3', name: 'Sadu Hospitality', subtitle: 'ركن ضيافة عربي بلمسة عصرية', price: 95, image: require('../../assets/showcase-illustration.png'), rating: 4.7, favorited: false },
  { id: 'v4', name: 'Petra Hospitality', subtitle: 'قاعة للمناسبات العائلية والحفلات', price: 70, image: require('../../assets/showcase-illustration.png'), rating: 4.5, favorited: false },
];

const VenueCard: React.FC<{
  item: VenueCardItem;
  onPress: () => void;
}> = ({ item, onPress }) => {
  const [fav, setFav] = useState(item.favorited);
  return (
    <TouchableOpacity style={vc.card} activeOpacity={0.88} onPress={onPress}>
      <View style={vc.imgWrap}>
        <Image source={item.image} style={vc.img} resizeMode="cover" />
        <TouchableOpacity style={vc.heartBtn} onPress={() => setFav(v => !v)}>
          <HeartOutSvg />
        </TouchableOpacity>
      </View>
      <View style={vc.info}>
        <Text style={vc.name} numberOfLines={1}>{item.name}</Text>
        <Text style={vc.sub} numberOfLines={2}>{item.subtitle}</Text>
        <View style={vc.row}>
          <Text style={vc.price}>{item.price} ر / اليوم</Text>
          <View style={vc.ratingRow}>
            <StarSvg />
            <Text style={vc.rating}> {item.rating}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const vc = StyleSheet.create({
  card: {
    width: CARD_W,
    backgroundColor: colors.white,
    borderRadius: radii.lg,
    overflow: 'hidden',
    ...shadow.card,
  },
  imgWrap: { width: '100%', height: 140, position: 'relative' },
  img: { width: '100%', height: '100%' },
  heartBtn: {
    position: 'absolute',
    top: spacing.xs,
    left: spacing.xs,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: 'rgba(0,0,0,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  info: { padding: spacing.sm, alignItems: 'flex-end' },
  name: { fontSize: fontSizes.sm, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary, textAlign: 'right' },
  sub: { fontSize: fontSizes.xs, color: colors.textSecondary, textAlign: 'right', marginTop: 2, lineHeight: 16 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '100%', marginTop: spacing.xs },
  price: { fontSize: fontSizes.xs, fontFamily: 'Tajawal_700Bold', color: colors.primary },
  ratingRow: { flexDirection: 'row', alignItems: 'center' },
  rating: { fontSize: fontSizes.xs, color: colors.textSecondary },
});

// ── Screen ────────────────────────────────────────────────────────────────

export const SearchResultsScreen: React.FC<RootStackScreenProps<'SearchResults'>> = ({ navigation, route }) => {
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState('venues');
  const [showFilter, setShowFilter] = useState(false);

  const filteredCards = VENUE_CARDS;

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.white} />

      {/* ── HEADER ── */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.filterBtn} onPress={() => setShowFilter(true)} activeOpacity={0.8}>
          <FilterSvg />
        </TouchableOpacity>
        <View style={styles.searchBox}>
          <SearchSvg />
          <Text style={styles.searchPlaceholder}>ابحث عن ركن ضيافة...</Text>
        </View>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()} activeOpacity={0.8}>
          <BackSvg />
        </TouchableOpacity>
      </View>

      {/* ── TABS ── */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.tabsRow}
      >
        {TABS.map(tab => (
          <TouchableOpacity
            key={tab.id}
            style={[styles.tab, activeTab === tab.id && styles.tabActive]}
            onPress={() => setActiveTab(tab.id)}
            activeOpacity={0.8}
          >
            <Text style={[styles.tabLabel, activeTab === tab.id && styles.tabLabelActive]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* ── GRID ── */}
      <FlatList
        data={filteredCards}
        numColumns={2}
        keyExtractor={i => i.id}
        contentContainerStyle={styles.grid}
        columnWrapperStyle={styles.row}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <VenueCard
            item={item}
            onPress={() => navigation.navigate('ProductDetail', { id: item.id })}
          />
        )}
      />

      <SortFilterModal
        visible={showFilter}
        onClose={() => setShowFilter(false)}
        onApply={() => setShowFilter(false)}
      />
    </View>
  );
};

// ── Styles ────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.white },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    gap: spacing.sm,
    backgroundColor: colors.white,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: radii.sm,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  searchBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radii.pill,
    paddingHorizontal: spacing.md,
    height: 44,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.xs,
  },
  searchPlaceholder: {
    flex: 1,
    fontSize: fontSizes.sm,
    color: colors.textMuted,
    fontFamily: 'Tajawal_500Medium',
    textAlign: 'right',
  },
  filterBtn: {
    width: 44,
    height: 44,
    borderRadius: radii.md,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(122,28,48,0.15)',
  },

  tabsRow: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    gap: spacing.sm,
    flexDirection: 'row',
  },
  tab: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radii.pill,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.white,
  },
  tabActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  tabLabel: {
    fontSize: fontSizes.sm,
    fontFamily: 'Tajawal_500Medium',
    color: colors.textSecondary,
  },
  tabLabelActive: {
    color: colors.white,
    fontFamily: 'Tajawal_700Bold',
  },

  grid: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    paddingBottom: 20,
  },
  row: {
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
});
