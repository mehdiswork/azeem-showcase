import React, { useState, useRef, useEffect } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView,
  Image, Animated,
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
const ShareSvg = ({ size = 20, color = colors.textSecondary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M16 6l-4-4-4 4" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <Line x1="12" y1="2" x2="12" y2="15" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
  </Svg>
);
const HeadphoneSvg = ({ size = 20, color = colors.textSecondary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M3 18v-6a9 9 0 0 1 18 0v6" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3z" stroke={color} strokeWidth="1.8" />
    <Path d="M3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" stroke={color} strokeWidth="1.8" />
  </Svg>
);
const CalendarSvg = ({ size = 16, color = colors.primary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Rect x="3" y="4" width="18" height="18" rx="2" stroke={color} strokeWidth="1.6" />
    <Line x1="3" y1="9" x2="21" y2="9" stroke={color} strokeWidth="1.6" />
    <Line x1="8" y1="2" x2="8" y2="6" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
    <Line x1="16" y1="2" x2="16" y2="6" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
  </Svg>
);
const GuestsSvg = ({ size = 16, color = colors.primary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    <Circle cx="9" cy="7" r="4" stroke={color} strokeWidth="1.6" />
    <Path d="M23 21v-2a4 4 0 0 0-3-3.87" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M16 3.13a4 4 0 0 1 0 7.75" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);
const PinSvg = ({ size = 14, color = colors.textMuted }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" stroke={color} strokeWidth="1.6" />
    <Circle cx="12" cy="10" r="3" stroke={color} strokeWidth="1.6" />
  </Svg>
);
const StarFilledSvg = ({ size = 14, color = '#F2B100' }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24">
    <Path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill={color} />
  </Svg>
);
const ClockSvg = ({ size = 18, color = '#D97706' }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Circle cx="12" cy="12" r="10" stroke={color} strokeWidth="1.6" />
    <Path d="M12 6v6l4 2" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);
const CheckCircleSvg = ({ size = 18, color = '#059669' }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M22 4L12 14.01l-3-3" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);
const FlagSvg = ({ size = 18, color = colors.destructive }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    <Line x1="4" y1="22" x2="4" y2="15" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
  </Svg>
);
const ApplePayLogoSvg = ({ width = 48, height = 24 }: { width?: number; height?: number }) => (
  <Svg width={width} height={height} viewBox="0 0 48 24" fill="none">
    <Rect width="48" height="24" rx="5" fill="#1A1A1A" />
    <Path d="M14.5 8.5c.6-.8.5-1.6.5-1.6s-.8.1-1.4.7c-.5.5-.6 1.3-.6 1.3s.8 0 1.5-.4z" fill="white" />
    <Path d="M14.4 9.2c-.8-.1-1.5.5-1.9.5-.4 0-1-.4-1.6-.4-1.6 0-3.2 1.4-3.2 3.8 0 1.5.6 3.1 1.3 4.1.6.9 1.2 1.6 2 1.6.8 0 1.1-.5 2.1-.5.9 0 1.2.5 2 .5.8 0 1.3-.7 1.9-1.5.5-.8.8-1.5.8-1.5s-1.7-.7-1.7-2.5c0-1.6 1.3-2.3 1.3-2.3s-.7-1.8-3-1.8z" fill="white" />
    <Path d="M24 7.5h-2v9h1.2v-3.2h1.5c1.5 0 2.5-.9 2.5-2.4 0-1.5-1-2.4-3.2-2.4zm.1 4.6H23.2V8.7h.9c1.2 0 1.8.5 1.8 1.7 0 1.1-.6 1.7-1.8 1.7z" fill="white" />
    <Path d="M30.1 16.6c.7 0 1.4-.3 1.8-.9v.8H33v-4.2c0-1.3-.9-2-2.4-2-1.4 0-2.4.7-2.5 1.9h1.2c.1-.6.6-.9 1.2-.9.8 0 1.2.4 1.2 1v.5l-1.6.1c-1.4.1-2.2.7-2.2 1.8 0 1.1.8 1.9 2.2 1.9zm.4-1c-.7 0-1.2-.3-1.2-1 0-.6.4-.9 1.3-.9l1.3-.1v.5c0 .9-.6 1.5-1.4 1.5z" fill="white" />
    <Path d="M35.5 20c1.2 0 1.8-.5 2.3-1.8L40 10.4h-1.3l-1.6 4.8-1.7-4.8H34l2.3 6-.1.4c-.2.7-.5.9-1.1.9h-.7v1h1.1z" fill="white" />
  </Svg>
);

const MOCK_BOOKINGS = [
  {
    id: 'TICK-1259',
    placeId: 'pl1',
    status: 'pending' as const,
    dateRange: '13 - 14 جانفي 2025',
    nights: 2,
    guests: 50,
    city: 'الرياض',
    pricePerNight: 80,
    taxes: 40,
    paymentRef: '@محمد ****',
    createdAt: '12 جانفي 2025 , 10:00 م',
    cancelPolicy: 'استرجاع كامل ، ستحصل على كامل المبلغ المدفوع.',
  },
  {
    id: 'TICK-1260',
    placeId: 'pl1',
    status: 'completed' as const,
    dateRange: '10 - 11 ديسمبر 2024',
    nights: 2,
    guests: 30,
    city: 'الرياض',
    pricePerNight: 80,
    taxes: 40,
    paymentRef: '@محمد ****',
    createdAt: '9 ديسمبر 2024 , 09:00 ص',
    cancelPolicy: 'استرجاع كامل ، ستحصل على كامل المبلغ المدفوع.',
  },
];

export const BookingDetailScreen: React.FC<RootStackScreenProps<'BookingDetail'>> = ({
  navigation, route,
}) => {
  const insets = useSafeAreaInsets();
  const id = route.params?.id ?? 'TICK-1259';
  const booking = MOCK_BOOKINGS.find(b => b.id === id) ?? MOCK_BOOKINGS[0];
  const place = PLACES.find(p => p.id === booking.placeId) ?? PLACES[0];

  const [rated, setRated] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const toastOpacity = useRef(new Animated.Value(0)).current;
  const navigatedToRating = useRef(false);

  const total = booking.pricePerNight * booking.nights + booking.taxes;
  const nightsLabel = booking.nights === 1 ? 'يوم' : `${booking.nights} ايام`;
  const isPending = booking.status === 'pending';

  const imgSrc = typeof place.images[0] === 'number'
    ? place.images[0]
    : { uri: place.images[0] as string };

  useEffect(() => {
    return navigation.addListener('focus', () => {
      if (navigatedToRating.current) {
        navigatedToRating.current = false;
        setRated(true);
        setShowToast(true);
        Animated.sequence([
          Animated.timing(toastOpacity, { toValue: 1, duration: 300, useNativeDriver: true }),
          Animated.delay(2400),
          Animated.timing(toastOpacity, { toValue: 0, duration: 300, useNativeDriver: true }),
        ]).start(() => setShowToast(false));
      }
    });
  }, [navigation, toastOpacity]);

  return (
    <View style={[s.root, { paddingTop: insets.top }]}>
      {/* HEADER */}
      <View style={s.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={s.backBtn}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
          <ChevRightSvg size={22} color={colors.textPrimary} />
        </TouchableOpacity>
        <View style={s.headerCenter}>
          <Text style={s.headerTitle}>تفاصيل الحجز</Text>
          <Text style={s.headerSub} numberOfLines={1}>#{booking.id}  |  {booking.createdAt}</Text>
        </View>
        <View style={s.headerActions}>
          <TouchableOpacity style={s.actionBtn}>
            <ShareSvg size={19} color={colors.textSecondary} />
          </TouchableOpacity>
          <TouchableOpacity style={s.actionBtn}>
            <HeadphoneSvg size={19} color={colors.textSecondary} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + 32 }}>

        {/* STATUS BANNER */}
        <View style={[s.statusBanner, isPending ? s.bannerPending : s.bannerCompleted]}>
          <Text style={[s.statusText, isPending ? s.statusPendingTxt : s.statusCompletedTxt]}>
            {isPending ? 'في الانتظار' : 'مكتمل'}
          </Text>
          <View style={{ flex: 1 }} />
          {isPending
            ? <ClockSvg size={18} color="#D97706" />
            : <CheckCircleSvg size={18} color="#059669" />}
        </View>

        {/* PLACE CARD */}
        <View style={[s.card, { marginTop: spacing.md }]}>
          <View style={s.placeRow}>
            <View style={s.placeInfo}>
              <Text style={s.placeName} numberOfLines={2}>{place.name}</Text>
              <View style={s.locationRow}>
                <PinSvg size={13} color={colors.textMuted} />
                <Text style={s.locationText}>{booking.city} ، السعودية</Text>
              </View>
              <View style={s.ratingRow}>
                <StarFilledSvg size={13} />
                <Text style={s.ratingText}>{place.rating.toFixed(1)}</Text>
                <Text style={s.reviewsText}>({place.reviewsCount})</Text>
              </View>
            </View>
            <Image source={imgSrc} style={s.placeImg} resizeMode="cover" />
          </View>
        </View>

        {/* BOOKING INFO */}
        <View style={[s.card, { marginTop: spacing.sm }]}>
          <View style={s.infoRow}>
            <View style={s.infoValueWrap}>
              <View style={[s.badge, isPending ? s.badgePending : s.badgeCompleted]}>
                <Text style={[s.badgeTxt, isPending ? s.badgePendingTxt : s.badgeCompletedTxt]}>
                  {isPending ? 'في الانتظار' : 'مكتمل'}
                </Text>
              </View>
              <Text style={s.infoVal}>{booking.dateRange}</Text>
            </View>
            <View style={s.infoLabel}>
              <CalendarSvg size={15} color={colors.primary} />
              <Text style={s.infoLabelTxt}>يوم الحجز</Text>
            </View>
          </View>
          <View style={s.thinDiv} />

          <View style={s.infoRow}>
            <Text style={s.infoVal}>{nightsLabel}</Text>
            <View style={s.infoLabel}>
              <CalendarSvg size={15} color={colors.primary} />
              <Text style={s.infoLabelTxt}>المدة</Text>
            </View>
          </View>
          <View style={s.thinDiv} />

          <View style={s.infoRow}>
            <Text style={s.infoVal}>{booking.guests} ضيف</Text>
            <View style={s.infoLabel}>
              <GuestsSvg size={15} color={colors.primary} />
              <Text style={s.infoLabelTxt}>عدد الضيوف</Text>
            </View>
          </View>
          <View style={s.thinDiv} />

          <View style={s.infoRow}>
            <Text style={s.infoVal}>{booking.city}</Text>
            <View style={s.infoLabel}>
              <PinSvg size={15} color={colors.primary} />
              <Text style={s.infoLabelTxt}>المدينة</Text>
            </View>
          </View>
        </View>

        {/* PAYMENT METHOD */}
        <TouchableOpacity style={[s.card, { marginTop: spacing.sm }]} activeOpacity={0.7}
          onPress={() => navigation.navigate('Payment', { total })}>
          <View style={s.payRow}>
            <ChevRightSvg size={16} color={colors.textMuted} />
            <View style={s.payRight}>
              <ApplePayLogoSvg width={44} height={22} />
              <Text style={s.payRef}>{booking.paymentRef}</Text>
            </View>
            <Text style={s.payLabel}>طريقة الدفع</Text>
          </View>
        </TouchableOpacity>

        {/* PRICE DETAILS */}
        <View style={[s.card, { marginTop: spacing.sm }]}>
          <Text style={s.cardTitle}>تفاصيل الدفع</Text>
          <View style={s.priceRow}>
            <Text style={s.priceVal}>{booking.pricePerNight * booking.nights} ريال</Text>
            <Text style={s.priceLbl}>{booking.pricePerNight} ريال × {nightsLabel}</Text>
          </View>
          <View style={s.thinDiv} />
          <View style={s.priceRow}>
            <Text style={s.priceVal}>{booking.taxes} ريال</Text>
            <Text style={s.priceLbl}>الضرائب والرسوم</Text>
          </View>
          <View style={s.thickDiv} />
          <View style={s.priceRow}>
            <Text style={[s.priceVal, s.totalVal]}>{total} ريال</Text>
            <Text style={[s.priceLbl, s.totalLbl]}>الإجمالي</Text>
          </View>
        </View>

        {/* CANCEL POLICY */}
        <View style={[s.card, { marginTop: spacing.sm }]}>
          <Text style={s.cardTitle}>سياسة الالغاء</Text>
          <Text style={s.policyTxt}>{booking.cancelPolicy}</Text>
          <TouchableOpacity hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
            <Text style={s.link}>تفاصيل</Text>
          </TouchableOpacity>
        </View>

        {/* MANAGEMENT */}
        <View style={[s.card, { marginTop: spacing.sm }]}>
          <Text style={s.cardTitle}>إدارة الحجز</Text>

          <TouchableOpacity style={s.mgmtRow} activeOpacity={0.7}>
            <ChevRightSvg size={16} color={colors.textMuted} />
            <Text style={s.mgmtTxt}>الحصول على الدعم</Text>
            <View style={{ flex: 1 }} />
            <HeadphoneSvg size={20} color={colors.textSecondary} />
          </TouchableOpacity>

          <View style={s.thinDiv} />

          {isPending ? (
            <TouchableOpacity style={s.mgmtRow} activeOpacity={0.7}
              onPress={() => navigation.navigate('CancelBooking', { id: booking.id })}>
              <ChevRightSvg size={16} color={colors.textMuted} />
              <Text style={[s.mgmtTxt, { color: colors.destructive }]}>الغاء الحجز</Text>
              <View style={{ flex: 1 }} />
              <FlagSvg size={20} color={colors.destructive} />
            </TouchableOpacity>
          ) : (
            <>
              <TouchableOpacity style={s.mgmtRow} activeOpacity={rated ? 1 : 0.7}
                onPress={() => {
                  if (!rated) {
                    navigatedToRating.current = true;
                    navigation.navigate('Rating', { type: 'venue' });
                  }
                }}>
                <ChevRightSvg size={16} color={colors.textMuted} />
                <Text style={[s.mgmtTxt, rated ? { color: colors.textMuted } : {}]}>
                  {rated ? 'تم التقييم' : 'تقييم الحجز'}
                </Text>
                <View style={{ flex: 1 }} />
                <StarFilledSvg size={20} color={rated ? colors.textMuted : '#F2B100'} />
              </TouchableOpacity>

              <View style={s.thinDiv} />

              <View style={[s.mgmtRow, { opacity: 0.35 }]}>
                <ChevRightSvg size={16} color={colors.textMuted} />
                <Text style={[s.mgmtTxt, { color: colors.textMuted }]}>الغاء الحجز</Text>
                <View style={{ flex: 1 }} />
                <FlagSvg size={20} color={colors.textMuted} />
              </View>
            </>
          )}
        </View>
      </ScrollView>

      {showToast && (
        <Animated.View style={[s.toast, { opacity: toastOpacity, bottom: insets.bottom + 20 }]}>
          <CheckCircleSvg size={18} color={colors.white} />
          <Text style={s.toastTxt}>تم ارسال التقييم بنجاح</Text>
        </Animated.View>
      )}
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
  headerActions: { flexDirection: 'row', gap: spacing.xs },
  actionBtn: { width: 34, height: 34, alignItems: 'center', justifyContent: 'center' },
  statusBanner: {
    flexDirection: 'row', alignItems: 'center',
    marginHorizontal: spacing.lg, marginTop: spacing.md,
    paddingHorizontal: spacing.md, paddingVertical: spacing.sm,
    borderRadius: radii.md,
  },
  bannerPending: { backgroundColor: '#FEF3C7' },
  bannerCompleted: { backgroundColor: '#D1FAE5' },
  statusText: { fontSize: fontSizes.sm, fontFamily: 'Tajawal_700Bold', textAlign: 'right' },
  statusPendingTxt: { color: '#D97706' },
  statusCompletedTxt: { color: '#059669' },
  card: {
    backgroundColor: colors.white, marginHorizontal: spacing.lg,
    borderRadius: radii.lg, padding: spacing.lg, ...shadow.card,
  },
  cardTitle: {
    fontSize: fontSizes.md, fontFamily: 'Tajawal_700Bold',
    color: colors.textPrimary, marginBottom: spacing.md, textAlign: 'right',
  },
  placeRow: { flexDirection: 'row', gap: spacing.md },
  placeInfo: { flex: 1, alignItems: 'flex-start', gap: 6 },
  placeName: { fontSize: fontSizes.md, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary, textAlign: 'right' },
  locationRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  locationText: { fontSize: fontSizes.xs, color: colors.textMuted, textAlign: 'right' },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  ratingText: { fontSize: fontSizes.sm, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary, textAlign: 'right' },
  reviewsText: { fontSize: fontSizes.xs, color: colors.textMuted, textAlign: 'right' },
  placeImg: { width: 88, height: 88, borderRadius: radii.md },
  infoRow: {
    flexDirection: 'row', alignItems: 'center',
    justifyContent: 'space-between', paddingVertical: spacing.sm,
  },
  infoValueWrap: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  badge: { paddingHorizontal: spacing.sm, paddingVertical: 3, borderRadius: radii.pill },
  badgePending: { backgroundColor: '#FEF3C7' },
  badgeCompleted: { backgroundColor: '#D1FAE5' },
  badgeTxt: { fontSize: fontSizes.xs, fontFamily: 'Tajawal_700Bold', textAlign: 'center' },
  badgePendingTxt: { color: '#D97706' },
  badgeCompletedTxt: { color: '#059669' },
  infoVal: { fontSize: fontSizes.sm, color: colors.textPrimary, fontFamily: 'Tajawal_700Bold', textAlign: 'right' },
  infoLabel: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  infoLabelTxt: { fontSize: fontSizes.sm, color: colors.textSecondary, textAlign: 'right' },
  thinDiv: { height: 1, backgroundColor: colors.border, marginVertical: 2 },
  thickDiv: { height: 1.5, backgroundColor: colors.border, marginVertical: 4 },
  payRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  payLabel: { fontSize: fontSizes.md, color: colors.textSecondary, fontFamily: 'Tajawal_500Medium', textAlign: 'right' },
  payRight: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: spacing.sm, justifyContent: 'flex-start' },
  payRef: { fontSize: fontSizes.sm, color: colors.textPrimary, fontFamily: 'Tajawal_500Medium', textAlign: 'right' },
  priceRow: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingVertical: spacing.sm,
  },
  priceVal: { fontSize: fontSizes.sm, color: colors.textPrimary, fontFamily: 'Tajawal_700Bold', textAlign: 'right' },
  priceLbl: { fontSize: fontSizes.sm, color: colors.textSecondary, textAlign: 'right' },
  totalVal: { fontSize: fontSizes.lg, fontFamily: 'Tajawal_800ExtraBold', color: colors.primary, textAlign: 'right' },
  totalLbl: { fontSize: fontSizes.md, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary, textAlign: 'right' },
  policyTxt: {
    fontSize: fontSizes.sm, color: colors.textSecondary,
    textAlign: 'right', lineHeight: 22, marginBottom: spacing.xs,
  },
  link: {
    fontSize: fontSizes.sm, color: colors.primary,
    textDecorationLine: 'underline', textAlign: 'right',
  },
  mgmtRow: {
    flexDirection: 'row', alignItems: 'center', gap: spacing.sm,
    paddingVertical: spacing.sm + 2,
  },
  mgmtTxt: { fontSize: fontSizes.md, color: colors.textPrimary, fontFamily: 'Tajawal_500Medium', textAlign: 'right' },
  toast: {
    position: 'absolute', left: spacing.xl, right: spacing.xl,
    backgroundColor: '#1F8A4C',
    flexDirection: 'row', alignItems: 'center', gap: spacing.sm,
    paddingHorizontal: spacing.lg, paddingVertical: spacing.md,
    borderRadius: radii.lg, ...shadow.card,
  },
  toastTxt: { fontSize: fontSizes.sm, color: colors.white, fontFamily: 'Tajawal_700Bold', flex: 1, textAlign: 'right' },
});
