import React from 'react';
import {
  Modal, View, Text, TouchableOpacity, StyleSheet,
} from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { colors, radii, spacing, fontSizes, shadow } from '../theme';

const CalendarSvg = ({ size = 13, color = colors.primary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M8 2v3M16 2v3M3 8h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
  </Svg>
);

interface Props {
  visible: boolean;
  onClose: () => void;
  onBook: () => void;
  onEditDate: () => void;
  pricePerDay: number;
  days: number;
  dateRange: string;
}

export const PriceSummarySheet: React.FC<Props> = ({
  visible, onClose, onBook, onEditDate,
  pricePerDay, days, dateRange,
}) => {
  const subtotal = pricePerDay * days;

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <TouchableOpacity style={styles.overlay} onPress={onClose} activeOpacity={1} />
      <View style={styles.sheet}>
        {/* Handle */}
        <View style={styles.handle} />

        {/* Back link */}
        <TouchableOpacity onPress={onClose} style={styles.backRow}>
          <Text style={styles.backTxt}>› رجوع</Text>
        </TouchableOpacity>

        {/* Price detail section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>تفاصيل السعر</Text>
          <View style={styles.priceRow}>
            <Text style={styles.priceResult}>{subtotal} ﷼</Text>
            <Text style={styles.priceMeta}>
              {pricePerDay} ﷼ × {days === 1 ? 'يوم' : `${days} أيام`}
            </Text>
          </View>
        </View>

        <View style={styles.divider} />

        {/* Date section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>التاريخ</Text>
          <View style={styles.dateRow}>
            <TouchableOpacity style={styles.editBtn} onPress={onEditDate}>
              <View style={styles.editBtnRow}><CalendarSvg size={13} color={colors.primary} /><Text style={styles.editTxt}>تعديل</Text></View>
            </TouchableOpacity>
            <Text style={styles.dateVal}>{dateRange}</Text>
          </View>
        </View>

        {/* CTA */}
        <TouchableOpacity style={styles.cta} onPress={onBook} activeOpacity={0.85}>
          <Text style={styles.ctaTxt}>حجز المكان</Text>
        </TouchableOpacity>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)' },
  sheet: {
    backgroundColor: colors.white,
    borderTopLeftRadius: radii.xxl,
    borderTopRightRadius: radii.xxl,
    paddingHorizontal: spacing.lg,
    paddingBottom: 36,
    ...shadow.card,
  },
  handle: {
    width: 40, height: 4, borderRadius: 2,
    backgroundColor: colors.border,
    alignSelf: 'center', marginTop: spacing.md, marginBottom: spacing.sm,
  },
  backRow: { alignItems: 'flex-start', paddingVertical: spacing.sm },
  backTxt: { color: colors.primary, fontFamily: 'Tajawal_700Bold', fontSize: fontSizes.md },
  section: { paddingVertical: spacing.md },
  sectionTitle: {
    fontSize: fontSizes.lg, fontFamily: 'Tajawal_800ExtraBold',
    color: colors.textPrimary, textAlign: 'right', marginBottom: spacing.sm,
  },
  priceRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  priceMeta: { fontSize: fontSizes.md, color: colors.textSecondary, textAlign: 'right' },
  priceResult: { fontSize: fontSizes.md, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary, textAlign: 'right' },
  totalRow: {
    marginTop: spacing.sm, paddingTop: spacing.sm,
    borderTopWidth: 1, borderTopColor: colors.border,
  },
  totalLabel: { fontSize: fontSizes.lg, fontFamily: 'Tajawal_800ExtraBold', color: colors.textPrimary, textAlign: 'right' },
  totalVal: { fontSize: fontSizes.xl, fontFamily: 'Tajawal_800ExtraBold', color: colors.primary, textAlign: 'right' },
  divider: { height: 1, backgroundColor: colors.border },
  dateRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  dateVal: { fontSize: fontSizes.md, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary, textAlign: 'right' },
  editBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    paddingHorizontal: spacing.md, paddingVertical: spacing.sm,
    borderWidth: 1, borderColor: colors.border, borderRadius: radii.md,
  },
  editTxt: { fontSize: fontSizes.sm, color: colors.primary, textAlign: 'center' },
  editBtnRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  cta: {
    marginTop: spacing.lg,
    backgroundColor: colors.primary,
    borderRadius: radii.pill,
    paddingVertical: spacing.lg,
    alignItems: 'center',
  },
  ctaTxt: { color: colors.white, fontSize: fontSizes.lg, fontFamily: 'Tajawal_800ExtraBold' },
});
