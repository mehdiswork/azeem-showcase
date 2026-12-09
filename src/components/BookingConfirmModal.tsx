import React from 'react';
import {
  Modal, View, Text, TouchableOpacity, StyleSheet, ScrollView, Image,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path, Circle } from 'react-native-svg';
import { colors, radii, spacing, fontSizes, shadow } from '../theme';
import type { Place, Provider } from '../data/mock';

const XSvg = ({ size = 18, color = colors.textPrimary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M18 6L6 18M6 6l12 12" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
  </Svg>
);
const PinSvg = ({ size = 12, color = colors.textSecondary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M12 2C8.69 2 6 4.69 6 8c0 5.25 6 14 6 14s6-8.75 6-14c0-3.31-2.69-6-6-6z" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
    <Circle cx="12" cy="8" r="2" stroke={color} strokeWidth="1.8" />
  </Svg>
);
const PeopleSvg = ({ size = 12, color = colors.textSecondary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <Circle cx="9" cy="7" r="4" stroke={color} strokeWidth="1.8" />
    <Path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);
const StarSvg = ({ size = 12, color = colors.star }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <Path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </Svg>
);
const CalendarSvg = ({ size = 14, color = colors.primary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M8 2v3M16 2v3M3 8h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
  </Svg>
);

interface Props {
  visible: boolean;
  onClose: () => void;
  onConfirm: () => void;
  onEditDate: () => void;
  place: Place;
  provider: Provider;
  pricePerDay: number;
  days: number;
  dateRange: string;
}

export const BookingConfirmModal: React.FC<Props> = ({
  visible, onClose, onConfirm, onEditDate,
  place, provider, pricePerDay, days, dateRange,
}) => {
  const insets = useSafeAreaInsets();
  const subtotal = pricePerDay * days;
  const tax = Math.round(subtotal * 0.25);
  const total = subtotal + tax;
  const daysLabel = days === 1 ? 'يوم' : `${days} أيام`;

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <View style={[styles.safe, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
            <XSvg size={18} color={colors.textPrimary} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>تفاصيل الحجز</Text>
          <View style={styles.headerSpacer} />
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Place summary card */}
          <View style={styles.placeCard}>
            <View style={styles.placeInfo}>
              <Text style={styles.placeName} numberOfLines={2}>{place.name}</Text>
              <View style={styles.placeLocRow}><PinSvg size={12} color={colors.textSecondary} /><Text style={styles.placeLoc}>{provider.country}، {place.city}</Text></View>
              <View style={styles.placeMetaRow}>
                <PeopleSvg size={12} color={colors.textSecondary} /><Text style={styles.placeMeta}>{place.capacityMin}-{place.capacityMax}</Text>
                <Text style={styles.placeMeta}>{'  ·  '}</Text>
                <StarSvg size={12} color={colors.star} /><Text style={styles.placeMeta}>{place.rating}</Text>
              </View>
            </View>
            <Image
              source={typeof place.images[0] === 'number' ? place.images[0] : { uri: place.images[0] as string }}
              style={styles.placeThumb}
            />
          </View>

          {/* Booking date */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>يوم الحجز</Text>
            <View style={styles.dateRow}>
              <TouchableOpacity style={styles.editBtn} onPress={onEditDate}>
                <View style={styles.editBtnRow}><CalendarSvg size={13} color={colors.primary} /><Text style={styles.editTxt}>تعديل</Text></View>
              </TouchableOpacity>
              <Text style={styles.dateVal}>{dateRange}</Text>
            </View>
          </View>

          <View style={styles.divider} />

          {/* Payment breakdown */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>تفاصيل الدفع</Text>
            <View style={styles.payRow}>
              <Text style={styles.payVal}>{subtotal} ﷼</Text>
              <Text style={styles.payLabel}>{pricePerDay} ﷼ × {daysLabel}</Text>
            </View>
            <View style={styles.payRow}>
              <Text style={styles.payVal}>{tax} ﷼</Text>
              <Text style={styles.payLabel}>الضرائب والرسوم</Text>
            </View>
            <View style={[styles.payRow, styles.totalRow]}>
              <Text style={styles.totalVal}>{total} ﷼</Text>
              <Text style={styles.totalLabel}>المجموع</Text>
            </View>
          </View>

          <View style={styles.divider} />

          {/* Cancellation policy */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>سياسة الالغاء</Text>
            <Text style={styles.policyText}>
              يمكنك إلغاء الحجز مجاناً خلال 48 ساعة من وقت الحجز.
            </Text>
            <TouchableOpacity style={styles.detailsRow}>
              <Text style={styles.detailsLink}>تفاصيل</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>

        {/* Book button */}
        <View style={styles.ctaWrap}>
          <TouchableOpacity style={styles.cta} onPress={onConfirm} activeOpacity={0.85}>
            <Text style={styles.ctaTxt}>حجز المكان</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.white },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  closeBtn: {
    width: 32, height: 32, borderRadius: 16,
    backgroundColor: colors.surface,
    alignItems: 'center', justifyContent: 'center',
  },
  closeTxt: { fontSize: 14, color: colors.textSecondary, fontFamily: 'Tajawal_700Bold', textAlign: 'center' },
  headerTitle: {
    fontSize: fontSizes.lg, fontFamily: 'Tajawal_800ExtraBold', color: colors.textPrimary, textAlign: 'center',
  },
  headerSpacer: { width: 32 },

  scrollContent: { paddingBottom: 24 },

  placeCard: {
    flexDirection: 'row',
    margin: spacing.lg,
    padding: spacing.md,
    backgroundColor: colors.white,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.md,
    ...shadow.soft,
  },
  placeInfo: { flex: 1 },
  placeName: {
    fontSize: fontSizes.md, fontFamily: 'Tajawal_800ExtraBold',
    color: colors.textPrimary, textAlign: 'right',
  },
  placeLoc: {
    fontSize: fontSizes.sm, color: colors.textSecondary,
    textAlign: 'right', marginRight: 4,
  },
  placeLocRow: { flexDirection: 'row', alignItems: 'center', marginTop: spacing.xs },
  placeMeta: {
    fontSize: fontSizes.sm, color: colors.textSecondary,
    textAlign: 'right',
  },
  placeMetaRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: spacing.xs },
  placeThumb: {
    width: 80, height: 80, borderRadius: radii.md,
    backgroundColor: colors.border,
  },

  section: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  sectionTitle: {
    fontSize: fontSizes.lg, fontFamily: 'Tajawal_800ExtraBold',
    color: colors.textPrimary, textAlign: 'right',
    marginBottom: spacing.sm,
  },
  divider: {
    height: 1, backgroundColor: colors.border,
    marginHorizontal: spacing.lg,
  },

  dateRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dateVal: {
    fontSize: fontSizes.md, fontFamily: 'Tajawal_700Bold',
    color: colors.textPrimary, textAlign: 'right',
  },
  editBtn: {
    paddingHorizontal: spacing.md, paddingVertical: spacing.sm,
    borderWidth: 1, borderColor: colors.border, borderRadius: radii.md,
  },
  editTxt: { fontSize: fontSizes.sm, color: colors.primary, textAlign: 'center' },
  editBtnRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },

  payRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.xs,
  },
  payLabel: {
    fontSize: fontSizes.md, color: colors.textSecondary, textAlign: 'right',
  },
  payVal: {
    fontSize: fontSizes.md, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary, textAlign: 'right',
  },
  totalRow: {
    marginTop: spacing.sm, paddingTop: spacing.sm,
    borderTopWidth: 1, borderTopColor: colors.border,
  },
  totalLabel: {
    fontSize: fontSizes.lg, fontFamily: 'Tajawal_800ExtraBold',
    color: colors.textPrimary, textAlign: 'right',
  },
  totalVal: {
    fontSize: fontSizes.xl, fontFamily: 'Tajawal_800ExtraBold', color: colors.primary, textAlign: 'right',
  },

  policyText: {
    fontSize: fontSizes.md, color: colors.textSecondary,
    textAlign: 'right', lineHeight: 22,
  },
  detailsRow: { alignItems: 'flex-start', marginTop: spacing.sm },
  detailsLink: {
    fontSize: fontSizes.sm, color: colors.primary,
    fontFamily: 'Tajawal_700Bold', textDecorationLine: 'underline',
  },

  ctaWrap: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.lg,
    paddingTop: spacing.sm,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  cta: {
    backgroundColor: colors.primary,
    borderRadius: radii.pill,
    paddingVertical: spacing.lg,
    alignItems: 'center',
  },
  ctaTxt: { color: colors.white, fontSize: fontSizes.lg, fontFamily: 'Tajawal_800ExtraBold' },
});
