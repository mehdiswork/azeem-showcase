import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';
import { colors, radii, spacing, fontSizes, shadow } from '../theme';
import type { RootStackScreenProps } from '../navigation/types';

const CalendarSvg = ({ size = 18, color = colors.textMuted }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M8 2v3M16 2v3M3 8h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
  </Svg>
);

const TIMES = [
  '1:00 مساءا',
  '2:00 مساءا',
  '4:00 مساءا',
  '5:00 مساءا',
  '6:00 مساءا',
];

export const DeliveryTimeScreen: React.FC<RootStackScreenProps<'DeliveryTime'>> = ({navigation }) => {
  const insets = useSafeAreaInsets();
  const [dateOpen, setDateOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [timeOpen, setTimeOpen] = useState(false);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const canConfirm = selectedDate !== null && selectedTime !== null;

  return (
    <View style={[styles.safe, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} hitSlop={12}>
          <Text style={styles.chev}>›</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>حدد وقت توصيل الطلب</Text>
        <View style={{ width: 32 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>

        {/* Day row */}
        <View style={styles.card}>
          <TouchableOpacity
            style={styles.row}
            onPress={() => setDateOpen(v => !v)}
            activeOpacity={0.7}
          >
            <Text style={styles.rowLabel}>يوم التوصيل</Text>
            <Text style={[styles.rowValue, !selectedDate && styles.rowPlaceholder]}>
              {selectedDate ?? 'اختر يوم التوصيل'}
            </Text>
            <CalendarSvg size={18} color={colors.textMuted} />
            <Text style={styles.rowChev}>{dateOpen ? '∧' : '∨'}</Text>
          </TouchableOpacity>
          {dateOpen && (
            <View style={styles.dateList}>
              {['السبت 28 ديس', 'الأحد 29 ديس', 'الاثنين 30 ديس', 'الثلاثاء 31 ديس', 'الأربعاء 1 جان'].map((d) => (
                <TouchableOpacity
                  key={d}
                  style={[styles.datePill, selectedDate === d && styles.datePillOn]}
                  onPress={() => { setSelectedDate(d); setDateOpen(false); }}
                  activeOpacity={0.75}
                >
                  <Text style={[styles.datePillTxt, selectedDate === d && styles.datePillTxtOn]}>{d}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        {/* Time row */}
        <View style={styles.card}>
          <TouchableOpacity
            style={styles.row}
            onPress={() => setTimeOpen(v => !v)}
            activeOpacity={0.7}
          >
            <Text style={styles.rowLabel}>حدد توقيت التوصيل</Text>
            <Text style={[styles.rowValue, !selectedTime && styles.rowPlaceholder]}>
              {selectedTime ?? 'اختر وقت التوصيل'}
            </Text>
            <Text style={styles.rowChev}>{timeOpen ? '∧' : '∨'}</Text>
          </TouchableOpacity>
          {timeOpen && (
            <View style={styles.timeList}>
              {TIMES.map((t) => (
                <TouchableOpacity
                  key={t}
                  style={[styles.timeRow, selectedTime === t && styles.timeRowOn]}
                  onPress={() => { setSelectedTime(t); setTimeOpen(false); }}
                  activeOpacity={0.75}
                >
                  <Text style={[styles.timeTxt, selectedTime === t && styles.timeTxtOn]}>{t}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.cta, !canConfirm && styles.ctaDisabled]}
          disabled={!canConfirm}
          onPress={() => navigation.goBack()}
          activeOpacity={0.85}
        >
          <Text style={styles.ctaTxt}>تأكيد</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.surface },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    gap: spacing.md,
  },
  chev: { fontSize: 22, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary },
  headerTitle: {
    flex: 1,
    textAlign: 'right',
    fontSize: fontSizes.lg,
    fontFamily: 'Tajawal_800ExtraBold',
    color: colors.textPrimary,
  },
  content: { padding: spacing.lg, gap: spacing.md },

  card: {
    backgroundColor: colors.white,
    borderRadius: radii.lg,
    overflow: 'hidden',
    ...shadow.soft,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md + 4,
    gap: spacing.sm,
  },
  rowLabel: { fontSize: fontSizes.md, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary, textAlign: 'right' },
  rowIcon: { fontSize: 18 },
  rowValue: { flex: 1, textAlign: 'right', fontSize: fontSizes.sm, color: colors.textPrimary, fontFamily: 'Tajawal_700Bold' },
  rowPlaceholder: { color: colors.textMuted, fontFamily: 'Tajawal_400Regular' },
  rowChev: { fontSize: 18, color: colors.textMuted },

  dateList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
  },
  datePill: {
    paddingHorizontal: spacing.md,
    paddingVertical: 8,
    borderRadius: radii.pill,
    borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  datePillOn: { borderColor: colors.primary, backgroundColor: '#FBEFEC' },
  datePillTxt: { fontSize: fontSizes.sm, color: colors.textSecondary, fontFamily: 'Tajawal_700Bold' },
  datePillTxtOn: { color: colors.primary, fontFamily: 'Tajawal_700Bold' },

  timeList: { borderTopWidth: 1, borderTopColor: colors.border },
  timeRow: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    alignItems: 'flex-start',
  },
  timeRowOn: { backgroundColor: '#FBEFEC' },
  timeTxt: { fontSize: fontSizes.md, color: colors.textPrimary, fontFamily: 'Tajawal_700Bold', textAlign: 'right' },
  timeTxtOn: { color: colors.primary, fontFamily: 'Tajawal_700Bold' },

  footer: {
    padding: spacing.lg,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  cta: {
    backgroundColor: colors.primary,
    borderRadius: radii.xl,
    paddingVertical: spacing.md + 2,
    alignItems: 'center',
  },
  ctaDisabled: { opacity: 0.4 },
  ctaTxt: { color: colors.white, fontFamily: 'Tajawal_800ExtraBold', fontSize: fontSizes.lg },
});