import React, { useState, useRef, useEffect } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, FlatList,
  Image, Dimensions, StatusBar,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path, Circle, Rect } from 'react-native-svg';
import { colors, radii, spacing, fontSizes, shadow } from '../theme';
import { MOCK_USER } from '../data/mock';
import type { TabScreenProps } from '../navigation/types';

const { width: SW } = Dimensions.get('window');
const HERO_H = Math.round(SW * 0.52);
const CARD_W = (SW - spacing.lg * 2 - spacing.sm) / 2;

// ── Icons ─────────────────────────────────────────────────────────────────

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

const BellSvg = () => (
  <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
    <Path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" stroke={colors.textPrimary} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M13.73 21a2 2 0 0 1-3.46 0" stroke={colors.textPrimary} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const DotsVertSvg = () => (
  <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
    <Circle cx="12" cy="5" r="1.5" fill={colors.textPrimary} />
    <Circle cx="12" cy="12" r="1.5" fill={colors.textPrimary} />
    <Circle cx="12" cy="19" r="1.5" fill={colors.textPrimary} />
  </Svg>
);

const CalendarSvg = () => (
  <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
    <Rect x="3" y="4" width="18" height="18" rx="2" stroke={colors.primary} strokeWidth={1.6} />
    <Path d="M16 2v4M8 2v4M3 10h18" stroke={colors.primary} strokeWidth={1.6} strokeLinecap="round" />
  </Svg>
);

const DotsMenuSvg = () => (
  <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
    <Circle cx="5" cy="12" r="1.5" fill={colors.white} />
    <Circle cx="12" cy="12" r="1.5" fill={colors.white} />
    <Circle cx="19" cy="12" r="1.5" fill={colors.white} />
  </Svg>
);

const PlusSvg = () => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
    <Path d="M12 5v14M5 12h14" stroke={colors.white} strokeWidth={2.5} strokeLinecap="round" />
  </Svg>
);

const InfoSvg = () => (
  <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
    <Circle cx="12" cy="12" r="9" stroke={colors.accent} strokeWidth={1.6} />
    <Path d="M12 8v5M12 16h.01" stroke={colors.accent} strokeWidth={1.8} strokeLinecap="round" />
  </Svg>
);

const StarFilledSvg = () => (
  <Svg width={12} height={12} viewBox="0 0 24 24" fill={colors.accent}>
    <Path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </Svg>
);

// ── Data ──────────────────────────────────────────────────────────────────

const HERO_ITEMS = [
  { id: 'h1', image: require('../../assets/showcase-icon.png') },
  { id: 'h2', image: require('../../assets/showcase-illustration.png') },
  { id: 'h3', image: require('../../assets/showcase-illustration.png') },
];

const MY_STANDS = [
  {
    id: 'st1', name: 'AURORA Hospitality', price: 80,
    image: require('../../assets/showcase-illustration.png'),
  },
  {
    id: 'st2', name: 'SADU Hospitality', price: 120,
    image: require('../../assets/showcase-illustration.png'),
  },
];

const SUGGESTIONS = [
  {
    id: 's1', name: 'Aurora Hospitality', price: 80, rating: 4.8,
    subtitle: '\u0642\u0627\u0639\u0629 \u0623\u062b\u064a\u0631\u0629 \u0644\u0644\u0645\u0646\u0627\u0633\u0628\u0627\u062a \u0627\u0644\u062e\u0627\u0635\u0629',
    image: require('../../assets/showcase-illustration.png'),
  },
  {
    id: 's2', name: 'Lumina Hospitality', price: 120, rating: 4.6,
    subtitle: '\u0631\u0643\u0646 \u0636\u064a\u0627\u0641\u0629 \u0641\u0627\u062e\u0631 \u0628\u0644\u0645\u0633\u0629 \u0639\u0635\u0631\u064a\u0629',
    image: require('../../assets/showcase-illustration.png'),
  },
  {
    id: 's3', name: 'Sadu Hospitality', price: 95, rating: 4.7,
    subtitle: '\u0631\u0643\u0646 \u0636\u064a\u0627\u0641\u0629 \u0639\u0631\u0628\u064a \u0623\u0635\u064a\u0644',
    image: require('../../assets/showcase-illustration.png'),
  },
];

// ── Stand Card ────────────────────────────────────────────────────────────

const StandCard: React.FC<{ item: typeof MY_STANDS[0]; onPress: () => void }> = ({ item, onPress }) => (
  <TouchableOpacity style={sc.card} activeOpacity={0.88} onPress={onPress}>
    <Image source={item.image} style={sc.img} resizeMode="cover" />
    <TouchableOpacity style={sc.dotsBtn} hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}>
      <DotsMenuSvg />
    </TouchableOpacity>
    <View style={sc.pricePill}>
      <Text style={sc.priceText}>{'\u20aa\u00a0'}{item.price} {'\u062d\u0640'}</Text>
    </View>
    <Text style={sc.name} numberOfLines={1}>{item.name}</Text>
  </TouchableOpacity>
);

const sc = StyleSheet.create({
  card: { width: CARD_W, marginBottom: spacing.sm },
  img: { width: CARD_W, height: CARD_W, borderRadius: radii.lg, backgroundColor: colors.surface },
  dotsBtn: { position: 'absolute', top: spacing.xs, right: spacing.xs, width: 28, height: 28, borderRadius: 14, backgroundColor: 'rgba(0,0,0,0.35)', alignItems: 'center', justifyContent: 'center' },
  pricePill: { position: 'absolute', bottom: 28, right: spacing.xs, backgroundColor: colors.primary, borderRadius: radii.sm, paddingHorizontal: 8, paddingVertical: 3 },
  priceText: { color: '#fff', fontSize: fontSizes.xs, fontFamily: 'Tajawal_700Bold' },
  name: { fontSize: fontSizes.sm, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary, textAlign: 'right', marginTop: 4, paddingHorizontal: 2 },
});

// ── New Design Card ───────────────────────────────────────────────────────

const NewDesignCard: React.FC<{ onPress: () => void }> = ({ onPress }) => (
  <TouchableOpacity style={nd.card} activeOpacity={0.85} onPress={onPress}>
    <Image source={require('../../assets/showcase-icon.png')} style={nd.img} resizeMode="contain" />
    <View style={nd.info}>
      <Text style={nd.title}>{'\u062a\u0635\u0645\u064a\u0645 \u0631\u0643\u0646 \u062c\u062f\u064a\u062f'}</Text>
      <Text style={nd.sub}>{'\u0628\u0645\u0627 \u064a\u0646\u0627\u0633\u0628 \u0645\u0646\u0627\u0633\u0628\u062a\u0643'}</Text>
    </View>
  </TouchableOpacity>
);

const nd = StyleSheet.create({
  card: { width: CARD_W, height: CARD_W + 28, borderRadius: radii.lg, backgroundColor: colors.primarySoft, borderWidth: 1.5, borderColor: colors.primary, alignItems: 'center', justifyContent: 'center', marginBottom: spacing.sm, overflow: 'hidden' },
  img: { width: CARD_W * 0.8, height: CARD_W * 0.6 },
  info: { paddingHorizontal: spacing.sm, paddingBottom: spacing.sm, alignItems: 'center' },
  title: { fontSize: fontSizes.sm, fontFamily: 'Tajawal_700Bold', color: colors.primary, textAlign: 'center', marginTop: 4 },
  sub: { fontSize: fontSizes.xs, fontFamily: 'Tajawal_400Regular', color: colors.textMuted, textAlign: 'center', marginTop: 2 },
});

// ── Suggestion Card ───────────────────────────────────────────────────────

const SuggestionCard: React.FC<{ item: typeof SUGGESTIONS[0]; onPress: () => void }> = ({ item, onPress }) => (
  <TouchableOpacity style={sg.card} activeOpacity={0.88} onPress={onPress}>
    <View style={sg.imgWrap}>
      <Image source={item.image} style={sg.img} resizeMode="cover" />
      <View style={sg.pricePill}>
        <Text style={sg.priceText}>{'\u20aa\u00a0'}{item.price} / {'\u0627\u0644\u064a\u0648\u0645'}</Text>
      </View>
    </View>
    <View style={sg.info}>
      <Text style={sg.name} numberOfLines={1}>{item.name}</Text>
      <Text style={sg.subtitle} numberOfLines={2}>{item.subtitle}</Text>
      <View style={sg.metaRow}>
        <StarFilledSvg />
        <Text style={sg.rating}> {item.rating}</Text>
      </View>
    </View>
  </TouchableOpacity>
);

const sg = StyleSheet.create({
  card: { width: '100%', backgroundColor: colors.white, borderRadius: radii.xl, overflow: 'hidden', marginBottom: spacing.md, ...shadow.card },
  imgWrap: { width: '100%', height: 200, position: 'relative' },
  img: { width: '100%', height: '100%' },
  pricePill: { position: 'absolute', bottom: spacing.sm, right: spacing.sm, backgroundColor: colors.primary, borderRadius: radii.sm, paddingHorizontal: spacing.sm, paddingVertical: 4 },
  priceText: { color: '#fff', fontSize: fontSizes.sm, fontFamily: 'Tajawal_700Bold' },
  info: { padding: spacing.md, alignItems: 'flex-end' },
  name: { fontSize: fontSizes.lg, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary, textAlign: 'right' },
  subtitle: { fontSize: fontSizes.sm, color: colors.textSecondary, textAlign: 'right', marginTop: 2, lineHeight: 20 },
  metaRow: { flexDirection: 'row', alignItems: 'center', marginTop: spacing.xs },
  rating: { fontSize: fontSizes.xs, color: colors.textSecondary, fontFamily: 'Tajawal_500Medium' },
});

// ── Screen ────────────────────────────────────────────────────────────────

export const HomeScreen: React.FC<TabScreenProps<'Home'>> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const heroRef = useRef<FlatList>(null);
  const [heroIdx, setHeroIdx] = useState(0);
  const today = '12 \u062f\u064a\u0633\u0645\u0628\u0631 2025';

  useEffect(() => {
    const t = setInterval(() => {
      setHeroIdx(prev => {
        const next = (prev + 1) % HERO_ITEMS.length;
        heroRef.current?.scrollToIndex({ index: next, animated: true });
        return next;
      });
    }, 4500);
    return () => clearInterval(t);
  }, []);

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.white} />

      {/* ── TOP BAR ── */}
      <View style={[styles.topBar, { paddingTop: insets.top + spacing.xs }]}>
        <TouchableOpacity style={styles.iconBtn} activeOpacity={0.7}>
          <DotsVertSvg />
        </TouchableOpacity>
        <TouchableOpacity style={styles.locationBtn} activeOpacity={0.8} onPress={() => navigation.navigate('ChangePlace')}>
          <PinSvg />
          <Text style={styles.locMuted}> {'\u0645\u0643\u0627\u0646 \u0627\u0644\u0636\u064a\u0627\u0641\u0629 \u061f'}  </Text>
          <Text style={styles.locCity}>{MOCK_USER.city}</Text>
          <ChevDownSvg />
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconBtn} activeOpacity={0.7} onPress={() => navigation.navigate('Notifications')}>
          <BellSvg />
        </TouchableOpacity>
      </View>

      {/* ── DATE BAR ── */}
      <TouchableOpacity style={styles.dateBar} activeOpacity={0.8}>
        <View style={styles.dateBadge}>
          <CalendarSvg />
          <Text style={styles.dateText}>{today}</Text>
        </View>
        <Text style={styles.dateTodayLabel}>{'\u0627\u0644\u064a\u0648\u0645 \u061f'}</Text>
      </TouchableOpacity>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: insets.bottom + 90 }}>

        {/* ── HERO CAROUSEL ── */}
        <View style={styles.heroWrap}>
          <FlatList
            ref={heroRef}
            data={HERO_ITEMS}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            keyExtractor={h => h.id}
            onMomentumScrollEnd={e => {
              const idx = Math.round(e.nativeEvent.contentOffset.x / SW);
              setHeroIdx(Math.max(0, Math.min(idx, HERO_ITEMS.length - 1)));
            }}
            renderItem={({ item }) => (
              <View style={styles.heroSlide}>
                <Image source={item.image} style={styles.heroImg} resizeMode="cover" />
              </View>
            )}
          />
          <View style={styles.heroDots}>
            {HERO_ITEMS.map((_, i) => (
              <View key={i} style={[styles.heroDot, heroIdx === i && styles.heroDotActive]} />
            ))}
          </View>
        </View>

        {/* ── SECTION: \u0623\u0631\u0643\u0627\u0646 \u0636\u064a\u0627\u0641\u062a\u064a ── */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <TouchableOpacity style={styles.sectionMoreBtn} onPress={() => (navigation as any).navigate('Suggestions')}>
              <Text style={styles.sectionMoreTxt}>{'\u0639\u0631\u0636 \u0627\u0644\u0643\u0644'}</Text>
            </TouchableOpacity>
            <Text style={styles.sectionTitle}>{'\u0623\u0631\u0643\u0627\u0646 \u0636\u064a\u0627\u0641\u062a\u064a'}</Text>
          </View>
          <View style={styles.infoBox}>
            <InfoSvg />
            <Text style={styles.infoTxt}>
              {'\u0642\u062f \u062a\u062e\u062a\u0644\u0641 \u0625\u0645\u0643\u0627\u0646\u064a\u0629 \u0627\u0644\u062d\u062c\u0632 \u0641\u064a \u0648\u0642\u062a \u0644\u0627\u062d\u0642 \u0628\u062d\u0633\u0628 \u062a\u0648\u0641\u0631 \u0627\u0644\u062e\u064a\u0627\u0631\u0627\u062a \u0627\u0644\u062a\u064a \u0627\u062e\u062a\u0631\u062a\u0647\u0627 \u0648 \u062a\u0627\u0631\u064a\u062e \u0627\u0644\u0645\u0646\u0627\u0633\u0628\u0629.'}
            </Text>
          </View>
          {/* 2-column grid: my stands + new design card */}
          <View style={styles.standsGrid}>
            {MY_STANDS.map(item => (
              <StandCard
                key={item.id}
                item={item}
                onPress={() => navigation.navigate('ProductDetail', { id: item.id })}
              />
            ))}
            <NewDesignCard onPress={() => (navigation as any).navigate('DesignHub')} />
          </View>
        </View>

        {/* ── SECTION: \u0642\u062f \u064a\u0639\u062c\u0628\u0643 ── */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <TouchableOpacity style={styles.sectionMoreBtn} onPress={() => navigation.navigate('SearchResults')}>
              <Text style={styles.sectionMoreTxt}>{'\u0639\u0631\u0636 \u0627\u0644\u0643\u0644'}</Text>
            </TouchableOpacity>
            <Text style={styles.sectionTitle}>{'\u0642\u062f \u064a\u0639\u062c\u0628\u0643'}</Text>
          </View>
          <View style={styles.suggestionsWrap}>
            {SUGGESTIONS.map(item => (
              <SuggestionCard
                key={item.id}
                item={item}
                onPress={() => navigation.navigate('ProductDetail', { id: item.id })}
              />
            ))}
          </View>
        </View>

      </ScrollView>
    </View>
  );
};

// ── Styles ────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.white },

  topBar: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: spacing.lg, paddingBottom: spacing.sm, backgroundColor: colors.white,
  },
  iconBtn: { width: 40, height: 40, borderRadius: radii.sm, alignItems: 'center', justifyContent: 'center' },
  locationBtn: { flexDirection: 'row', alignItems: 'center', flex: 1, justifyContent: 'center' },
  locMuted: { fontSize: fontSizes.sm, color: colors.textSecondary, fontFamily: 'Tajawal_500Medium' },
  locCity: { fontSize: fontSizes.md, color: colors.textPrimary, fontFamily: 'Tajawal_700Bold', marginRight: 4 },

  dateBar: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    marginHorizontal: spacing.lg, marginBottom: spacing.sm,
    backgroundColor: colors.surface, borderRadius: radii.lg,
    paddingHorizontal: spacing.md, paddingVertical: spacing.sm + 2,
    borderWidth: 1, borderColor: colors.border,
  },
  dateBadge: { flexDirection: 'row', alignItems: 'center' },
  dateText: { fontSize: fontSizes.sm, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary, marginRight: spacing.xs },
  dateTodayLabel: { fontSize: fontSizes.sm, color: colors.textMuted, fontFamily: 'Tajawal_500Medium' },

  heroWrap: { position: 'relative', marginHorizontal: spacing.lg, marginBottom: spacing.md, borderRadius: radii.xl, overflow: 'hidden' },
  heroSlide: { width: SW - spacing.lg * 2, height: HERO_H },
  heroImg: { width: '100%', height: '100%' },
  heroDots: { position: 'absolute', bottom: spacing.sm, left: 0, right: 0, flexDirection: 'row', justifyContent: 'center', gap: 5 },
  heroDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: 'rgba(255,255,255,0.5)' },
  heroDotActive: { backgroundColor: colors.white, width: 18 },

  section: { paddingHorizontal: spacing.lg, marginBottom: spacing.lg },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.sm },
  sectionTitle: { fontSize: fontSizes.xl, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary },
  sectionMoreBtn: { paddingVertical: 4 },
  sectionMoreTxt: { fontSize: fontSizes.sm, color: colors.primary, fontFamily: 'Tajawal_700Bold' },

  infoBox: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.xs, backgroundColor: '#FFFBEC', borderRadius: radii.md, padding: spacing.sm, marginBottom: spacing.md, borderWidth: 1, borderColor: '#F0D080' },
  infoTxt: { flex: 1, fontSize: fontSizes.xs, color: colors.textSecondary, fontFamily: 'Tajawal_400Regular', textAlign: 'right', lineHeight: 18 },

  standsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },

  suggestionsWrap: {},
});
