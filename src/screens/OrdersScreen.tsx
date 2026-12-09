import React, { useState } from 'react';
import {
  View, Text, FlatList, SectionList, StyleSheet, Image,
  TouchableOpacity,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path, Circle, Rect, Polyline } from 'react-native-svg';
import { colors, radii, spacing, fontSizes, shadow } from '../theme';
import { PLACES, PROVIDERS } from '../data/mock';
import type { TabScreenProps } from '../navigation/types';

/* ── Service Order data ── */
interface ServiceOrderRow {
  id: string;
  providerId: string;
  packageName: string;
  total: number;
  date: string;
  status: OrderStatus;
  rated?: number;
}
const SERVICE_ORDERS: ServiceOrderRow[] = [
  { id: 'so1', providerId: 'p1', packageName: 'باقة الضيافة الكاملة', total: 850, date: '12 جانفي 2025  10:00 م', status: 'preparing' },
  { id: 'so2', providerId: 'p2', packageName: 'باقة الحلويات الفاخرة', total: 320, date: '5 جانفي 2025  08:00 م', status: 'received', rated: 5 },
  { id: 'so3', providerId: 'p3', packageName: 'بوفيه مشاوي متكامل', total: 1200, date: '20 ديسمبر 2024  06:00 م', status: 'cancelled' },
];

/* ── SVG ── */
const StarFilledSvg = ({ size = 12 }: { size?: number }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill={colors.accent}>
    <Path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </Svg>
);
const StarOutlineSvg = ({ size = 12 }: { size?: number }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" stroke={colors.border} strokeWidth="1.5" />
  </Svg>
);
const CalendarSvg = ({ size = 13, color = colors.textMuted }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Rect x="3" y="4" width="18" height="18" rx="2" stroke={color} strokeWidth="1.5" />
    <Path d="M16 2v4M8 2v4M3 10h18" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
  </Svg>
);
const ChevRightSvg = ({ size = 16, color = colors.primary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M9 6l6 6-6 6" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);
const CheckSvg = ({ size = 13, color = colors.success }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Polyline points="20,6 9,17 4,12" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);
const ClockSvg = ({ size = 13, color = colors.accent }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Circle cx="12" cy="12" r="10" stroke={color} strokeWidth="1.6" />
    <Path d="M12 6v6l4 2" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
  </Svg>
);
const GuestSvg = ({ size = 13, color = colors.textMuted }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Circle cx="12" cy="8" r="4" stroke={color} strokeWidth="1.5" />
    <Path d="M4 20v-2a8 8 0 0 1 16 0v2" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
  </Svg>
);
const PinSvg = ({ size = 13, color = colors.textMuted }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" fill={color} />
    <Circle cx="12" cy="9" r="2.5" fill="#fff" />
  </Svg>
);

/* ── Data ── */
type OrderStatus = 'preparing' | 'received' | 'cancelled';
type BookingStatus = 'pending' | 'completed' | 'cancelled';

interface OrderRow {
  id: string; providerId: string; placeId: string;
  itemsCount: number; total: number; date: string;
  status: OrderStatus; rated?: number;
}
interface BookingRow {
  id: string; placeId: string; dateRange: string;
  city: string; guests: string; status: BookingStatus;
}

const ORDERS: OrderRow[] = [
  { id: 'o1', providerId: 'p1', placeId: 'pl2', itemsCount: 5, total: 1000, date: '12 جانفي 2025  10:00 - 10:00 م', status: 'preparing' },
  { id: 'o2', providerId: 'p5', placeId: 'pl5', itemsCount: 1, total: 1000, date: '12 جانفي 2025  10:00 - 10:00 م', status: 'received', rated: 4 },
  { id: 'o3', providerId: 'p1', placeId: 'pl2', itemsCount: 5, total: 1000, date: '12 جانفي 2025  10:00 - 10:00 م', status: 'preparing' },
  { id: 'o4', providerId: 'p1', placeId: 'pl2', itemsCount: 5, total: 1000, date: '12 جانفي 2025  10:00 - 10:00 م', status: 'cancelled' },
];
const BOOKINGS: BookingRow[] = [
  { id: 'b1', placeId: 'pl1', dateRange: '12 جانفي 2025', city: 'الرياض', guests: '10-20', status: 'pending' },
  { id: 'b2', placeId: 'pl3', dateRange: '15 - 16 جانفي 2025', city: 'جدة', guests: '20-50', status: 'pending' },
  { id: 'b3', placeId: 'pl1', dateRange: '20 جانفي 2025', city: 'الرياض', guests: '10-20', status: 'completed' },
];

const orderStatusInfo = (st: OrderStatus) => {
  switch (st) {
    case 'preparing': return { bg: '#FFF4D6', fg: '#A87800', label: 'قيد التحضير', Icon: ClockSvg };
    case 'received':  return { bg: '#DCF1E1', fg: colors.success, label: 'تم الاستلام', Icon: CheckSvg };
    case 'cancelled': return { bg: '#FBE3E1', fg: colors.destructive, label: 'ملغى', Icon: null };
  }
};
const bookingStatusInfo = (st: BookingStatus) => {
  switch (st) {
    case 'pending':   return { bg: '#FFF4D6', fg: '#A87800', label: 'في الانتظار' };
    case 'completed': return { bg: '#DCF1E1', fg: colors.success, label: 'مكتمل' };
    case 'cancelled': return { bg: '#FBE3E1', fg: colors.destructive, label: 'ملغى' };
  }
};

/* ── Components ── */
const OrderCard = ({ item, onDetails, onRate }: {
  item: OrderRow;
  onDetails: () => void;
  onRate: () => void;
}) => {
  const provider = PROVIDERS.find(p => p.id === item.providerId) ?? PROVIDERS[0];
  const place = PLACES.find(p => p.id === item.placeId) ?? PLACES[0];
  const st = orderStatusInfo(item.status);
  const imgSrc = typeof place.images[0] === 'number' ? place.images[0] : { uri: place.images[0] as string };

  return (
    <View style={s.card}>
      {/* Provider row */}
      <View style={s.cardProviderRow}>
        <View style={[s.statusPill, { backgroundColor: st.bg }]}>
          {st.Icon && <st.Icon size={13} color={st.fg} />}
          <Text style={[s.statusTxt, { color: st.fg }]}>{st.label}</Text>
        </View>
        <View style={s.providerNameRow}>
          {provider.isVerified && (
            <View style={s.verifiedBadge}>
              <CheckSvg size={10} color="#fff" />
            </View>
          )}
          <Text style={s.providerName}>{provider.name}</Text>
        </View>
      </View>

      <View style={s.dashed} />

      {/* Item row */}
      <View style={s.itemRow}>
        <View style={s.itemInfo}>
          <Text style={s.itemTitle} numberOfLines={2}>{place.name}</Text>
          <Text style={s.itemMeta}>{item.total} ﷼  ·  {item.itemsCount} عنصر</Text>
        </View>
        <Image source={imgSrc} style={s.itemImg} resizeMode="cover" />
      </View>

      {/* Date */}
      <View style={s.metaRow}>
        <CalendarSvg />
        <Text style={s.dateTxt}>{item.date}</Text>
      </View>

      {/* Actions */}
      <View style={s.actionsRow}>
        <TouchableOpacity style={s.actionBtn} onPress={onRate}>
          {item.rated !== undefined ? (
            <View style={s.ratedRow}>
              {[1,2,3,4,5].map(i => i <= (item.rated ?? 0)
                ? <StarFilledSvg key={i} size={13} />
                : <StarOutlineSvg key={i} size={13} />
              )}
            </View>
          ) : (
            <Text style={s.actionLink}>تقييم الطلب</Text>
          )}
        </TouchableOpacity>
        <TouchableOpacity style={[s.actionBtn, s.actionBtnPrimary]} onPress={onDetails}>
          <ChevRightSvg size={14} color="#fff" />
          <Text style={s.actionLinkWhite}>تفاصيل</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const BookingCard = ({ item, onDetails }: {
  item: BookingRow;
  onDetails: () => void;
}) => {
  const place = PLACES.find(p => p.id === item.placeId) ?? PLACES[0];
  const st = bookingStatusInfo(item.status);
  const imgSrc = typeof place.images[0] === 'number' ? place.images[0] : { uri: place.images[0] as string };

  return (
    <TouchableOpacity style={s.card} onPress={onDetails} activeOpacity={0.85}>
      {/* Place image + info */}
      <View style={s.bookingRow}>
        <View style={s.bookingInfo}>
          <Text style={s.itemTitle} numberOfLines={2}>{place.name}</Text>
          <View style={s.bookingMeta}>
            <PinSvg />
            <Text style={s.metaTxt}>{item.city}</Text>
          </View>
          <View style={s.bookingMeta}>
            <CalendarSvg />
            <Text style={s.metaTxt}>{item.dateRange}</Text>
          </View>
          <View style={s.bookingMeta}>
            <GuestSvg />
            <Text style={s.metaTxt}>{item.guests} ضيف</Text>
          </View>
        </View>
        <Image source={imgSrc} style={s.bookingImg} resizeMode="cover" />
      </View>

      <View style={s.dashed} />

      <View style={s.bookingFooter}>
        <TouchableOpacity style={[s.actionBtn, s.actionBtnPrimary]} onPress={onDetails}>
          <ChevRightSvg size={14} color="#fff" />
          <Text style={s.actionLinkWhite}>تفاصيل الحجز</Text>
        </TouchableOpacity>
        <View style={[s.statusPill, { backgroundColor: st.bg }]}>
          <Text style={[s.statusTxt, { color: st.fg }]}>{st.label}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

/* ── ServiceOrderCard (top-level so it doesn't re-create on every render) ── */
const ServiceOrderCard = ({ item, navigation }: {
  item: ServiceOrderRow;
  navigation: any;
}) => {
  const provider = PROVIDERS.find(p => p.id === item.providerId) ?? PROVIDERS[0];
  const st = orderStatusInfo(item.status);
  const heroUri = provider.heroImages[0];
  return (
    <View style={s.card}>
      <View style={s.cardProviderRow}>
        <View style={[s.statusPill, { backgroundColor: st.bg }]}>
          {st.Icon && <st.Icon size={13} color={st.fg} />}
          <Text style={[s.statusTxt, { color: st.fg }]}>{st.label}</Text>
        </View>
        <View style={s.providerNameRow}>
          {provider.isVerified && (
            <View style={s.verifiedBadge}><CheckSvg size={10} color="#fff" /></View>
          )}
          <Text style={s.providerName}>{provider.name}</Text>
        </View>
      </View>
      <View style={s.dashed} />
      <View style={s.itemRow}>
        <View style={s.itemInfo}>
          <Text style={s.itemTitle} numberOfLines={2}>{item.packageName}</Text>
          <Text style={s.itemMeta}>{item.total} ﷼</Text>
        </View>
        <Image source={{ uri: heroUri }} style={s.itemImg} resizeMode="cover" />
      </View>
      <View style={s.metaRow}>
        <CalendarSvg />
        <Text style={s.dateTxt}>{item.date}</Text>
      </View>
      <View style={s.actionsRow}>
        <TouchableOpacity style={s.actionBtn} onPress={() => navigation.navigate('Rating', { type: 'food' })}>
          {item.rated !== undefined ? (
            <View style={s.ratedRow}>
              {[1,2,3,4,5].map(i => i <= (item.rated ?? 0)
                ? <StarFilledSvg key={i} size={13} />
                : <StarOutlineSvg key={i} size={13} />
              )}
            </View>
          ) : (
            <Text style={s.actionLink}>تقييم الخدمة</Text>
          )}
        </TouchableOpacity>
        <TouchableOpacity style={[s.actionBtn, s.actionBtnPrimary]}
          onPress={() => navigation.navigate('ServiceOrderDetail', { id: item.id })}>
          <ChevRightSvg size={14} color="#fff" />
          <Text style={s.actionLinkWhite}>تفاصيل</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

/* ── Combined list item type ── */
type ListItem =
  | { kind: 'order'; data: OrderRow }
  | { kind: 'service'; data: ServiceOrderRow };

/* ── Main Screen ── */
export const OrdersScreen: React.FC<TabScreenProps<'Orders'>> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [tab, setTab] = useState(0);

  const combinedItems: ListItem[] = [
    ...SERVICE_ORDERS.map(d => ({ kind: 'service' as const, data: d })),
    ...ORDERS.map(d => ({ kind: 'order' as const, data: d })),
  ];

  return (
    <View style={[s.root, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={s.header}>
        <Text style={s.headerTitle}>طلبات و حجوزاتي</Text>
      </View>

      {/* Tabs */}
      <View style={s.tabs}>
        {['طلباتي', 'حجوزاتي'].map((t, i) => (
          <TouchableOpacity
            key={t}
            style={[s.tab, tab === i && s.tabActive]}
            onPress={() => setTab(i)}
            activeOpacity={0.8}
          >
            <Text style={[s.tabText, tab === i && s.tabTextActive]}>{t}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {tab === 0 ? (
        <FlatList
          data={combinedItems}
          keyExtractor={item => item.data.id}
          contentContainerStyle={{ padding: spacing.lg, paddingBottom: insets.bottom + 80, gap: spacing.md }}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) =>
            item.kind === 'service'
              ? <ServiceOrderCard item={item.data} navigation={navigation} />
              : <OrderCard
                  item={item.data}
                  onDetails={() => navigation.navigate('OrderDetail', { id: item.data.id })}
                  onRate={() => navigation.navigate('Rating', { type: 'food' })}
                />
          }
        />
      ) : (
        <FlatList
          data={BOOKINGS}
          keyExtractor={item => item.id}
          contentContainerStyle={{ padding: spacing.lg, paddingBottom: insets.bottom + 80, gap: spacing.md }}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <BookingCard
              item={item}
              onDetails={() => navigation.navigate('BookingDetail', { id: item.id })}
            />
          )}
        />
      )}
    </View>
  );
};

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },

  header: {
    paddingHorizontal: spacing.lg, paddingVertical: spacing.md,
    borderBottomWidth: 1, borderBottomColor: colors.border,
    backgroundColor: colors.white, alignItems: 'flex-start',
  },
  headerTitle: { fontSize: fontSizes.xl, fontFamily: 'Tajawal_800ExtraBold', color: colors.textPrimary, textAlign: 'right' },

  tabs: {
    flexDirection: 'row', backgroundColor: colors.white,
    borderBottomWidth: 1, borderBottomColor: colors.border,
  },
  tab: {
    flex: 1, paddingVertical: spacing.md, alignItems: 'center',
    borderBottomWidth: 2.5, borderBottomColor: 'transparent',
  },
  tabActive: { borderBottomColor: colors.primary },
  tabText: { fontSize: fontSizes.md, color: colors.textSecondary, fontFamily: 'Tajawal_500Medium', textAlign: 'center' },
  tabTextActive: { color: colors.primary, fontFamily: 'Tajawal_700Bold' },

  card: {
    backgroundColor: colors.white, borderRadius: radii.lg,
    overflow: 'hidden', ...shadow.card,
  },
  cardProviderRow: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: spacing.md, paddingVertical: spacing.sm,
  },
  providerNameRow: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  providerName: { fontSize: fontSizes.sm, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary, textAlign: 'right' },
  verifiedBadge: {
    width: 16, height: 16, borderRadius: 8,
    backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center',
  },
  dashed: {
    height: 1, marginHorizontal: spacing.md,
    borderStyle: 'dashed', borderTopWidth: 1, borderTopColor: colors.border,
  },
  itemRow: {
    flexDirection: 'row', gap: spacing.md,
    padding: spacing.md, alignItems: 'center',
  },
  itemImg: { width: 72, height: 72, borderRadius: radii.sm, flexShrink: 0 },
  itemInfo: { flex: 1, alignItems: 'flex-start', gap: 4 },
  itemTitle: {
    fontSize: fontSizes.sm, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary, textAlign: 'right',
  },
  itemMeta: { fontSize: fontSizes.xs, color: colors.textSecondary, textAlign: 'right' },
  metaRow: {
    flexDirection: 'row', alignItems: 'center', gap: 5,
    paddingHorizontal: spacing.md, paddingBottom: spacing.sm,
    justifyContent: 'flex-start',
  },
  dateTxt: { fontSize: fontSizes.xs, color: colors.textMuted, textAlign: 'right' },
  actionsRow: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: spacing.md, paddingVertical: spacing.sm,
    borderTopWidth: 1, borderTopColor: colors.surface,
    gap: spacing.sm,
  },
  actionBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    paddingHorizontal: spacing.md, paddingVertical: spacing.sm,
    borderRadius: radii.md, borderWidth: 1, borderColor: colors.border,
  },
  actionBtnPrimary: {
    backgroundColor: colors.primary, borderColor: colors.primary,
  },
  actionLink: { fontSize: fontSizes.sm, color: colors.primary, fontFamily: 'Tajawal_700Bold', textAlign: 'center' },
  actionLinkWhite: { fontSize: fontSizes.sm, color: '#fff', fontFamily: 'Tajawal_700Bold', textAlign: 'center' },
  ratedRow: { flexDirection: 'row', gap: 2 },
  statusPill: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    paddingHorizontal: spacing.sm, paddingVertical: 4,
    borderRadius: radii.pill,
  },
  statusTxt: { fontSize: fontSizes.xs, fontFamily: 'Tajawal_700Bold', textAlign: 'right' },

  /* Booking card */
  bookingRow: {
    flexDirection: 'row', gap: spacing.md,
    padding: spacing.md,
  },
  bookingImg: { width: 90, height: 110, borderRadius: radii.md, flexShrink: 0 },
  bookingInfo: { flex: 1, alignItems: 'flex-start', gap: 6 },
  bookingMeta: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  metaTxt: { fontSize: fontSizes.xs, color: colors.textSecondary, textAlign: 'right' },
  bookingFooter: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: spacing.md, paddingVertical: spacing.sm,
    borderTopWidth: 1, borderTopColor: colors.surface,
  },
});
