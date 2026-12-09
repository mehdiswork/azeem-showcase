import React, { useState } from 'react';
import { View, Text, ScrollView, Image, StyleSheet, TouchableOpacity, FlatList, Dimensions, Modal, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path, Circle, G } from 'react-native-svg';
import { colors, radii, spacing, fontSizes, shadow } from '../theme';
import { Tabs } from '../components/Tabs';
import { PROVIDERS, PLACES, PRODUCTS, REVIEWS } from '../data/mock';
import type { RootStackScreenProps } from '../navigation/types';

// ─── SVG Icons ─────────────────────────────────────────────

const HeartSvg = ({ size = 18, filled = false, color = colors.primary }: { size?: number; filled?: boolean; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? color : 'none'}>
    <Path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
      stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const HeadphonesSvg = ({ size = 14, color = colors.textPrimary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M3 18v-6a9 9 0 0 1 18 0v6" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"
      stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const ChevRightSvg = ({ size = 22, color = colors.textPrimary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M9 18l6-6-6-6" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const CheckSvg = ({ size = 14, color = '#DAA520' }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M20 6L9 17l-5-5" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const PinSvg = ({ size = 13, color = colors.textSecondary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <Circle cx="12" cy="10" r="3" stroke={color} strokeWidth="1.8" />
  </Svg>
);

const TruckSvg = ({ size = 14, color = colors.textPrimary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M1 3h15v13H1zM16 8h4l3 3v5h-7V8z" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <Circle cx="5.5" cy="18.5" r="2.5" stroke={color} strokeWidth="1.5" />
    <Circle cx="18.5" cy="18.5" r="2.5" stroke={color} strokeWidth="1.5" />
  </Svg>
);

const PeopleSvg = ({ size = 14, color = colors.textPrimary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    <Circle cx="9" cy="7" r="4" stroke={color} strokeWidth="1.5" />
    <Path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
  </Svg>
);

const StarFilledSvg = ({ size = 14, color = colors.star }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <Path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </Svg>
);

const WarningSvg = ({ size = 14, color = colors.destructive }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M12 9v4M12 17h.01" stroke={color} strokeWidth="2" strokeLinecap="round" />
  </Svg>
);

const ScooterSvg = ({ size = 18, color = colors.primary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Circle cx="5.5" cy="17.5" r="2.5" stroke={color} strokeWidth="1.8" />
    <Circle cx="18.5" cy="17.5" r="2.5" stroke={color} strokeWidth="1.8" />
    <Path d="M15 17.5H9.5M15 17.5l-2-5H8M15 17.5l1-3.5h2.5M8 12.5l-2.5 5M8 12.5H6L5 10h5l1 2" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const CartSvg = ({ size = 20, color = colors.white }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M3 6h18M16 10a4 4 0 0 1-8 0" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const ChevDownSvg = ({ size = 14, color = colors.textMuted, up = false }: { size?: number; color?: string; up?: boolean }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={up ? { transform: [{ rotate: '180deg' }] } : undefined}>
    <Path d="M6 9l6 6 6-6" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const { width } = Dimensions.get('window');
const TABS = ['المميزة', 'الرسمية', 'باقات لوريم', 'حكات عيد ميلاد'];

const Stat: React.FC<{ value: string; label: string; IconComp?: React.FC<{ size?: number; color?: string }>; iconColor?: string }> = ({ value, label, IconComp, iconColor }) => (
  <View style={styles.statCard}>
    <View style={styles.statValRow}>
      {IconComp && <IconComp size={14} color={iconColor ?? colors.textPrimary} />}
      <Text style={styles.statValue}>{value}</Text>
    </View>
    <Text style={styles.statLabel}>{label}</Text>
  </View>
);

export const ProviderProfileScreen: React.FC<RootStackScreenProps<'ProviderProfile'>> = ({navigation, route }) => {
  const insets = useSafeAreaInsets();
  const provider = PROVIDERS.find((p) => p.id === route.params.id) ?? PROVIDERS[0];
  const products = PRODUCTS.filter((p) => p.providerId === provider.id);
  const fallbackProducts = products.length > 0 ? products : PRODUCTS.slice(0, 4);
  const [tab, setTab] = useState(0);
  const [imgIndex, setImgIndex] = useState(0);
  const [qty, setQty] = useState<Record<string, number>>({});
  const [fav, setFav] = useState(false);
  const [descExpanded, setDescExpanded] = useState(false);
  const [deliveryOpen, setDeliveryOpen] = useState(false);
  const [cartCount] = useState(1);

  const totalQty = Object.values(qty).reduce((a, b) => a + b, 0);

  return (
    <View style={[styles.safe, { paddingTop: insets.top }]}>
      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Hero carousel */}
        <View>
          <FlatList
            horizontal
            inverted
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            data={provider.heroImages}
            keyExtractor={(_, i) => `${i}`}
            onMomentumScrollEnd={(e) => setImgIndex(Math.round(e.nativeEvent.contentOffset.x / width))}
            renderItem={({ item }) => <Image source={{ uri: item }} style={{ width, height: 240 }} />}
          />
          {/* Overlay buttons */}
          <View style={styles.heroTop} pointerEvents="box-none">
            {/* Left side: heart + دعم pill */}
            <View style={styles.heroLeft}>
              <TouchableOpacity style={styles.iconBtn} onPress={() => setFav(!fav)}>
                <HeartSvg size={18} filled={fav} color={colors.primary} />
              </TouchableOpacity>
              <TouchableOpacity style={styles.supportPill}>
                <HeadphonesSvg size={14} color={colors.textPrimary} />
                <Text style={styles.supportTxt}>دعم</Text>
              </TouchableOpacity>
            </View>
            {/* Right: back/next */}
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.iconBtn}>
              <ChevRightSvg size={22} color={colors.textPrimary} />
            </TouchableOpacity>
          </View>
          {/* Dots */}
          <View style={styles.dots}>
            {provider.heroImages.map((_, i) => (
              <View key={i} style={[styles.dot, i === imgIndex && styles.dotActive]} />
            ))}
          </View>
        </View>

        {/* Info sheet */}
        <View style={styles.sheet}>
          <View style={styles.sheetTopRow}>
            <Image source={{ uri: provider.logo }} style={styles.catIcon} />
            <View style={{ flex: 1 }}>
              <View style={styles.nameRow}>
                <Text style={styles.name}>{provider.name}</Text>
                <View style={styles.verified}><CheckSvg size={14} color="#DAA520" /></View>
              </View>
              <View style={styles.locRow}>
              <PinSvg size={13} color={colors.textSecondary} />
              <Text style={styles.loc}>{provider.country}، {provider.city}</Text>
            </View>
            </View>
          </View>
          <Text style={styles.cuisines}>{provider.cuisines.join(' · ')}</Text>
          <View style={styles.stats}>
            <Stat value={`${provider.deliveryFee} ﷼`} label="التوصيل" IconComp={TruckSvg} />
            <Stat value={`${provider.capacityMin}-${provider.capacityMax}`} label="ضيف" IconComp={PeopleSvg} />
            <Stat value={`${provider.rating}`} label="التقييمات" IconComp={StarFilledSvg} iconColor={colors.star} />
          </View>
          <Text style={styles.desc} numberOfLines={descExpanded ? undefined : 3}>{provider.description}</Text>
          {!descExpanded && (
            <TouchableOpacity onPress={() => setDescExpanded(true)}>
              <Text style={styles.moreInline}>... المزيد</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Products / المنتجات section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>المنتجات</Text>
          {/* Category filter tabs */}
          <Tabs tabs={TABS} activeIndex={tab} onChange={setTab} />
          <View style={{ marginTop: spacing.md }}>
            {fallbackProducts.map((p) => {
              const q = qty[p.id] ?? 0;
              return (
                <TouchableOpacity
                  key={p.id}
                  activeOpacity={0.9}
                  onPress={() => navigation.navigate('ProductDetail', { id: p.id })}
                  style={styles.productRow}
                >
                  <Image source={{ uri: p.image }} style={styles.productThumb} />
                  <View style={styles.productInfo}>
                    <Text style={styles.productTitle} numberOfLines={2}>{p.title}</Text>
                    <Text style={styles.productMeta} numberOfLines={1}>{p.tab}</Text>
                    <View style={styles.productFooter}>
                      <View>
                        {q === 0 ? (
                          <TouchableOpacity
                            onPress={(e) => { e.stopPropagation(); setQty({ ...qty, [p.id]: 1 }); }}
                            style={styles.addBtn}
                          >
                            <Text style={styles.addTxt}>+ أضف</Text>
                          </TouchableOpacity>
                        ) : (
                          <View style={styles.stepper}>
                            <TouchableOpacity
                              onPress={(e) => { e.stopPropagation(); setQty({ ...qty, [p.id]: q + 1 }); }}
                              style={styles.stepBtn}
                            >
                              <Text style={styles.stepTxt}>+</Text>
                            </TouchableOpacity>
                            <Text style={styles.stepNum}>{q}</Text>
                            <TouchableOpacity
                              onPress={(e) => { e.stopPropagation(); setQty({ ...qty, [p.id]: Math.max(0, q - 1) }); }}
                              style={styles.stepBtn}
                            >
                              <Text style={styles.stepTxt}>−</Text>
                            </TouchableOpacity>
                          </View>
                        )}
                      </View>
                      <Text style={styles.productPrice}>{p.price} ﷼</Text>
                    </View>
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Reviews */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>التقييمات</Text>
          <FlatList
            horizontal
            inverted
            showsHorizontalScrollIndicator={false}
            data={REVIEWS}
            keyExtractor={(r) => r.id}
            contentContainerStyle={{ gap: spacing.md, paddingVertical: spacing.sm }}
            renderItem={({ item }) => (
              <View style={styles.reviewCard}>
                <View style={styles.reviewHead}>
                  <Text style={styles.reviewDate}>{item.date}</Text>
                  <View style={styles.reviewStarsRow}>
                    {[1,2,3,4,5].map((s) => <StarFilledSvg key={s} size={13} color={s <= item.rating ? colors.star : colors.border} />)}
                  </View>
                </View>
                <Text style={styles.reviewText} numberOfLines={4}>{item.text}</Text>
                <Text style={styles.reviewUser}>{item.user}</Text>
              </View>
            )}
          />
          <View style={{ alignItems: 'center', marginTop: spacing.sm }}>
            <TouchableOpacity style={styles.morePill}>
              <Text style={styles.moreText}>عرض كل التقييمات</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.footerLinks}>
          <TouchableOpacity style={styles.footerLinkRow}>
            <HeadphonesSvg size={16} color={colors.primary} />
            <Text style={styles.linkText}>تواصل مع الدعم ؟</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.footerLinkRow}>
            <WarningSvg size={16} color={colors.destructive} />
            <Text style={[styles.linkText, { color: colors.destructive }]}>ابلاغ عن مشكلة</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Delivery minimum notice (expandable) */}
      {deliveryOpen && (
        <View style={styles.deliveryNotice}>
          <Text style={styles.deliveryNoticeText}>
            خدمة التوصيل متاحة عند بلوغ الحد الأدنى لقيمة الطلب 100 ﷼. يرجى إضافة أصناف أخرى لإكمال الطلب.
          </Text>
        </View>
      )}

      {/* Bottom cart bar */}
      <View style={styles.cartBar}>
        <TouchableOpacity style={styles.deliveryMinRow} onPress={() => setDeliveryOpen(!deliveryOpen)}>
          <ChevDownSvg size={14} color={colors.textMuted} up={deliveryOpen} />
          <Text style={styles.deliveryMin}>أضف ﷼ 20 لاتمام طلب التوصيل</Text>
          <ScooterSvg size={18} color={colors.primary} />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.cartBtn}
          onPress={() => navigation.navigate('Cart')}
        >
          <View style={styles.cartBadge}><Text style={styles.cartBadgeTxt}>{totalQty > 0 ? totalQty : cartCount}</Text></View>
          <Text style={styles.cartTxt}>السلة</Text>
          <CartSvg size={20} color={colors.white} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.surface },

  heroTop: { position: 'absolute', top: spacing.md, left: spacing.md, right: spacing.md, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  heroLeft: { flexDirection: 'row', gap: spacing.sm },
  iconBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(255,255,255,0.9)', alignItems: 'center', justifyContent: 'center' },
  supportPill: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: 'rgba(255,255,255,0.9)', borderRadius: radii.pill, paddingHorizontal: 12, paddingVertical: 6 },
  supportTxt: { fontSize: fontSizes.sm, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary, textAlign: 'right' },
  chev: { fontSize: 22, color: colors.textPrimary, fontFamily: 'Tajawal_700Bold' },
  dots: { position: 'absolute', bottom: spacing.md, alignSelf: 'center', flexDirection: 'row', gap: 6 },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: 'rgba(255,255,255,0.5)' },
  dotActive: { width: 22, backgroundColor: colors.white },

  sheet: { backgroundColor: colors.white, marginHorizontal: spacing.lg, marginTop: -28, padding: spacing.lg, borderRadius: radii.lg, ...shadow.card },
  sheetTopRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, marginBottom: spacing.sm },
  catIcon: { width: 52, height: 52, borderRadius: 26, backgroundColor: colors.surface },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  verified: { alignItems: 'center', justifyContent: 'center' },
  name: { fontSize: fontSizes.lg, fontFamily: 'Tajawal_800ExtraBold', color: colors.textPrimary, textAlign: 'right' },
  locRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 2 },
  loc: { fontSize: fontSizes.sm, color: colors.textSecondary, textAlign: 'right' },
  cuisines: { fontSize: fontSizes.sm, color: colors.textSecondary, textAlign: 'right', marginTop: spacing.sm, lineHeight: 20 },

  stats: { flexDirection: 'row', marginTop: spacing.lg, gap: spacing.sm },
  statCard: { flex: 1, paddingVertical: spacing.md, alignItems: 'center', borderRadius: radii.md, backgroundColor: colors.primarySoftAlt },
  statValRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  statIcon: { fontSize: 14 },
  statValue: { fontSize: fontSizes.md, fontFamily: 'Tajawal_800ExtraBold', color: colors.textPrimary, textAlign: 'center' },
  statLabel: { fontSize: fontSizes.sm, color: colors.textSecondary, marginTop: 2, textAlign: 'center' },

  desc: { fontSize: fontSizes.sm, color: colors.textSecondary, textAlign: 'right', marginTop: spacing.md, lineHeight: 20 },
  moreInline: { color: colors.primary, fontFamily: 'Tajawal_700Bold', textAlign: 'right', marginTop: 4 },

  section: { paddingHorizontal: spacing.lg, marginTop: spacing.xl },
  sectionTitle: { fontSize: fontSizes.xl, fontFamily: 'Tajawal_800ExtraBold', textAlign: 'right', color: colors.textPrimary, marginBottom: spacing.sm },

  filterRow: { flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.md },
  filterPill: { paddingHorizontal: spacing.md, paddingVertical: 6, borderRadius: radii.pill, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.white },
  filterPillTxt: { fontSize: fontSizes.sm, color: colors.textPrimary, fontFamily: 'Tajawal_700Bold', textAlign: 'center' },

  productRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingVertical: spacing.md, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.border },
  productThumb: { width: 72, height: 72, borderRadius: radii.md, backgroundColor: colors.border, flexShrink: 0 },
  productInfo: { flex: 1 },
  productTitle: { fontSize: fontSizes.md, fontFamily: 'Tajawal_700Bold', textAlign: 'right', color: colors.textPrimary },
  productMeta: { fontSize: fontSizes.xs, color: colors.textSecondary, textAlign: 'right', marginTop: 2 },
  productFooter: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: spacing.sm },
  productPrice: { fontSize: fontSizes.md, fontFamily: 'Tajawal_800ExtraBold', color: colors.textPrimary, textAlign: 'right' },
  addBtn: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: spacing.md, paddingVertical: 6, borderRadius: radii.pill, borderWidth: 1, borderColor: colors.primary },
  addTxt: { color: colors.primary, fontFamily: 'Tajawal_700Bold', fontSize: fontSizes.sm },
  stepper: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  stepBtn: { width: 28, height: 28, borderRadius: 6, borderWidth: 1, borderColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  stepTxt: { color: colors.primary, fontFamily: 'Tajawal_800ExtraBold', fontSize: fontSizes.lg },
  stepNum: { fontFamily: 'Tajawal_800ExtraBold', color: colors.textPrimary, fontSize: fontSizes.md, minWidth: 20, textAlign: 'center' },

  reviewCard: { width: 260, backgroundColor: colors.white, padding: spacing.md, borderRadius: radii.lg, borderWidth: 1, borderColor: colors.border },
  reviewHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  reviewStarsRow: { flexDirection: 'row', gap: 2 },
  reviewStars: { fontSize: 14, color: colors.star },
  reviewDate: { fontSize: fontSizes.xs, color: colors.textMuted, textAlign: 'right' },
  reviewText: { fontSize: fontSizes.sm, color: colors.textPrimary, textAlign: 'right', marginTop: spacing.sm, lineHeight: 20 },
  reviewUser: { fontSize: fontSizes.sm, color: colors.primary, textAlign: 'right', marginTop: spacing.sm, fontFamily: 'Tajawal_700Bold' },
  morePill: { backgroundColor: colors.surface, paddingHorizontal: spacing.lg, paddingVertical: spacing.sm, borderRadius: radii.pill },
  moreText: { color: colors.textPrimary, fontFamily: 'Tajawal_700Bold', fontSize: fontSizes.sm },

  footerLinks: { paddingHorizontal: spacing.lg, marginTop: spacing.xl, gap: spacing.sm, alignItems: 'center' },
  footerLinkRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  linkText: { color: colors.primary, fontFamily: 'Tajawal_700Bold', fontSize: fontSizes.md, textAlign: 'center' },

  deliveryNotice: {
    backgroundColor: colors.primarySoft,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.sm,
    padding: spacing.md,
    borderRadius: radii.md,
  },
  deliveryNoticeText: { fontSize: fontSizes.sm, color: colors.textPrimary, textAlign: 'right', lineHeight: 20 },

  cartBar: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingBottom: 24,
  },
  deliveryMinRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    gap: spacing.sm,
  },
  deliveryChev: { fontSize: 14, color: colors.textMuted },
  deliveryMin: { flex: 1, fontSize: fontSizes.sm, color: colors.textPrimary, textAlign: 'right', fontFamily: 'Tajawal_700Bold' },
  deliveryIcon: { fontSize: 18 },
  cartBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    margin: spacing.md,
    backgroundColor: colors.primary,
    borderRadius: radii.pill,
    paddingVertical: spacing.md,
  },
  cartBadge: { backgroundColor: colors.white, width: 22, height: 22, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  cartBadgeTxt: { color: colors.primary, fontFamily: 'Tajawal_800ExtraBold', fontSize: fontSizes.xs },
  cartTxt: { color: colors.white, fontFamily: 'Tajawal_800ExtraBold', fontSize: fontSizes.md },
});