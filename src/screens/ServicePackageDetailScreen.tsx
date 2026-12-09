import { DEMO_IMAGE_URI } from '../data/demoImage';
import React, { useState } from 'react';
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity,
  Dimensions, Image, Modal,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path, Circle, Rect } from 'react-native-svg';
import { colors, radii, spacing, fontSizes, shadow } from '../theme';
import { PROVIDERS, REVIEWS } from '../data/mock';
import type { RootStackScreenProps } from '../navigation/types';

const { width: SW } = Dimensions.get('window');

// ─── SVG ICONS ─────────────────────────────────────────────

const HeartSvg = ({ size = 20, filled = false }: { size?: number; filled?: boolean }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? colors.primary : 'none'}>
    <Path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
      stroke={filled ? colors.primary : '#fff'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const ShareSvg = ({ size = 18, color = '#fff' }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Circle cx="18" cy="5" r="3" stroke={color} strokeWidth="1.8" />
    <Circle cx="6" cy="12" r="3" stroke={color} strokeWidth="1.8" />
    <Circle cx="18" cy="19" r="3" stroke={color} strokeWidth="1.8" />
    <Path d="M8.59 13.51l6.83 3.98M15.41 6.51l-6.82 3.98" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
  </Svg>
);

const BackChevSvg = ({ size = 22, color = colors.textPrimary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M9 18l6-6-6-6" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const StarFilledSvg = ({ size = 13, color = colors.accent }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <Path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </Svg>
);

const StarOutlineSvg = ({ size = 20, color = '#DDD' }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
      stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const ClockSvg = ({ size = 14, color = colors.textSecondary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Circle cx="12" cy="12" r="10" stroke={color} strokeWidth="1.6" />
    <Path d="M12 6v6l4 2" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
  </Svg>
);

const PeopleSvg = ({ size = 14, color = colors.textSecondary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    <Circle cx="9" cy="7" r="4" stroke={color} strokeWidth="1.5" />
    <Path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
  </Svg>
);

const CookingPotSvg = ({ size = 22, color = colors.accent }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M4 9h16" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
    <Path d="M5 9v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
    <Path d="M2 9h20M9 5v4M12 3v6M15 5v4" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
  </Svg>
);

const GoldBadgeSvg = ({ size = 16 }: { size?: number }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M12 2l2.4 5.4L20 8.9l-4 4.2.94 5.9L12 16.4l-4.94 2.6.94-5.9-4-4.2 5.6-1.5z"
      fill="#E0A800" stroke="#E0A800" strokeWidth="0.5" />
    <Path d="M9 12l2 2 4-4" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const CheckedBoxSvg = ({ size = 18, checked = true }: { size?: number; checked?: boolean }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Rect x="3" y="3" width="18" height="18" rx="4" fill={checked ? colors.primary : 'none'}
      stroke={checked ? colors.primary : colors.border} strokeWidth="1.6" />
    {checked && <Path d="M7 12l4 4 6-7" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />}
  </Svg>
);

const ChevRightSvg = ({ size = 16, color = colors.textSecondary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M9 18l6-6-6-6" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const HeadphonesSvg = ({ size = 18, color = colors.primary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M3 18v-6a9 9 0 0 1 18 0v6" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
    <Path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"
      stroke={color} strokeWidth="1.8" strokeLinecap="round" />
  </Svg>
);

const WarnSvg = ({ size = 18, color = colors.destructive }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"
      stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M12 9v4M12 17h.01" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
  </Svg>
);

const MinusSvg = ({ size = 16, color = colors.textPrimary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M5 12h14" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
  </Svg>
);

const PlusSvg = ({ size = 16, color = colors.white }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M12 5v14M5 12h14" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
  </Svg>
);

// ─── MOCK PACKAGE DATA ─────────────────────────────────────

const PACKAGES_DETAIL: Record<string, {
  id: string; title: string; subtitle: string; image: string;
  price: number; rating: number; reviewsCount: number; capacity: number; prepHours: number;
  description: string;
}> = {
  pk1: {
    id: 'pk1',
    title: 'باقة بوفيه ايطالي من النوع المتميز',
    subtitle: 'مطبخ شرقي • أطعمة نباتية',
    image: DEMO_IMAGE_URI,
    price: 80,
    rating: 4.5,
    reviewsCount: 42,
    capacity: 100,
    prepHours: 8,
    description: 'لوريم إيبسوم دولور سيت أميت، كونسيكتيتور أديبيسيسينغ إيليت. سيدي دو إيوسمود تيمبور إنسيديديونت أوت لابوري إت دولوري ماغنا أليكوا. أويت إنيم أد منيم فينيام، كيوس نوسترود إيكسيرسيتيشن أولامكو لابوريس نيسي أليكوا إيكس أيا كوموو كونسيكوات.',
  },
  pk2: {
    id: 'pk2',
    title: 'باقة بوفيه أطباق و مقبلات عشاء',
    subtitle: 'أطباق شرقية • عشاء',
    image: DEMO_IMAGE_URI,
    price: 120,
    rating: 4.3,
    reviewsCount: 28,
    capacity: 50,
    prepHours: 6,
    description: 'مجموعة متنوعة من أطباق المقبلات العربية والشرقية مع صلصات متنوعة ومقدمة بأعلى مستويات الجودة.',
  },
  pk3: {
    id: 'pk3',
    title: 'باقة بوفيه كاملة للمناسبات الكبرى',
    subtitle: 'مطبخ عالمي • مناسبات',
    image: DEMO_IMAGE_URI,
    price: 200,
    rating: 4.7,
    reviewsCount: 56,
    capacity: 200,
    prepHours: 12,
    description: 'باقة شاملة تتضمن جميع الأطباق الرئيسية والمقبلات والحلويات مع خدمة كاملة للمناسبات الكبرى.',
  },
};

const ADDONS = [
  { id: 'a1', title: 'مشروبات ل 100 ضيف', price: 400, checked: true },
  { id: 'a2', title: 'كراسي x10', price: 380, checked: true },
  { id: 'a3', title: 'طاولة طعام 1x', price: 100, checked: true },
  { id: 'a4', title: 'إضاءة تزيينية', price: 250, checked: false },
];

const FACILITIES = [
  { id: 'f1', title: 'تجهيزات بوفيه', sub: '' },
  { id: 'f2', title: 'مقدمو خدمة رجال و نساء', sub: 'اختياري بالاضافات' },
  { id: 'f3', title: 'سخانات x2', sub: '' },
];

// ─── MAIN SCREEN ───────────────────────────────────────────

export const ServicePackageDetailScreen: React.FC<RootStackScreenProps<'ServicePackageDetail'>> = ({ navigation, route }) => {
  const insets = useSafeAreaInsets();
  const [isFav, setIsFav] = useState(false);
  const [currentImg, setCurrentImg] = useState(0);
  const [qty, setQty] = useState(1);
  const [expandDesc, setExpandDesc] = useState(false);
  const [expandCancel, setExpandCancel] = useState(false);
  const [addons, setAddons] = useState(ADDONS);
  const [showAllAddons, setShowAllAddons] = useState(false);
  const [deliverySheetOpen, setDeliverySheetOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const DELIVERY_DATES = ['اليوم', 'غداً', '+ يومين', '+ 3 أيام'];
  const DELIVERY_TIMES = ['10:00 ص', '11:00 ص', '12:00 م', '1:00 م', '2:00 م', '3:00 م', '4:00 م', '5:00 م'];

  const pkgId = route.params.id;
  const pkg = PACKAGES_DETAIL[pkgId] ?? PACKAGES_DETAIL['pk1'];
  const providerId = route.params.providerId ?? 'p1';
  const provider = PROVIDERS.find(p => p.id === providerId) ?? PROVIDERS[0];

  const heroImages = [pkg.image, ...provider.heroImages.slice(1, 3)];
  const displayedAddons = showAllAddons ? addons : addons.slice(0, 3);

  const toggleAddon = (id: string) => {
    setAddons(prev => prev.map(a => a.id === id ? { ...a, checked: !a.checked } : a));
  };

  const totalPrice = pkg.price * qty + addons.filter(a => a.checked).reduce((s, a) => s + a.price, 0);

  return (
    <View style={s.root}>
      <ScrollView showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 + insets.bottom }}>

        {/* HERO */}
        <View style={s.heroWrap}>
          <ScrollView horizontal pagingEnabled showsHorizontalScrollIndicator={false}
            onScroll={e => setCurrentImg(Math.round(e.nativeEvent.contentOffset.x / SW))}
            scrollEventThrottle={16}>
            {heroImages.map((uri, i) => (
              <Image key={i} source={{ uri }} style={s.heroImg} resizeMode="cover" />
            ))}
          </ScrollView>
          <View style={s.dotsRow}>
            {heroImages.map((_, i) => (
              <View key={i} style={[s.dot, i === currentImg && s.dotActive]} />
            ))}
          </View>
          <View style={[s.heroActions, { top: insets.top + 12 }]}>
            <TouchableOpacity style={s.heroBtn} onPress={() => navigation.goBack()} activeOpacity={0.8}>
              <BackChevSvg size={20} color={colors.textPrimary} />
            </TouchableOpacity>
          </View>
          <View style={[s.heroActionsLeft, { top: insets.top + 12 }]}>
            <TouchableOpacity style={s.heroBtn} onPress={() => setIsFav(f => !f)} activeOpacity={0.8}>
              <HeartSvg size={20} filled={isFav} />
            </TouchableOpacity>
            <TouchableOpacity style={s.heroBtn} activeOpacity={0.8}>
              <ShareSvg size={17} color={colors.textPrimary} />
            </TouchableOpacity>
          </View>
        </View>

        {/* MAIN INFO */}
        <View style={s.mainInfo}>
          <Text style={s.subtitle}>{pkg.subtitle}</Text>
          <Text style={s.title}>{pkg.title}</Text>

          {/* Provider row */}
          <View style={s.providerRow}>
            <View style={s.providerIconCircle}>
              <CookingPotSvg size={18} color={colors.accent} />
            </View>
            <GoldBadgeSvg size={15} />
            <Text style={s.providerName}>{provider.name}</Text>
          </View>

          {/* Stats row */}
          <View style={s.statsRow}>
            <View style={s.statChip}>
              <StarFilledSvg size={12} />
              <Text style={s.statTxt}>{pkg.rating}</Text>
            </View>
            <View style={s.statDot} />
            <View style={s.statChip}>
              <ClockSvg size={12} />
              <Text style={s.statTxt}>الطلب {pkg.prepHours} ساعات مسبقاً</Text>
            </View>
            <View style={s.statDot} />
            <View style={s.statChip}>
              <PeopleSvg size={12} />
              <Text style={s.statTxt}>{pkg.capacity} ضيف</Text>
            </View>
          </View>

          {/* Delivery time row */}
          <TouchableOpacity style={s.deliveryRow} onPress={() => setDeliverySheetOpen(true)} activeOpacity={0.8}>
            <View style={s.deliveryRight}>
              <ClockSvg size={16} color={colors.primary} />
              <Text style={s.deliveryLabel}>وقت التسليم</Text>
            </View>
            <View style={s.deliveryLeft}>
              <Text style={s.deliveryValue}>
                {selectedDate && selectedTime
                  ? `${selectedDate} - ${selectedTime}`
                  : 'اختر الوقت المناسب'}
              </Text>
              <ChevRightSvg size={14} color={colors.textMuted} />
            </View>
          </TouchableOpacity>

          {/* Description */}
          <View style={s.section}>
            <Text style={s.sectionTitle}>تفاصيل البوفيه</Text>
            <Text style={s.descTxt} numberOfLines={expandDesc ? undefined : 4}>
              {pkg.description}
            </Text>
            <TouchableOpacity onPress={() => setExpandDesc(v => !v)} activeOpacity={0.7}>
              <Text style={s.moreLink}>{expandDesc ? 'أقل' : 'المزيد'}</Text>
            </TouchableOpacity>
          </View>

          {/* Facilities */}
          <View style={s.section}>
            <Text style={s.sectionTitle}>المرافق</Text>
            {FACILITIES.map(f => (
              <View key={f.id} style={s.facilityRow}>
                <View style={s.facilityDot} />
                <View style={{ flex: 1 }}>
                  <Text style={s.facilityTitle}>{f.title}</Text>
                  {!!f.sub && <Text style={s.facilitySub}>{f.sub}</Text>}
                </View>
              </View>
            ))}
          </View>

          {/* Addons */}
          <View style={s.section}>
            <Text style={s.sectionTitle}>الاضافات</Text>
            {displayedAddons.map(a => (
              <TouchableOpacity key={a.id} style={s.addonRow} onPress={() => toggleAddon(a.id)} activeOpacity={0.8}>
                <Text style={s.addonPrice}>﷼{a.price}</Text>
                <Text style={s.addonTitle}>{a.title}</Text>
                <CheckedBoxSvg size={20} checked={a.checked} />
              </TouchableOpacity>
            ))}
            {!showAllAddons && addons.length > 3 && (
              <TouchableOpacity style={s.showAllBtn} onPress={() => setShowAllAddons(true)} activeOpacity={0.7}>
                <Text style={s.showAllTxt}>عرض الكل ({addons.length})</Text>
              </TouchableOpacity>
            )}
          </View>

          {/* Cancellation */}
          <View style={s.section}>
            <TouchableOpacity style={s.expandHeader} onPress={() => setExpandCancel(v => !v)} activeOpacity={0.8}>
              <ChevRightSvg size={16} color={colors.textSecondary} />
              <Text style={s.sectionTitle}>سياسة الالغاء</Text>
            </TouchableOpacity>
            {expandCancel && (
              <Text style={s.cancelTxt}>
                يمكنك إلغاء الحجز مجاناً خلال 48 ساعة من وقت الحجز.
                بعد ذلك، قد يتم احتساب رسوم الإلغاء وفقاً للشروط والأحكام.
              </Text>
            )}
          </View>

          {/* Reviews */}
          <View style={s.section}>
            <Text style={s.sectionTitle}>التقييمات</Text>
            {REVIEWS.slice(0, 1).map(r => (
              <View key={r.id} style={s.reviewCard}>
                <View style={s.reviewStars}>
                  {[1, 2, 3, 4, 5].map(n => (
                    <StarFilledSvg key={n} size={14} color={n <= r.rating ? colors.accent : colors.border} />
                  ))}
                </View>
                <Text style={s.reviewTxt} numberOfLines={3}>{r.text}</Text>
                <Text style={s.reviewUser}>{r.user} · {r.date}</Text>
              </View>
            ))}
            <TouchableOpacity activeOpacity={0.7}>
              <Text style={s.moreLink}>عرض كل التقييمات</Text>
            </TouchableOpacity>
          </View>

          {/* Support / Report */}
          <View style={s.supportRow}>
            <TouchableOpacity style={s.supportBtn} activeOpacity={0.7}>
              <HeadphonesSvg size={16} color={colors.primary} />
              <Text style={s.supportTxt}>تواصل مع الدعم</Text>
            </TouchableOpacity>
            <View style={s.supportDivider} />
            <TouchableOpacity style={s.supportBtn} activeOpacity={0.7}>
              <WarnSvg size={16} color={colors.destructive} />
              <Text style={[s.supportTxt, { color: colors.destructive }]}>ابلاغ عن مشكلة</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* BOTTOM BAR */}
      <View style={[s.bottomBar, { paddingBottom: insets.bottom + 8 }]}>
        {/* Qty controls */}
        <View style={s.qtyWrap}>
          <TouchableOpacity style={s.qtyBtn} onPress={() => setQty(q => Math.max(1, q - 1))} activeOpacity={0.7}>
            <MinusSvg size={16} color={colors.textPrimary} />
          </TouchableOpacity>
          <Text style={s.qtyTxt}>{qty}</Text>
          <TouchableOpacity style={[s.qtyBtn, s.qtyBtnPrimary]} onPress={() => setQty(q => q + 1)} activeOpacity={0.7}>
            <PlusSvg size={16} color={colors.white} />
          </TouchableOpacity>
        </View>

        {/* Add to cart */}
        <TouchableOpacity
          style={s.addBtn}
          onPress={() => navigation.navigate('ServiceCart')}
          activeOpacity={0.85}
        >
          <Text style={s.addBtnTxt}>أضف للسلة  •  ﷼ {totalPrice}</Text>
        </TouchableOpacity>
      </View>
      {/* Delivery Time Modal */}
      <Modal
        visible={deliverySheetOpen}
        transparent
        animationType="slide"
        onRequestClose={() => setDeliverySheetOpen(false)}
      >
        <TouchableOpacity
          style={ds.overlay}
          onPress={() => setDeliverySheetOpen(false)}
          activeOpacity={1}
        />
        <View style={[ds.sheet, { paddingBottom: insets.bottom + spacing.xl }]}>
          <View style={ds.dragHandle} />
          <Text style={ds.title}>وقت التسليم</Text>

          {/* Date chips */}
          <Text style={ds.subLabel}>اختر اليوم</Text>
          <View style={ds.chipsRow}>
            {DELIVERY_DATES.map(d => (
              <TouchableOpacity
                key={d}
                style={[ds.chip, selectedDate === d && ds.chipActive]}
                onPress={() => setSelectedDate(d)}
                activeOpacity={0.8}
              >
                <Text style={[ds.chipTxt, selectedDate === d && ds.chipTxtActive]}>{d}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Time slots */}
          <Text style={ds.subLabel}>اختر الوقت</Text>
          <View style={ds.timesGrid}>
            {DELIVERY_TIMES.map(t => (
              <TouchableOpacity
                key={t}
                style={[ds.timeChip, selectedTime === t && ds.chipActive]}
                onPress={() => setSelectedTime(t)}
                activeOpacity={0.8}
              >
                <Text style={[ds.chipTxt, selectedTime === t && ds.chipTxtActive]}>{t}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Confirm */}
          <TouchableOpacity
            style={[ds.confirmBtn, (!selectedDate || !selectedTime) && ds.confirmDisabled]}
            onPress={() => {
              if (selectedDate && selectedTime) setDeliverySheetOpen(false);
            }}
            activeOpacity={0.85}
          >
            <Text style={ds.confirmTxt}>تأكيد</Text>
          </TouchableOpacity>
        </View>
      </Modal>
    </View>
  );
};

// ─── DELIVERY SHEET STYLES ────────────────────────────
const ds = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  sheet: {
    backgroundColor: colors.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  dragHandle: {
    width: 40, height: 4, borderRadius: 2,
    backgroundColor: '#D0D0D0',
    alignSelf: 'center',
    marginBottom: spacing.md,
  },
  title: {
    fontSize: fontSizes.xl, fontFamily: 'Tajawal_700Bold',
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  subLabel: {
    fontSize: fontSizes.sm, fontFamily: 'Tajawal_700Bold',
    color: colors.textSecondary,
    textAlign: 'right',
    marginBottom: spacing.sm,
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    justifyContent: 'flex-start',
    marginBottom: spacing.lg,
  },
  timesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    justifyContent: 'flex-start',
    marginBottom: spacing.xl,
  },
  chip: {
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: radii.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.white,
  },
  timeChip: {
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: radii.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.white,
    minWidth: 70,
    alignItems: 'center',
  },
  chipActive: {
    backgroundColor: colors.primarySoft,
    borderColor: colors.primary,
  },
  chipTxt: {
    fontSize: fontSizes.sm,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  chipTxtActive: {
    color: colors.primary,
    fontFamily: 'Tajawal_700Bold',
  },
  confirmBtn: {
    backgroundColor: colors.primary,
    borderRadius: radii.lg,
    paddingVertical: spacing.md + 2,
    alignItems: 'center',
  },
  confirmDisabled: {
    backgroundColor: '#E8E8E8',
  },
  confirmTxt: {
    fontSize: fontSizes.md,
    fontFamily: 'Tajawal_700Bold',
    color: colors.white,
  },
});

// ─── STYLES ────────────────────────────────────────────────

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  heroWrap: { width: SW, height: 270, backgroundColor: colors.surface },
  heroImg: { width: SW, height: 270 },
  dotsRow: {
    position: 'absolute', bottom: 14, left: 0, right: 0,
    flexDirection: 'row', justifyContent: 'center', gap: 5,
  },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: 'rgba(255,255,255,0.5)' },
  dotActive: { width: 20, backgroundColor: '#fff' },
  heroActions: {
    position: 'absolute', right: 16, flexDirection: 'row', gap: 8,
  },
  heroActionsLeft: {
    position: 'absolute', left: 16, flexDirection: 'row', gap: 8,
  },
  heroBtn: {
    width: 38, height: 38, borderRadius: 19,
    backgroundColor: 'rgba(255,255,255,0.9)',
    alignItems: 'center', justifyContent: 'center',
  },
  mainInfo: {
    backgroundColor: colors.white,
    marginHorizontal: spacing.lg,
    marginTop: -24,
    borderRadius: radii.xl,
    padding: spacing.lg,
    ...shadow.card,
  },
  subtitle: {
    fontSize: fontSizes.xs,
    color: colors.textMuted,
    textAlign: 'right',
    marginBottom: 4,
  },
  title: {
    fontSize: fontSizes.xl,
    fontFamily: 'Tajawal_700Bold',
    color: colors.textPrimary,
    textAlign: 'right',
    lineHeight: 30,
    marginBottom: spacing.sm,
  },
  providerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: 6,
    marginBottom: spacing.sm,
  },
  providerIconCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  providerName: {
    fontSize: fontSizes.sm,
    color: colors.textPrimary,
    fontFamily: 'Tajawal_700Bold',
    textDecorationLine: 'underline',
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: 6,
    backgroundColor: colors.surface,
    borderRadius: radii.sm,
    padding: spacing.sm,
    marginBottom: spacing.md,
  },
  statChip: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  statTxt: { fontSize: fontSizes.xs, color: colors.textSecondary },
  statDot: { width: 3, height: 3, borderRadius: 2, backgroundColor: colors.textMuted },
  deliveryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 2,
    marginTop: spacing.sm,
    marginBottom: spacing.sm,
  },
  deliveryRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  deliveryLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  deliveryLabel: {
    fontSize: fontSizes.sm,
    fontFamily: 'Tajawal_700Bold',
    color: colors.primary,
  },
  deliveryValue: {
    fontSize: fontSizes.sm,
    color: colors.textMuted,
  },
  section: {
    marginTop: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.md,
  },
  sectionTitle: {
    fontSize: fontSizes.lg,
    fontFamily: 'Tajawal_700Bold',
    color: colors.textPrimary,
    textAlign: 'right',
    marginBottom: spacing.sm,
  },
  descTxt: {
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
  facilityRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    marginBottom: 8,
  },
  facilityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.primary,
    marginTop: 5,
  },
  facilityTitle: {
    fontSize: fontSizes.sm,
    color: colors.textPrimary,
    textAlign: 'right',
  },
  facilitySub: {
    fontSize: fontSizes.xs,
    color: colors.textMuted,
    textAlign: 'right',
  },
  addonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  addonPrice: {
    fontSize: fontSizes.sm,
    color: colors.primary,
    fontFamily: 'Tajawal_700Bold',
    marginRight: 'auto' as any,
  },
  addonTitle: {
    flex: 1,
    fontSize: fontSizes.sm,
    color: colors.textPrimary,
    textAlign: 'right',
  },
  showAllBtn: {
    alignItems: 'center',
    paddingTop: spacing.sm,
  },
  showAllTxt: {
    fontSize: fontSizes.sm,
    color: colors.primary,
    textDecorationLine: 'underline',
  },
  expandHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: 6,
    marginBottom: spacing.sm,
  },
  cancelTxt: {
    fontSize: fontSizes.sm,
    color: colors.textSecondary,
    textAlign: 'right',
    lineHeight: 22,
  },
  reviewCard: {
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
    alignItems: 'flex-start',
  },
  reviewStars: { flexDirection: 'row', gap: 2, marginBottom: 6 },
  reviewTxt: { fontSize: fontSizes.sm, color: colors.textSecondary, textAlign: 'right', lineHeight: 20 },
  reviewUser: { fontSize: fontSizes.xs, color: colors.textMuted, textAlign: 'right', marginTop: 6 },
  supportRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    marginTop: spacing.xl,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  supportBtn: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  supportTxt: { fontSize: fontSizes.sm, color: colors.primary, textDecorationLine: 'underline' },
  supportDivider: { width: 1, height: 24, backgroundColor: colors.border },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.white,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    gap: spacing.md,
  },
  qtyWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: colors.surface,
    borderRadius: radii.pill,
    paddingHorizontal: 4,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: colors.border,
  },
  qtyBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white,
  },
  qtyBtnPrimary: { backgroundColor: colors.primary },
  qtyTxt: { fontSize: fontSizes.lg, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary, minWidth: 24, textAlign: 'center' },
  addBtn: {
    flex: 1,
    backgroundColor: colors.primary,
    borderRadius: radii.pill,
    paddingVertical: 14,
    alignItems: 'center',
  },
  addBtnTxt: { fontSize: fontSizes.lg, fontFamily: 'Tajawal_700Bold', color: colors.white },
});

export default ServicePackageDetailScreen;
