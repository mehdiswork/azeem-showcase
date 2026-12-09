import { DEMO_IMAGE_URI } from '../data/demoImage';
import React, { useState } from 'react';
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity, TextInput, Image,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path, Circle } from 'react-native-svg';
import { colors, radii, spacing, fontSizes, shadow } from '../theme';
import { PROVIDERS } from '../data/mock';
import type { RootStackScreenProps } from '../navigation/types';

// ─── SVG ICONS ─────────────────────────────────────────────

const XSvg = ({ size = 20, color = colors.textPrimary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M18 6L6 18M6 6l12 12" stroke={color} strokeWidth="2" strokeLinecap="round" />
  </Svg>
);

const CalendarSvg = ({ size = 14, color = colors.textSecondary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Rect x="3" y="4" width="18" height="18" rx="2" stroke={color} strokeWidth="1.6" />
    <Path d="M16 2v4M8 2v4M3 10h18" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
  </Svg>
);

const Rect = ({ x, y, width, height, rx, stroke, strokeWidth }: any) => (
  <Path d={`M${x + rx},${y} h${width - 2 * rx} a${rx},${rx} 0 0 1 ${rx},${rx} v${height - 2 * rx} a${rx},${rx} 0 0 1 -${rx},${rx} h-${width - 2 * rx} a${rx},${rx} 0 0 1 -${rx},-${rx} v-${height - 2 * rx} a${rx},${rx} 0 0 1 ${rx},-${rx} z`}
    stroke={stroke} strokeWidth={strokeWidth} fill="none" />
);

const GoldBadgeSvg = ({ size = 16 }: { size?: number }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M12 2l2.4 5.4L20 8.9l-4 4.2.94 5.9L12 16.4l-4.94 2.6.94-5.9-4-4.2 5.6-1.5z"
      fill="#E0A800" stroke="#E0A800" strokeWidth="0.5" />
    <Path d="M9 12l2 2 4-4" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const CookingPotSvg = ({ size = 20, color = colors.accent }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M4 9h16M5 9v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9M2 9h20M9 5v4M12 3v6M15 5v4"
      stroke={color} strokeWidth="1.6" strokeLinecap="round" />
  </Svg>
);

const ScooterSvg = ({ size = 22, color = colors.textSecondary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M19 17H5a3 3 0 0 1 0-6h1l2-5h6l2 5h1a3 3 0 0 1 2 5.2"
      stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    <Circle cx="7" cy="17" r="2" stroke={color} strokeWidth="1.6" />
    <Circle cx="17" cy="17" r="2" stroke={color} strokeWidth="1.6" />
  </Svg>
);

const PinSvg = ({ size = 16, color = colors.textSecondary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" stroke={color} strokeWidth="1.6" />
    <Circle cx="12" cy="10" r="3" stroke={color} strokeWidth="1.6" />
  </Svg>
);

const PencilSvg = ({ size = 15, color = colors.textMuted }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"
      stroke={color} strokeWidth="1.6" strokeLinecap="round" />
    <Path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"
      stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const MinusSvg = ({ size = 14, color = colors.textPrimary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M5 12h14" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
  </Svg>
);

const PlusSvg = ({ size = 14, color = colors.white }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M12 5v14M5 12h14" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
  </Svg>
);

// ─── CART ITEM ─────────────────────────────────────────────

interface CartItemProps {
  providerId: string;
  title: string;
  price: number;
  addonsCount: number;
  image: string;
  qty: number;
  notes: string;
  onQtyChange: (delta: number) => void;
  onNotesChange: (text: string) => void;
}

const CartItem: React.FC<CartItemProps> = ({
  providerId, title, price, addonsCount, image, qty, notes, onQtyChange, onNotesChange,
}) => {
  const provider = PROVIDERS.find(p => p.id === providerId) ?? PROVIDERS[0];

  return (
    <View style={ci.card}>
      {/* Provider header */}
      <View style={ci.providerRow}>
        <View style={ci.providerIconCircle}>
          <CookingPotSvg size={16} color={colors.accent} />
        </View>
        <GoldBadgeSvg size={14} />
        <Text style={ci.providerName}>{provider.name}</Text>
      </View>

      {/* Dashed separator */}
      <View style={ci.dashedSep} />

      {/* Package row */}
      <View style={ci.pkgRow}>
        {/* Qty on left (visually) */}
        <View style={ci.qtyWrap}>
          <TouchableOpacity style={ci.qtyBtn} onPress={() => onQtyChange(-1)} activeOpacity={0.7}>
            <MinusSvg size={12} color={colors.textPrimary} />
          </TouchableOpacity>
          <Text style={ci.qtyTxt}>{qty}</Text>
          <TouchableOpacity style={[ci.qtyBtn, ci.qtyPlus]} onPress={() => onQtyChange(1)} activeOpacity={0.7}>
            <PlusSvg size={12} color={colors.white} />
          </TouchableOpacity>
        </View>

        {/* Info */}
        <View style={ci.pkgInfo}>
          <Text style={ci.pkgTitle} numberOfLines={2}>{title}</Text>
          <Text style={ci.pkgPrice}>﷼ {price}</Text>
          {addonsCount > 0 && (
            <Text style={ci.addonsCount}>+{addonsCount} اضافات</Text>
          )}
        </View>

        {/* Thumbnail */}
        <Image source={{ uri: image }} style={ci.thumb} resizeMode="cover" />
      </View>

      {/* Notes */}
      <View style={ci.notesWrap}>
        <PencilSvg size={14} color={colors.textMuted} />
        <TextInput
          style={ci.notesInput}
          placeholder="أكتب ملاحظتك هنا"
          placeholderTextColor={colors.textMuted}
          value={notes}
          onChangeText={onNotesChange}
          textAlign="right"
          multiline
          numberOfLines={2}
        />
      </View>
    </View>
  );
};

const ci = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: radii.xl,
    padding: spacing.lg,
    marginBottom: spacing.md,
    ...shadow.card,
  },
  providerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: 6,
    marginBottom: spacing.md,
  },
  providerIconCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  providerName: {
    fontSize: fontSizes.md,
    fontFamily: 'Tajawal_700Bold',
    color: colors.textPrimary,
    textDecorationLine: 'underline',
  },
  dashedSep: {
    height: 1,
    borderStyle: 'dashed',
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.md,
  },
  pkgRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  qtyWrap: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 4,
  },
  qtyBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  qtyPlus: { backgroundColor: colors.primary, borderColor: colors.primary },
  qtyTxt: {
    fontSize: fontSizes.md,
    fontFamily: 'Tajawal_700Bold',
    color: colors.textPrimary,
    width: 20,
    textAlign: 'center',
  },
  pkgInfo: {
    flex: 1,
    alignItems: 'flex-start',
  },
  pkgTitle: {
    fontSize: fontSizes.sm,
    fontFamily: 'Tajawal_700Bold',
    color: colors.textPrimary,
    textAlign: 'right',
    lineHeight: 20,
  },
  pkgPrice: {
    fontSize: fontSizes.lg,
    fontFamily: 'Tajawal_700Bold',
    color: colors.textPrimary,
    textAlign: 'right',
    marginTop: 4,
  },
  addonsCount: {
    fontSize: fontSizes.xs,
    color: colors.textMuted,
    textAlign: 'right',
    marginTop: 2,
  },
  thumb: {
    width: 70,
    height: 70,
    borderRadius: radii.md,
  },
  notesWrap: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    padding: spacing.sm,
    gap: 6,
    borderWidth: 1,
    borderColor: colors.border,
  },
  notesInput: {
    flex: 1,
    fontSize: fontSizes.sm,
    color: colors.textPrimary,
    minHeight: 40,
  },
});

// ─── MAIN SCREEN ───────────────────────────────────────────

export const ServiceCartScreen: React.FC<RootStackScreenProps<'ServiceCart'>> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [qty, setQty] = useState(2);
  const [notes, setNotes] = useState('');
  const ITEM_PRICE = 1000;
  const total = ITEM_PRICE * qty + 40; // +delivery

  return (
    <View style={s.root}>
      {/* HEADER */}
      <View style={[s.header, { paddingTop: insets.top + 8 }]}>
        {/* Close (left visually) */}
        <TouchableOpacity onPress={() => navigation.goBack()} style={s.closeBtn} activeOpacity={0.7}>
          <XSvg size={20} color={colors.textPrimary} />
        </TouchableOpacity>

        {/* Date tag */}
        <View style={s.datePill}>
          <CalendarSvg size={13} color={colors.textSecondary} />
          <Text style={s.dateTxt}>توصيل 2 جانفي 2025</Text>
        </View>

        <View style={s.headerSep} />

        {/* Title */}
        <Text style={s.headerTitle}>السلة</Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[s.scroll, { paddingBottom: 90 + insets.bottom }]}
      >
        {/* Cart Item */}
        <CartItem
          providerId="p1"
          title="باقة بوفيه ايطالي من النوع المتميز"
          price={ITEM_PRICE}
          addonsCount={4}
          image={DEMO_IMAGE_URI}
          qty={qty}
          notes={notes}
          onQtyChange={delta => setQty(q => Math.max(1, q + delta))}
          onNotesChange={setNotes}
        />

        {/* Spacer */}
        <View style={{ flex: 1, minHeight: 120 }} />

        {/* Delivery address */}
        <View style={s.deliveryRow}>
          <View style={s.scooterCircle}>
            <ScooterSvg size={20} color={colors.textSecondary} />
          </View>
          <View style={s.deliveryInfo}>
            <Text style={s.deliveryTitle}>توصيل الى المنزل , الرياض</Text>
            <Text style={s.deliverySubtitle}>عنوان كمثال الرياض شارع عبد الله</Text>
          </View>
          <PinSvg size={14} color={colors.textMuted} />
        </View>
      </ScrollView>

      {/* BOTTOM BAR */}
      <View style={[s.bottomBar, { paddingBottom: insets.bottom + 8 }]}>
        <TouchableOpacity
          style={s.payBtn}
          onPress={() => navigation.navigate('ServicePayment', { total })}
          activeOpacity={0.85}
        >
          <Text style={s.payBtnTxt}>دفع  •  ﷼ {total}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

// ─── STYLES ────────────────────────────────────────────────

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    gap: spacing.sm,
  },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  datePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.primarySoft,
    borderRadius: radii.pill,
    paddingHorizontal: spacing.sm,
    paddingVertical: 5,
  },
  dateTxt: {
    fontSize: fontSizes.xs,
    color: colors.primary,
    fontFamily: 'Tajawal_700Bold',
  },
  headerSep: {
    width: 1,
    height: 20,
    backgroundColor: colors.border,
  },
  headerTitle: {
    flex: 1,
    fontSize: fontSizes.xl,
    fontFamily: 'Tajawal_700Bold',
    color: colors.textPrimary,
    textAlign: 'right',
  },
  scroll: {
    padding: spacing.lg,
  },
  deliveryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: radii.xl,
    padding: spacing.md,
    gap: spacing.sm,
    marginTop: spacing.md,
    ...shadow.card,
  },
  scooterCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  deliveryInfo: {
    flex: 1,
    alignItems: 'flex-start',
  },
  deliveryTitle: {
    fontSize: fontSizes.md,
    fontFamily: 'Tajawal_700Bold',
    color: colors.textPrimary,
    textAlign: 'right',
  },
  deliverySubtitle: {
    fontSize: fontSizes.xs,
    color: colors.textSecondary,
    textAlign: 'right',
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
  payBtn: {
    backgroundColor: colors.primary,
    borderRadius: radii.pill,
    paddingVertical: 16,
    alignItems: 'center',
  },
  payBtnTxt: {
    fontSize: fontSizes.lg,
    fontFamily: 'Tajawal_700Bold',
    color: colors.white,
  },
});

export default ServiceCartScreen;
