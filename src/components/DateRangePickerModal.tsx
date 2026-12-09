import React, { useState } from 'react';
import {
  Modal, View, Text, TouchableOpacity, ScrollView,
  StyleSheet, Dimensions,
} from 'react-native';
import Svg, { Path, Rect } from 'react-native-svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, radii, spacing, fontSizes } from '../theme';

const { width: SW } = Dimensions.get('window');
const CELL = Math.floor((SW - spacing.lg * 2) / 7);

const AR_MONTHS = [
  'يناير', 'فبراير', 'مارس', 'إبريل', 'مايو', 'يونيو',
  'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر',
];

const CalendarSvg = () => (
  <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
    <Rect x="3" y="4" width="18" height="18" rx="2" stroke={colors.textSecondary} strokeWidth={1.6} />
    <Path d="M16 2v4M8 2v4M3 10h18" stroke={colors.textSecondary} strokeWidth={1.6} strokeLinecap="round" />
  </Svg>
);

const ChevronSvg = () => (
  <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
    <Path d="M9 18l6-6-6-6" stroke={colors.textSecondary} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

function daysInMonth(y: number, m: number): number {
  return new Date(y, m + 1, 0).getDate();
}

function monOffset(y: number, m: number): number {
  const d = new Date(y, m, 1).getDay();
  return d === 0 ? 6 : d - 1;
}

function dateKey(y: number, m: number, d: number): string {
  return y + '-' + String(m + 1).padStart(2, '0') + '-' + String(d).padStart(2, '0');
}

function todayKey(): string {
  const t = new Date();
  return dateKey(t.getFullYear(), t.getMonth(), t.getDate());
}

function formatAr(key: string): string {
  const parts = key.split('-').map(Number);
  return parts[2] + ' ' + AR_MONTHS[parts[1] - 1];
}

interface Props {
  visible: boolean;
  onClose: () => void;
  onSave: (startDate: string, endDate: string) => void;
  initialStart?: string;
  initialEnd?: string;
}

interface MonthProps {
  year: number;
  month: number;
  startKey: string | null;
  endKey: string | null;
  onDayPress: (key: string) => void;
}

const CalendarMonth: React.FC<MonthProps> = ({ year, month, startKey, endKey, onDayPress }) => {
  const tKey = todayKey();
  const offset = monOffset(year, month);
  const totalDays = daysInMonth(year, month);
  const cells: (number | null)[] = Array(offset).fill(null);
  for (let d = 1; d <= totalDays; d++) cells.push(d);
  while (cells.length % 7 !== 0) cells.push(null);
  const weeks: (number | null)[][] = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
  const isInRange = (key: string) => {
    if (!startKey || !endKey) return false;
    return key > startKey && key < endKey;
  };
  return (
    <View style={mc.block}>
      <Text style={mc.monthLabel}>{AR_MONTHS[month]} {year}</Text>
      {weeks.map((week, wi) => (
        <View key={wi} style={mc.weekRow}>
          {week.map((day, di) => {
            if (!day) return <View key={di} style={mc.cell} />;
            const key = dateKey(year, month, day);
            const past = key < tKey;
            const isStart = key === startKey;
            const isEnd = key === endKey;
            const inRange = isInRange(key);
            const selected = isStart || isEnd;
            return (
              <TouchableOpacity
                key={di}
                style={[mc.cell, inRange && mc.cellRange]}
                onPress={() => !past && onDayPress(key)}
                disabled={past}
                activeOpacity={0.75}
              >
                <View style={[mc.circle, selected && mc.circleSelected]}>
                  <Text style={[mc.dayTxt, past && mc.pastTxt, selected && mc.selectedTxt]}>
                    {String(day).padStart(2, '0')}
                  </Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
      ))}
    </View>
  );
};

const mc = StyleSheet.create({
  block: { paddingHorizontal: spacing.lg, paddingTop: spacing.lg },
  monthLabel: { fontSize: fontSizes.md, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary, textAlign: 'right', marginBottom: spacing.md },
  weekRow: { flexDirection: 'row' },
  cell: { width: CELL, height: CELL, alignItems: 'center', justifyContent: 'center' },
  cellRange: { backgroundColor: colors.primarySoft },
  circle: { width: CELL - 4, height: CELL - 4, borderRadius: (CELL - 4) / 2, alignItems: 'center', justifyContent: 'center' },
  circleSelected: { backgroundColor: colors.primary },
  dayTxt: { fontSize: fontSizes.sm, fontFamily: 'Tajawal_500Medium', color: colors.textPrimary, textAlign: 'center' },
  pastTxt: { color: colors.textMuted, textDecorationLine: 'line-through' as const },
  selectedTxt: { color: colors.white, fontFamily: 'Tajawal_700Bold' },
});

export const DateRangePickerModal: React.FC<Props> = ({ visible, onClose, onSave, initialStart, initialEnd }) => {
  const insets = useSafeAreaInsets();
  const today = new Date();
  const [startKey, setStartKey] = useState<string | null>(initialStart ?? null);
  const [endKey, setEndKey] = useState<string | null>(initialEnd ?? null);
  const months: { year: number; month: number }[] = [];
  for (let i = 0; i < 2; i++) {
    const d = new Date(today.getFullYear(), today.getMonth() + i, 1);
    months.push({ year: d.getFullYear(), month: d.getMonth() });
  }
  const handleDay = (key: string) => {
    if (!startKey || (startKey && endKey)) { setStartKey(key); setEndKey(null); }
    else if (key < startKey) { setEndKey(startKey); setStartKey(key); }
    else if (key === startKey) { setStartKey(null); }
    else { setEndKey(key); }
  };
  const handleClear = () => { setStartKey(null); setEndKey(null); };
  const handleSave = () => { if (startKey) { onSave(startKey, endKey ?? startKey); onClose(); } };
  const rangeLabel = () => {
    if (!startKey && !endKey) return 'يرجى اختيار اليوم';
    if (startKey && !endKey) return formatAr(startKey);
    if (startKey && endKey) {
      const sp = startKey.split('-').map(Number);
      const ep = endKey.split('-').map(Number);
      if (sp[1] === ep[1]) return sp[2] + ' - ' + ep[2] + ' ' + AR_MONTHS[ep[1] - 1];
      return formatAr(startKey) + ' - ' + formatAr(endKey);
    }
    return '';
  };
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={s.overlay}>
        <View style={[s.sheet, { paddingBottom: Math.max(insets.bottom, spacing.lg) }]}>
          <View style={s.handle} />
          <View style={s.headerRow}>
            <TouchableOpacity onPress={handleClear} style={s.clearBtn}>
              <Text style={s.clearTxt}>الغاء التواريخ</Text>
            </TouchableOpacity>
            <Text style={s.headerTitle}>تغيير اليوم</Text>
            <TouchableOpacity onPress={onClose} style={s.chevronBtn}><ChevronSvg /></TouchableOpacity>
          </View>
          <ScrollView showsVerticalScrollIndicator={false} style={s.scroll}>
            {months.map(({ year, month }, idx) => (
              <React.Fragment key={year + '-' + month}>
                {idx > 0 && <View style={s.monthDivider} />}
                <CalendarMonth year={year} month={month} startKey={startKey} endKey={endKey} onDayPress={handleDay} />
              </React.Fragment>
            ))}
            <View style={{ height: 100 }} />
          </ScrollView>
          <View style={s.footer}>
            <TouchableOpacity style={[s.saveBtn, !startKey && s.saveBtnOff]} onPress={handleSave} disabled={!startKey} activeOpacity={0.85}>
              <Text style={s.saveTxt}>حفظ</Text>
            </TouchableOpacity>
            <View style={s.rangeRow}>
              <Text style={s.rangeTxt}>{rangeLabel()}</Text>
              <CalendarSvg />
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const s = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.35)', justifyContent: 'flex-end' },
  sheet: {
    backgroundColor: colors.white,
    borderTopLeftRadius: radii.xxl,
    borderTopRightRadius: radii.xxl,
    maxHeight: '88%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 20,
  },
  handle: { width: 36, height: 4, borderRadius: 2, backgroundColor: colors.border, alignSelf: 'center', marginTop: spacing.md, marginBottom: spacing.sm },
  headerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: spacing.lg, paddingVertical: spacing.md },
  chevronBtn: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { fontSize: fontSizes.lg, fontFamily: 'Tajawal_800ExtraBold', color: colors.textPrimary, textAlign: 'center', flex: 1 },
  clearBtn: { paddingHorizontal: 4 },
  clearTxt: { fontSize: fontSizes.sm, fontFamily: 'Tajawal_700Bold', color: colors.primary, textDecorationLine: 'underline' as const },
  scroll: { flexGrow: 0 },
  monthDivider: { height: 1, backgroundColor: colors.border, marginHorizontal: spacing.lg, marginTop: spacing.lg },
  footer: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: spacing.lg, paddingVertical: spacing.md,
    borderTopWidth: 1, borderTopColor: colors.border, backgroundColor: colors.white, gap: spacing.md,
  },
  saveBtn: { backgroundColor: colors.primary, paddingHorizontal: spacing.xxl, paddingVertical: spacing.md, borderRadius: radii.pill, minWidth: 110, alignItems: 'center' },
  saveBtnOff: { backgroundColor: colors.border },
  saveTxt: { color: colors.white, fontFamily: 'Tajawal_800ExtraBold', fontSize: fontSizes.md },
  rangeRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs, flex: 1, justifyContent: 'flex-end' },
  rangeTxt: { fontSize: fontSizes.md, color: colors.textSecondary, fontFamily: 'Tajawal_500Medium', textAlign: 'right' },
});
