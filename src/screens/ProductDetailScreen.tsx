import React, { useState, useRef } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, FlatList,
  Image, Dimensions, StatusBar,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path, Circle, Rect, Line } from 'react-native-svg';
import { colors, radii, spacing, fontSizes, shadow } from '../theme';
import { PLACES, PROVIDERS, REVIEWS } from '../data/mock';
import type { RootStackScreenProps } from '../navigation/types';

const { width: SW, height: SH } = Dimensions.get('window');
const HERO_H = Math.round(SH * 0.42);

// ── SVG Icons ─────────────────────────────────────────────────────────────

const BackSvg = () => (
  <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
    <Path d="M15 18l-6-6 6-6" stroke={colors.white} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const HeartOutSvg = ({ filled = false }: { filled?: boolean }) => (
  <Svg width={22} height={22} viewBox="0 0 24 24" fill={filled ? colors.primary : 'none'}>
    <Path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" stroke={filled ? colors.primary : colors.white} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const ChevRightSvg = ({ color = colors.white, size = 20 }: { color?: string; size?: number }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M9 6l6 6-6 6" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const ChevDownSvg = ({ color = colors.textSecondary }: { color?: string }) => (
  <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
    <Path d="M6 9l6 6 6-6" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const StarSvg = () => (
  <Svg width={14} height={14} viewBox="0 0 24 24" fill={colors.accent}>
    <Path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </Svg>
);

const PencilSvg = () => (
  <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
    <Path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" stroke={colors.primary} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" stroke={colors.primary} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const FlagSvg = () => (
  <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
    <Path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" stroke={colors.destructive} strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" />
    <Line x1="4" y1="22" x2="4" y2="15" stroke={colors.destructive} strokeWidth={1.6} strokeLinecap="round" />
  </Svg>
);

const CalendarSvg = () => (
  <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
    <Rect x="3" y="4" width="18" height="18" rx="2" stroke={colors.primary} strokeWidth={1.6} />
    <Path d="M16 2v4M8 2v4M3 10h18" stroke={colors.primary} strokeWidth={1.6} strokeLinecap="round" />
  </Svg>
);

// ── Mock products ─────────────────────────────────────────────────────────

const PRODUCTS = [
  { id: 'p1', name: 'كرسي تجريبي', category: 'كراسي', qty: 10, price: 40, image: require('../../assets/showcase-illustration.png') },
  { id: 'p2', name: 'إضاءة معلقة', category: 'خفيفات', qty: 1, price: 60, image: require('../../assets/showcase-illustration.png') },
  { id: 'p3', name: 'ترولي ضيافة', category: 'عربيات', qty: 3, price: 30, image: require('../../assets/showcase-illustration.png') },
  { id: 'p4', name: 'ستارة ضيافة', category: 'ستائر', qty: 2, price: 50, image: require('../../assets/showcase-illustration.png') },
];

const MOCK_REVIEWS = [
  { id: 'r1', name: 'محمد العلي', rating: 5, text: 'خدمة رائعة وتصميم راقي. أنصح بشدة بهذا الركن لأي مناسبة عائلية أو رسمية.', date: 'ديسمبر 2025' },
  { id: 'r2', name: 'سارة الأحمد', rating: 4, text: 'تجربة ممتازة والإضاءة كانت رائعة جداً. سأطلبه مجدداً.', date: 'نوفمبر 2025' },
];

// ── Screen ────────────────────────────────────────────────────────────────

export const ProductDetailScreen: React.FC<RootStackScreenProps<'ProductDetail'>> = ({ navigation, route }) => {
  const insets = useSafeAreaInsets();
  const place = PLACES.find(p => p.id === route.params?.id) ?? PLACES[0];
  const provider = PROVIDERS.find(p => p.id === place.providerId) ?? PROVIDERS[0];
  const [favorited, setFavorited] = useState(false);
  const [heroIdx, setHeroIdx] = useState(0);
  const [expandPolicy, setExpandPolicy] = useState(false);
  const [expandReviews, setExpandReviews] = useState(false);

  const heroImages = place.images.slice(0, 3).map((img, i) => ({
    id: String(i),
    src: typeof img === 'number' ? img : { uri: img as string },
  }));

  const totalPrice = PRODUCTS.reduce((sum, p) => sum + p.price * p.qty, 0);
  const days = 2;

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

      {/* ── HERO ── */}
      <View style={styles.heroWrap}>
        <FlatList
          data={heroImages}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          keyExtractor={h => h.id}
          onMomentumScrollEnd={e => {
            const idx = Math.round(e.nativeEvent.contentOffset.x / SW);
            setHeroIdx(Math.max(0, Math.min(idx, heroImages.length - 1)));
          }}
          renderItem={({ item }) => (
            <Image source={item.src} style={styles.heroImg} resizeMode="cover" />
          )}
        />
        {/* Gradient overlay */}
        <View style={styles.heroOverlayTop} />
        {/* Back */}
        <TouchableOpacity
          style={[styles.heroBackBtn, { top: insets.top + spacing.sm }]}
          onPress={() => navigation.goBack()}
        >
          <BackSvg />
        </TouchableOpacity>
        {/* Heart */}
        <TouchableOpacity
          style={[styles.heroHeartBtn, { top: insets.top + spacing.sm }]}
          onPress={() => setFavorited(v => !v)}
        >
          <HeartOutSvg filled={favorited} />
        </TouchableOpacity>
        {/* Chev right */}
        {heroImages.length > 1 && (
          <TouchableOpacity style={styles.heroChevBtn}>
            <ChevRightSvg size={22} />
          </TouchableOpacity>
        )}
        {/* Dots */}
        <View style={styles.heroDots}>
          {heroImages.map((_, i) => (
            <View key={i} style={[styles.heroDot, heroIdx === i && styles.heroDotActive]} />
          ))}
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 110 + insets.bottom }}
      >
        {/* ── TITLE ── */}
        <View style={styles.titleWrap}>
          <Text style={styles.placeName}>{place.name}</Text>
          <Text style={styles.placeSubtitle}>مرافق الركن</Text>
        </View>

        {/* ── PRODUCTS LIST ── */}
        <View style={styles.productsSection}>
          {PRODUCTS.map(prod => (
            <View key={prod.id} style={styles.productRow}>
              <TouchableOpacity style={styles.editBtn}>
                <PencilSvg />
                <Text style={styles.editBtnTxt}> تعديل ({prod.qty}×)</Text>
              </TouchableOpacity>
              <View style={styles.productInfo}>
                <View>
                  <Text style={styles.productName}>{prod.name}</Text>
                  <Text style={styles.productCategory}>{prod.category}</Text>
                  <Text style={styles.productQtyLabel}>({prod.qty}–1× اختياري)</Text>
                </View>
                <Text style={styles.productPrice}>ر {prod.price}</Text>
              </View>
              <Image source={prod.image} style={styles.productImg} resizeMode="cover" />
            </View>
          ))}
        </View>

        {/* ── PRICING SUMMARY ── */}
        <View style={styles.pricingCard}>
          <View style={styles.pricingRow}>
            <Text style={styles.pricingLabel}>ر {totalPrice}</Text>
            <Text style={styles.pricingValue}>المجموع</Text>
          </View>
          <View style={styles.pricingRow}>
            <Text style={styles.pricingLabel}>× {days} أيام</Text>
            <Text style={styles.pricingValue}>المدة</Text>
          </View>
          <View style={styles.pricingRow}>
            <View style={styles.dateRange}>
              <CalendarSvg />
              <Text style={styles.dateText}> 12 – 13 ديسمبر</Text>
            </View>
            <Text style={styles.pricingValue}>يوم الحجز</Text>
          </View>
        </View>

        {/* ── CANCELLATION POLICY ── */}
        <TouchableOpacity
          style={styles.collapsible}
          onPress={() => setExpandPolicy(v => !v)}
          activeOpacity={0.8}
        >
          <View style={[styles.collapseChev, expandPolicy && styles.collapseChevOpen]}>
            <ChevDownSvg color={colors.primary} />
          </View>
          <Text style={styles.collapseTitle}>سياسة الإلغاء</Text>
        </TouchableOpacity>
        {expandPolicy && (
          <View style={styles.policyContent}>
            <Text style={styles.policyText}>
              يمكن إلغاء الحجز مجاناً حتى 90 يوماً قبل الموعد. بعد ذلك تُطبق رسوم الإلغاء وفقاً للسياسة المعتمدة.
            </Text>
          </View>
        )}

        {/* ── REVIEWS ── */}
        <TouchableOpacity
          style={styles.collapsible}
          onPress={() => setExpandReviews(v => !v)}
          activeOpacity={0.8}
        >
          <View style={[styles.collapseChev, expandReviews && styles.collapseChevOpen]}>
            <ChevDownSvg color={colors.primary} />
          </View>
          <Text style={styles.collapseTitle}>التقييمات</Text>
        </TouchableOpacity>
        {expandReviews && (
          <View style={styles.reviewsContent}>
            {MOCK_REVIEWS.map(review => (
              <View key={review.id} style={styles.reviewCard}>
                <View style={styles.reviewHeader}>
                  <Text style={styles.reviewDate}>{review.date}</Text>
                  <View style={styles.reviewStars}>
                    {Array(review.rating).fill(0).map((_, i) => <StarSvg key={i} />)}
                  </View>
                  <Text style={styles.reviewName}>{review.name}</Text>
                </View>
                <Text style={styles.reviewText}>{review.text}</Text>
              </View>
            ))}
            <TouchableOpacity style={styles.viewAllReviews}>
              <Text style={styles.viewAllTxt}>عرض كل التقييمات</Text>
              <ChevRightSvg color={colors.primary} size={16} />
            </TouchableOpacity>
          </View>
        )}

        {/* ── REPORT ── */}
        <TouchableOpacity style={styles.reportBtn}>
          <FlagSvg />
          <Text style={styles.reportTxt}>عبّر عن شكواك</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* ── BOOK BUTTON ── */}
      <View style={[styles.bookBar, { paddingBottom: insets.bottom + spacing.sm }]}>
        <TouchableOpacity
          style={styles.bookBtn}
          activeOpacity={0.85}
          onPress={() => navigation.navigate('BookingReview', { id: place.id })}
        >
          <Text style={styles.bookBtnTxt}>حجز الركن</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

// ── Styles ────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.white },

  // Hero
  heroWrap: { width: SW, height: HERO_H, position: 'relative', overflow: 'hidden' },
  heroImg: { width: SW, height: HERO_H },
  heroOverlayTop: {
    position: 'absolute',
    top: 0, left: 0, right: 0,
    height: 100,
    backgroundColor: 'rgba(0,0,0,0.25)',
  },
  heroBackBtn: {
    position: 'absolute',
    right: spacing.lg,
    width: 40, height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.3)',
    alignItems: 'center', justifyContent: 'center',
  },
  heroHeartBtn: {
    position: 'absolute',
    left: spacing.lg,
    width: 40, height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.3)',
    alignItems: 'center', justifyContent: 'center',
  },
  heroChevBtn: {
    position: 'absolute',
    right: spacing.md,
    top: '45%',
    width: 36, height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(0,0,0,0.35)',
    alignItems: 'center', justifyContent: 'center',
  },
  heroDots: {
    position: 'absolute',
    bottom: spacing.md,
    left: 0, right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
  },
  heroDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: 'rgba(255,255,255,0.5)' },
  heroDotActive: { width: 24, height: 8, borderRadius: 4, backgroundColor: colors.white },

  // Title
  titleWrap: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderSoft,
  },
  placeName: {
    fontSize: fontSizes.xxl,
    fontFamily: 'Tajawal_800ExtraBold',
    color: colors.textPrimary,
    textAlign: 'right',
  },
  placeSubtitle: {
    fontSize: fontSizes.sm,
    color: colors.textSecondary,
    fontFamily: 'Tajawal_500Medium',
    textAlign: 'right',
    marginTop: spacing.xs,
  },

  // Products
  productsSection: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
  },
  productRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderSoft,
    gap: spacing.sm,
  },
  productImg: {
    width: 72, height: 72,
    borderRadius: radii.md,
    backgroundColor: colors.surface,
  },
  productInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  productName: {
    fontSize: fontSizes.md,
    fontFamily: 'Tajawal_700Bold',
    color: colors.textPrimary,
    textAlign: 'right',
  },
  productCategory: {
    fontSize: fontSizes.xs,
    color: colors.textMuted,
    textAlign: 'right',
    marginTop: 2,
  },
  productQtyLabel: {
    fontSize: fontSizes.xs,
    color: colors.textSecondary,
    textAlign: 'right',
    marginTop: 2,
  },
  productPrice: {
    fontSize: fontSizes.md,
    fontFamily: 'Tajawal_700Bold',
    color: colors.textPrimary,
  },
  editBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primarySoft,
    borderRadius: radii.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: 'rgba(122,28,48,0.15)',
  },
  editBtnTxt: {
    fontSize: fontSizes.xs,
    color: colors.primary,
    fontFamily: 'Tajawal_700Bold',
  },

  // Pricing card
  pricingCard: {
    margin: spacing.lg,
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  pricingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.xs,
  },
  pricingValue: {
    fontSize: fontSizes.sm,
    color: colors.textSecondary,
    fontFamily: 'Tajawal_500Medium',
    textAlign: 'right',
  },
  pricingLabel: {
    fontSize: fontSizes.sm,
    fontFamily: 'Tajawal_700Bold',
    color: colors.textPrimary,
  },
  dateRange: { flexDirection: 'row', alignItems: 'center' },
  dateText: { fontSize: fontSizes.sm, color: colors.textPrimary, fontFamily: 'Tajawal_500Medium' },

  // Collapsibles
  collapsible: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.borderSoft,
    gap: spacing.xs,
  },
  collapseTitle: {
    fontSize: fontSizes.md,
    fontFamily: 'Tajawal_700Bold',
    color: colors.textPrimary,
  },
  collapseChev: { transform: [{ rotate: '0deg' }] },
  collapseChevOpen: { transform: [{ rotate: '180deg' }] },

  policyContent: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
    backgroundColor: colors.surface,
  },
  policyText: {
    fontSize: fontSizes.sm,
    color: colors.textSecondary,
    lineHeight: 22,
    textAlign: 'right',
    fontFamily: 'Tajawal_400Regular',
  },

  reviewsContent: { paddingHorizontal: spacing.lg, paddingBottom: spacing.md },
  reviewCard: {
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  reviewHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: spacing.sm,
    marginBottom: spacing.xs,
  },
  reviewName: { fontSize: fontSizes.sm, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary },
  reviewStars: { flexDirection: 'row', gap: 2 },
  reviewDate: { fontSize: fontSizes.xs, color: colors.textMuted },
  reviewText: { fontSize: fontSizes.sm, color: colors.textSecondary, textAlign: 'right', lineHeight: 20 },
  viewAllReviews: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingTop: spacing.xs,
    gap: 4,
  },
  viewAllTxt: { fontSize: fontSizes.sm, color: colors.primary, fontFamily: 'Tajawal_700Bold' },

  reportBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    gap: spacing.xs,
    borderTopWidth: 1,
    borderTopColor: colors.borderSoft,
  },
  reportTxt: { fontSize: fontSizes.sm, color: colors.destructive, fontFamily: 'Tajawal_500Medium' },

  // Book bar
  bookBar: {
    position: 'absolute',
    bottom: 0, left: 0, right: 0,
    backgroundColor: colors.white,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    ...shadow.card,
  },
  bookBtn: {
    backgroundColor: colors.primary,
    borderRadius: radii.pill,
    paddingVertical: spacing.md + 2,
    alignItems: 'center',
  },
  bookBtnTxt: {
    color: colors.white,
    fontSize: fontSizes.lg,
    fontFamily: 'Tajawal_700Bold',
  },
});
