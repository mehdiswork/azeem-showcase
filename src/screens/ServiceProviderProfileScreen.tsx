import { DEMO_IMAGE_URI } from '../data/demoImage';
import React, { useState, useRef } from 'react';
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity,
  Dimensions, Image, FlatList, Modal, Pressable,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path, Circle, G, Rect } from 'react-native-svg';
import { colors, radii, spacing, fontSizes, shadow } from '../theme';
import { PROVIDERS, PRODUCTS, REVIEWS } from '../data/mock';
import type { RootStackScreenProps } from '../navigation/types';

const { width: SW } = Dimensions.get('window');

// ─── SVG ICONS ─────────────────────────────────────────────

const HeartSvg = ({ size = 22, filled = false }: { size?: number; filled?: boolean }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? colors.primary : 'none'}>
    <Path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
      stroke={filled ? colors.primary : '#fff'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const ShareSvg = ({ size = 20, color = '#fff' }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Circle cx="18" cy="5" r="3" stroke={color} strokeWidth="1.8" />
    <Circle cx="6" cy="12" r="3" stroke={color} strokeWidth="1.8" />
    <Circle cx="18" cy="19" r="3" stroke={color} strokeWidth="1.8" />
    <Path d="M8.59 13.51l6.83 3.98M15.41 6.51l-6.82 3.98" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
  </Svg>
);

const ChevronRightSvg = ({ size = 22, color = '#fff' }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M9 18l6-6-6-6" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const PinSvg = ({ size = 13, color = colors.textSecondary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" stroke={color} strokeWidth="1.8" />
    <Circle cx="12" cy="10" r="3" stroke={color} strokeWidth="1.8" />
  </Svg>
);

const StarFilledSvg = ({ size = 13, color = colors.accent }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <Path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </Svg>
);

const ScooterSvg = ({ size = 16, color = colors.textPrimary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M19 17H5a3 3 0 0 1 0-6h1l2-5h6l2 5h1a3 3 0 0 1 2 5.2" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    <Circle cx="7" cy="17" r="2" stroke={color} strokeWidth="1.6" />
    <Circle cx="17" cy="17" r="2" stroke={color} strokeWidth="1.6" />
  </Svg>
);

const PeopleSvg = ({ size = 15, color = colors.textPrimary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    <Circle cx="9" cy="7" r="4" stroke={color} strokeWidth="1.5" />
    <Path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
  </Svg>
);

const CookingPotSvg = ({ size = 24, color = colors.accent }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M4 9h16" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
    <Path d="M5 9v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
    <Path d="M2 9h20" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
    <Path d="M9 5v4M12 3v6M15 5v4" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
  </Svg>
);

const CartSvg = ({ size = 22, color = '#fff' }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M3 6h18" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
    <Path d="M16 10a4 4 0 0 1-8 0" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const ChevDownSvg = ({ size = 12, color = colors.textSecondary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M6 9l6 6 6-6" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const FilterSvg = ({ size = 14, color = colors.textPrimary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M22 3H2l8 9.46V19l4 2v-8.54L22 3z" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const GoldBadgeSvg = ({ size = 18 }: { size?: number }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M12 2l2.4 5.4L20 8.9l-4 4.2.94 5.9L12 16.4l-4.94 2.6.94-5.9-4-4.2 5.6-1.5z"
      fill="#E0A800" stroke="#E0A800" strokeWidth="0.5" />
    <Path d="M9 12l2 2 4-4" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const PlusSmSvg = ({ size = 14, color = colors.primary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M12 5v14M5 12h14" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
  </Svg>
);

const InfoSvg = ({ size = 14, color = colors.textMuted }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Circle cx="12" cy="12" r="10" stroke={color} strokeWidth="1.6" />
    <Path d="M12 8h.01M12 12v4" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
  </Svg>
);

// ─── PACKAGE CARD ──────────────────────────────────────────

interface PackageItem {
  id: string;
  title: string;
  image: string;
  price: number;
  rating: number;
  capacity: number;
  preparationHours?: number;
}

const PACKAGES: PackageItem[] = [
  {
    id: 'pk1',
    title: 'باقة بوفيه ايطالي من النوع المتميز',
    image: DEMO_IMAGE_URI,
    price: 80,
    rating: 4.5,
    capacity: 100,
    preparationHours: 8,
  },
  {
    id: 'pk2',
    title: 'باقة بوفيه أطباق و مقبلات عشاء',
    image: DEMO_IMAGE_URI,
    price: 120,
    rating: 4.3,
    capacity: 50,
    preparationHours: 6,
  },
  {
    id: 'pk3',
    title: 'باقة بوفيه كاملة للمناسبات الكبرى',
    image: DEMO_IMAGE_URI,
    price: 200,
    rating: 4.7,
    capacity: 200,
    preparationHours: 12,
  },
];

const PACKAGE_TABS = ['بوكسات', 'المميزة', 'لحم كيلو تيس', 'لوريم كات'];

interface PackageCardProps {
  item: PackageItem;
  onAdd: () => void;
  onPress: () => void;
}

const PackageCard: React.FC<PackageCardProps> = ({ item, onAdd, onPress }) => (
  <TouchableOpacity style={pc.card} onPress={onPress} activeOpacity={0.9}>
    <Image source={{ uri: item.image }} style={pc.img} resizeMode="cover" />
    <View style={pc.info}>
      <Text style={pc.title} numberOfLines={2}>{item.title}</Text>
      <Text style={pc.subtitle}>بوكسات جاهز للطهي • نيس</Text>
      <View style={pc.statsRow}>
        <View style={pc.stat}>
          <StarFilledSvg size={11} />
          <Text style={pc.statTxt}>{item.rating}</Text>
        </View>
        <View style={pc.dot} />
        <View style={pc.stat}>
          <Text style={pc.statTxt}>01\12</Text>
          <Svg width={11} height={11} viewBox="0 0 24 24" fill="none">
            <Rect x="3" y="4" width="18" height="18" rx="2" stroke={colors.textSecondary} strokeWidth="1.5" />
            <Path d="M16 2v4M8 2v4M3 10h18" stroke={colors.textSecondary} strokeWidth="1.5" strokeLinecap="round" />
          </Svg>
        </View>
      </View>
      <View style={pc.bottomRow}>
        <Text style={pc.price}>﷼ {item.price}</Text>
        <TouchableOpacity style={pc.addBtn} onPress={onAdd} activeOpacity={0.8}>
          <Text style={pc.addTxt}>أضف</Text>
          <PlusSmSvg size={13} color={colors.primary} />
        </TouchableOpacity>
      </View>
    </View>
  </TouchableOpacity>
);

const pc = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderRadius: radii.lg,
    marginBottom: spacing.md,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
  },
  img: {
    width: 120,
    height: 130,
  },
  info: {
    flex: 1,
    padding: spacing.md,
    justifyContent: 'space-between',
  },
  title: {
    fontSize: fontSizes.md,
    fontFamily: 'Tajawal_700Bold',
    color: colors.textPrimary,
    textAlign: 'right',
    lineHeight: 22,
  },
  subtitle: {
    fontSize: fontSizes.xs,
    color: colors.textSecondary,
    textAlign: 'right',
    marginTop: 2,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: 4,
    marginTop: 4,
  },
  stat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  statTxt: {
    fontSize: fontSizes.xs,
    color: colors.textSecondary,
  },
  dot: {
    width: 3,
    height: 3,
    borderRadius: 2,
    backgroundColor: colors.textMuted,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  price: {
    fontSize: fontSizes.md,
    fontFamily: 'Tajawal_700Bold',
    color: colors.textPrimary,
  },
  addBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: radii.pill,
    borderWidth: 1.5,
    borderColor: colors.primary,
  },
  addTxt: {
    fontSize: fontSizes.sm,
    color: colors.primary,
    fontFamily: 'Tajawal_700Bold',
  },
});

// ─── MAIN SCREEN ───────────────────────────────────────────

export const ServiceProviderProfileScreen: React.FC<RootStackScreenProps<'ServiceProviderProfile'>> = ({ navigation, route }) => {
  const insets = useSafeAreaInsets();
  const [isFav, setIsFav] = useState(false);
  const [currentImg, setCurrentImg] = useState(0);
  const [activeTab, setActiveTab] = useState('الكل');
  const [showMinOrderInfo, setShowMinOrderInfo] = useState(true);
  const [cartCount, setCartCount] = useState(1);
  const [cartTotal, setCartTotal] = useState(0);

  const provider = PROVIDERS.find(p => p.id === route.params.id) ?? PROVIDERS[0];

  const images = provider.heroImages.length > 0
    ? provider.heroImages
    : [DEMO_IMAGE_URI];

  const handleAddToCart = (pkg: PackageItem) => {
    setCartCount(prev => prev + 1);
    setCartTotal(prev => prev + pkg.price);
  };

  return (
    <View style={[s.root, { paddingTop: 0 }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        stickyHeaderIndices={[0]}
        contentContainerStyle={{ paddingBottom: 100 + insets.bottom }}
      >
        {/* HERO IMAGE */}
        <View style={s.heroWrap}>
          <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onScroll={e => {
              const idx = Math.round(e.nativeEvent.contentOffset.x / SW);
              setCurrentImg(idx);
            }}
            scrollEventThrottle={16}
          >
            {images.map((uri, i) => (
              <Image key={i} source={{ uri }} style={s.heroImg} resizeMode="cover" />
            ))}
          </ScrollView>

          {/* Dots */}
          <View style={s.dotsRow}>
            {images.map((_, i) => (
              <View key={i} style={[s.dot, i === currentImg && s.dotActive]} />
            ))}
          </View>

          {/* Top buttons (back via system gesture, heart/share overlaid) */}
          <View style={[s.heroActions, { top: insets.top + 12 }]}>
            <TouchableOpacity style={s.heroBtn} onPress={() => navigation.goBack()} activeOpacity={0.8}>
              <ChevronRightSvg size={20} color={colors.textPrimary} />
            </TouchableOpacity>
          </View>
          <View style={[s.heroActionsLeft, { top: insets.top + 12 }]}>
            <TouchableOpacity style={s.heroBtn} onPress={() => setIsFav(f => !f)} activeOpacity={0.8}>
              <HeartSvg size={20} filled={isFav} />
            </TouchableOpacity>
            <TouchableOpacity style={s.heroBtn} activeOpacity={0.8}>
              <ShareSvg size={18} color={colors.textPrimary} />
            </TouchableOpacity>
          </View>
        </View>

        {/* PROVIDER INFO CARD */}
        <View style={s.infoCard}>
          <View style={s.providerHeader}>
            <View style={s.providerIconCircle}>
              <CookingPotSvg size={26} color={colors.accent} />
            </View>
            <View style={s.providerTitleWrap}>
              <View style={s.nameRow}>
                <GoldBadgeSvg size={18} />
                <Text style={s.providerName}>{provider.name}</Text>
              </View>
              <View style={s.locationRow}>
                <Text style={s.locationTxt}>{provider.city} , {provider.country}</Text>
                <PinSvg size={12} />
              </View>
            </View>
          </View>

          {/* Tags */}
          <Text style={s.cuisineTags} numberOfLines={2}>
            {provider.cuisines.join(' • ')}
          </Text>

          {/* Stats row */}
          <View style={s.statsRow}>
            <View style={s.statItem}>
              <Text style={s.statLabel}>التقييمات</Text>
              <View style={s.statVal}>
                <StarFilledSvg size={14} />
                <Text style={s.statValTxt}>{provider.rating}</Text>
              </View>
            </View>
            <View style={s.statDivider} />
            <View style={s.statItem}>
              <Text style={s.statLabel}>ساعات خدمة</Text>
              <View style={s.statVal}>
                <Text style={s.statValTxt}>5</Text>
                <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
                  <Circle cx="12" cy="12" r="10" stroke={colors.textPrimary} strokeWidth="1.5" />
                  <Path d="M12 6v6l4 2" stroke={colors.textPrimary} strokeWidth="1.5" strokeLinecap="round" />
                </Svg>
              </View>
            </View>
            <View style={s.statDivider} />
            <View style={s.statItem}>
              <Text style={s.statLabel}>ضيف</Text>
              <View style={s.statVal}>
                <Text style={s.statValTxt}>{provider.capacityMax}</Text>
                <PeopleSvg size={14} color={colors.textPrimary} />
              </View>
            </View>
          </View>

          {/* Description */}
          <Text style={s.description} numberOfLines={3}>
            {provider.description}
          </Text>
          <TouchableOpacity activeOpacity={0.7}>
            <Text style={s.moreLink}>المزيد</Text>
          </TouchableOpacity>
        </View>

        {/* PACKAGES SECTION */}
        <View style={s.packagesSection}>
          <Text style={s.packagesTitle}>المنتجات</Text>

          {/* Filter chips */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false}
            contentContainerStyle={s.tabsContainer} style={s.tabsScroll}>
            <TouchableOpacity style={s.filterPill} activeOpacity={0.7}>
              <ChevDownSvg size={11} />
              <Text style={s.filterPillTxt}> 1-10 </Text>
              <PeopleSvg size={12} color={colors.textSecondary} />
            </TouchableOpacity>
            {['الحمية', 'الطبخ'].map(tab => (
              <TouchableOpacity key={tab} style={s.filterPill} activeOpacity={0.7}>
                <ChevDownSvg size={11} />
                <Text style={s.filterPillTxt}> {tab} </Text>
              </TouchableOpacity>
            ))}
            <TouchableOpacity style={[s.filterPill, s.filterPillIcon]} activeOpacity={0.7}>
              <FilterSvg size={13} color={colors.textPrimary} />
            </TouchableOpacity>
          </ScrollView>

          {/* Tab row */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false}
            contentContainerStyle={s.pkgTabsContainer} style={s.pkgTabsScroll}>
            {PACKAGE_TABS.map(t => (
              <TouchableOpacity key={t}
                style={[s.pkgTab, t === activeTab && s.pkgTabActive]}
                onPress={() => setActiveTab(t)} activeOpacity={0.7}>
                <Text style={[s.pkgTabTxt, t === activeTab && s.pkgTabTxtActive]}>{t}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Package cards */}
          <View style={s.packagesList}>
            {PACKAGES.map(pkg => (
              <PackageCard
                key={pkg.id}
                item={pkg}
                onAdd={() => handleAddToCart(pkg)}
                onPress={() => navigation.navigate('ServicePackageDetail', { id: pkg.id, providerId: provider.id })}
              />
            ))}
          </View>
        </View>
      </ScrollView>

      {/* MIN ORDER NOTICE */}
      {showMinOrderInfo && (
        <View style={s.minOrderBanner}>
          <TouchableOpacity style={s.minOrderClose} onPress={() => setShowMinOrderInfo(false)}>
            <View style={s.minOrderChev}>
              <Path d="M6 9l6 6 6-6" stroke={colors.textSecondary} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </View>
          </TouchableOpacity>
          <View style={s.minOrderContent}>
            <ScooterSvg size={20} color={colors.textSecondary} />
            <View style={{ flex: 1, marginRight: spacing.sm }}>
              <Text style={s.minOrderTitle}>
                <Text style={s.minOrderAmount}>ك {provider.minOrder}</Text>
                {' '}لاتمام طلب التوصيل
              </Text>
              <Text style={s.minOrderDesc}>
                خدمة التوصيل متاحة عند بلوغ الحد الأدنى {provider.minOrder} ر.س لقيمة الطلب. يرجى إضافة أصناف أخرى لإكمال الطلب.
              </Text>
            </View>
          </View>
        </View>
      )}

      {/* BOTTOM CART BAR */}
      <View style={[s.bottomBar, { paddingBottom: insets.bottom + 8 }]}>
        <TouchableOpacity
          style={s.cartBtn}
          onPress={() => navigation.navigate('ServiceCart')}
          activeOpacity={0.85}
        >
          {cartTotal > 0 && (
            <>
              <Text style={s.cartTotalTxt}>﷼ {cartTotal} •</Text>
            </>
          )}
          <Text style={s.cartTxt}>السلة</Text>
          <View style={{ flex: 1 }} />
          <CartSvg size={22} color={colors.white} />
          {cartCount > 0 && (
            <View style={s.cartBadge}>
              <Text style={s.cartBadgeTxt}>{cartCount}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
};

// ─── STYLES ────────────────────────────────────────────────

const s = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
  },
  heroWrap: {
    width: SW,
    height: 260,
    backgroundColor: colors.surface,
  },
  heroImg: {
    width: SW,
    height: 260,
  },
  dotsRow: {
    position: 'absolute',
    bottom: 14,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 5,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255,255,255,0.5)',
  },
  dotActive: {
    width: 20,
    backgroundColor: '#fff',
  },
  heroActions: {
    position: 'absolute',
    right: 16,
    flexDirection: 'row',
    gap: 8,
  },
  heroActionsLeft: {
    position: 'absolute',
    left: 16,
    flexDirection: 'row',
    gap: 8,
  },
  heroBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(255,255,255,0.9)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoCard: {
    backgroundColor: colors.white,
    marginHorizontal: spacing.lg,
    marginTop: -24,
    borderRadius: radii.xl,
    padding: spacing.lg,
    ...shadow.card,
  },
  providerHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: spacing.sm,
    gap: spacing.sm,
  },
  providerIconCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  providerTitleWrap: {
    flex: 1,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: 6,
  },
  providerName: {
    fontSize: fontSizes.xl,
    fontFamily: 'Tajawal_700Bold',
    color: colors.textPrimary,
    textAlign: 'right',
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: 4,
    marginTop: 4,
  },
  locationTxt: {
    fontSize: fontSizes.sm,
    color: colors.textSecondary,
  },
  cuisineTags: {
    fontSize: fontSizes.sm,
    color: colors.textSecondary,
    textAlign: 'right',
    lineHeight: 22,
    marginBottom: spacing.md,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
  },
  statLabel: {
    fontSize: fontSizes.xs,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  statVal: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  statValTxt: {
    fontSize: fontSizes.md,
    fontFamily: 'Tajawal_700Bold',
    color: colors.textPrimary,
    textAlign: 'center',
  },
  statDivider: {
    width: 1,
    height: 36,
    backgroundColor: colors.border,
  },
  description: {
    fontSize: fontSizes.sm,
    color: colors.textSecondary,
    textAlign: 'right',
    lineHeight: 22,
  },
  moreLink: {
    fontSize: fontSizes.sm,
    color: colors.primary,
    textDecorationLine: 'underline',
    textAlign: 'right',
    marginTop: 4,
  },
  packagesSection: {
    marginHorizontal: spacing.lg,
    marginTop: spacing.xl,
  },
  packagesTitle: {
    fontSize: fontSizes.xl,
    fontFamily: 'Tajawal_700Bold',
    color: colors.textPrimary,
    textAlign: 'right',
    marginBottom: spacing.md,
  },
  tabsScroll: {
    marginBottom: spacing.sm,
  },
  tabsContainer: {
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 2,
  },
  filterPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radii.pill,
    paddingHorizontal: spacing.sm,
    paddingVertical: 6,
    gap: 3,
    borderWidth: 1,
    borderColor: colors.border,
  },
  filterPillIcon: {
    paddingHorizontal: 10,
  },
  filterPillTxt: {
    fontSize: fontSizes.xs,
    color: colors.textSecondary,
  },
  pkgTabsScroll: {
    marginBottom: spacing.md,
  },
  pkgTabsContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  pkgTab: {
    paddingHorizontal: spacing.md,
    paddingVertical: 7,
    borderRadius: radii.pill,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  pkgTabActive: {
    backgroundColor: colors.primarySoft,
    borderColor: colors.primary,
  },
  pkgTabTxt: {
    fontSize: fontSizes.sm,
    color: colors.textSecondary,
  },
  pkgTabTxtActive: {
    color: colors.primary,
    fontFamily: 'Tajawal_700Bold',
  },
  packagesList: {
    gap: 0,
  },
  minOrderBanner: {
    position: 'absolute',
    bottom: 80,
    left: 0,
    right: 0,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    padding: spacing.md,
  },
  minOrderClose: {
    position: 'absolute',
    top: 10,
    right: 12,
    zIndex: 1,
  },
  minOrderChev: {
    width: 20,
    height: 20,
  },
  minOrderContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
  },
  minOrderTitle: {
    fontSize: fontSizes.sm,
    color: colors.textPrimary,
    textAlign: 'right',
  },
  minOrderAmount: {
    fontFamily: 'Tajawal_700Bold',
    color: colors.textPrimary,
  },
  minOrderDesc: {
    fontSize: fontSizes.xs,
    color: colors.textSecondary,
    textAlign: 'right',
    lineHeight: 18,
    marginTop: 2,
  },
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
  cartBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    borderRadius: radii.pill,
    paddingHorizontal: spacing.xl,
    paddingVertical: 14,
    gap: 6,
  },
  cartTxt: {
    fontSize: fontSizes.lg,
    fontFamily: 'Tajawal_700Bold',
    color: colors.white,
  },
  cartTotalTxt: {
    fontSize: fontSizes.md,
    color: 'rgba(255,255,255,0.9)',
    fontFamily: 'Tajawal_700Bold',
  },
  cartBadge: {
    backgroundColor: colors.accent,
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 5,
  },
  cartBadgeTxt: {
    fontSize: 11,
    fontFamily: 'Tajawal_700Bold',
    color: '#000',
  },
});

export default ServiceProviderProfileScreen;
