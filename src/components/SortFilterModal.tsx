import React, { useState, useRef, useCallback } from 'react';
import {
  Modal, View, Text, TouchableOpacity, StyleSheet,
  Dimensions, PanResponder, Animated,
} from 'react-native';
import Svg, { Path, Circle } from 'react-native-svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, radii, spacing, fontSizes } from '../theme';

const { width: SW } = Dimensions.get('window');
const SLIDER_W = SW - spacing.lg * 2 - 40;
const MAX_PRICE = 10000;

// ── SVG Icons ──────────────────────────────────────────────────────────────

const CloseSvg = () => (
  <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
    <Path d="M18 6L6 18M6 6l12 12" stroke={colors.textPrimary} strokeWidth={2} strokeLinecap="round" />
  </Svg>
);

const StarSvg = () => (
  <Svg width={14} height={14} viewBox="0 0 24 24" fill={colors.accent}>
    <Path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </Svg>
);

const RadioSvg = ({ active }: { active: boolean }) => (
  <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
    <Circle cx="12" cy="12" r="9" stroke={active ? colors.primary : colors.border} strokeWidth={2} />
    {active && <Circle cx="12" cy="12" r="5" fill={colors.primary} />}
  </Svg>
);

// ── Sort Options ───────────────────────────────────────────────────────────

const SORT_OPTIONS = [
  { id: 'best', label: 'الأنسب' },
  { id: 'price_asc', label: 'السعر: من الأقل إلى الأعلى' },
  { id: 'price_desc', label: 'السعر: من الأعلى إلى الأقل' },
  { id: 'newest', label: 'الأحدث' },
  { id: 'popular', label: 'الأكثر طلبا', star: true },
];

// ── Props ──────────────────────────────────────────────────────────────────

export interface FilterState {
  sort: string;
  priceMin: number;
  priceMax: number;
}

interface Props {
  visible: boolean;
  onClose: () => void;
  onApply: (state: FilterState) => void;
  initialState?: FilterState;
}

// ── Price Slider ───────────────────────────────────────────────────────────

const PriceSlider: React.FC<{
  minVal: number;
  maxVal: number;
  onChangeMin: (v: number) => void;
  onChangeMax: (v: number) => void;
}> = ({ minVal, maxVal, onChangeMin, onChangeMax }) => {
  const minX = useRef(new Animated.Value((minVal / MAX_PRICE) * SLIDER_W)).current;
  const maxX = useRef(new Animated.Value((maxVal / MAX_PRICE) * SLIDER_W)).current;

  const minXRef = useRef((minVal / MAX_PRICE) * SLIDER_W);
  const maxXRef = useRef((maxVal / MAX_PRICE) * SLIDER_W);

  const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

  const panMin = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onPanResponderMove: (_, g) => {
      const nx = clamp(minXRef.current + g.dx, 0, maxXRef.current - 20);
      minX.setValue(nx);
      onChangeMin(Math.round((nx / SLIDER_W) * MAX_PRICE));
    },
    onPanResponderRelease: (_, g) => {
      minXRef.current = clamp(minXRef.current + g.dx, 0, maxXRef.current - 20);
    },
  });

  const panMax = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onPanResponderMove: (_, g) => {
      const nx = clamp(maxXRef.current + g.dx, minXRef.current + 20, SLIDER_W);
      maxX.setValue(nx);
      onChangeMax(Math.round((nx / SLIDER_W) * MAX_PRICE));
    },
    onPanResponderRelease: (_, g) => {
      maxXRef.current = clamp(maxXRef.current + g.dx, minXRef.current + 20, SLIDER_W);
    },
  });

  const trackLeft = Animated.add(minX, 10);
  const trackWidth = Animated.subtract(Animated.add(maxX, 10), trackLeft);

  return (
    <View style={sl.root}>
      {/* Track base */}
      <View style={[sl.track, { width: SLIDER_W }]}>
        {/* Filled range */}
        <Animated.View style={[sl.filled, { left: trackLeft, width: trackWidth }]} />
        {/* Min handle */}
        <Animated.View style={[sl.handle, { left: minX }]} {...panMin.panHandlers} />
        {/* Max handle */}
        <Animated.View style={[sl.handle, { left: maxX }]} {...panMax.panHandlers} />
      </View>
    </View>
  );
};

const sl = StyleSheet.create({
  root: { paddingHorizontal: 20, marginVertical: spacing.lg },
  track: {
    height: 4,
    backgroundColor: colors.border,
    borderRadius: 2,
    position: 'relative',
  },
  filled: {
    position: 'absolute',
    height: 4,
    backgroundColor: colors.primary,
    borderRadius: 2,
    top: 0,
  },
  handle: {
    position: 'absolute',
    top: -10,
    width: 22, height: 22,
    borderRadius: 11,
    backgroundColor: colors.white,
    borderWidth: 2.5,
    borderColor: colors.primary,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
  },
});

// ── Modal ──────────────────────────────────────────────────────────────────

export const SortFilterModal: React.FC<Props> = ({
  visible, onClose, onApply, initialState,
}) => {
  const insets = useSafeAreaInsets();
  const [sort, setSort] = useState(initialState?.sort ?? 'best');
  const [priceMin, setPriceMin] = useState(initialState?.priceMin ?? 0);
  const [priceMax, setPriceMax] = useState(initialState?.priceMax ?? MAX_PRICE);

  const handleClear = () => { setSort('best'); setPriceMin(0); setPriceMax(MAX_PRICE); };
  const handleApply = () => { onApply({ sort, priceMin, priceMax }); onClose(); };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={s.overlay}>
        <View style={[s.sheet, { paddingBottom: Math.max(insets.bottom, spacing.lg) }]}>
          <View style={s.handle} />

          {/* Header */}
          <View style={s.headerRow}>
            <TouchableOpacity onPress={onClose} style={s.closeBtn}><CloseSvg /></TouchableOpacity>
            <Text style={s.headerTitle}>الفلتر والترتيب</Text>
            <View style={{ width: 36 }} />
          </View>

          <View style={s.divider} />

          {/* Sort section */}
          <View style={s.section}>
            <Text style={s.sectionTitle}>الترتيب</Text>
            {SORT_OPTIONS.map(opt => (
              <TouchableOpacity
                key={opt.id}
                style={s.sortRow}
                onPress={() => setSort(opt.id)}
                activeOpacity={0.75}
              >
                <RadioSvg active={sort === opt.id} />
                <View style={s.sortLabelRow}>
                  <Text style={[s.sortLabel, sort === opt.id && s.sortLabelActive]}>{opt.label}</Text>
                  {opt.star && <StarSvg />}
                </View>
              </TouchableOpacity>
            ))}
          </View>

          <View style={s.divider} />

          {/* Price section */}
          <View style={s.section}>
            <Text style={s.sectionTitle}>النطاق السعري</Text>
            <View style={s.priceInputRow}>
              <View style={s.priceInput}>
                <Text style={s.priceInputVal}>ر {priceMax.toLocaleString()}</Text>
              </View>
              <Text style={s.priceDash}>—</Text>
              <View style={s.priceInput}>
                <Text style={s.priceInputVal}>ر {priceMin.toLocaleString()}</Text>
              </View>
            </View>
            <PriceSlider
              minVal={priceMin}
              maxVal={priceMax}
              onChangeMin={setPriceMin}
              onChangeMax={setPriceMax}
            />
            <View style={s.priceRangeLabels}>
              <Text style={s.priceRangeLabel}>ر {MAX_PRICE.toLocaleString()}</Text>
              <Text style={s.priceRangeLabel}>ر 0</Text>
            </View>
          </View>

          {/* Footer */}
          <View style={s.footer}>
            <TouchableOpacity style={s.applyBtn} onPress={handleApply} activeOpacity={0.85}>
              <Text style={s.applyTxt}>عرض النتائج (500)</Text>
            </TouchableOpacity>
            <TouchableOpacity style={s.clearBtn2} onPress={handleClear} activeOpacity={0.75}>
              <Text style={s.clearTxt}>الغاء الكل</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const s = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', justifyContent: 'flex-end' },
  sheet: {
    backgroundColor: colors.white,
    borderTopLeftRadius: radii.xxl,
    borderTopRightRadius: radii.xxl,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 20,
  },
  handle: { width: 36, height: 4, borderRadius: 2, backgroundColor: colors.border, alignSelf: 'center', marginTop: spacing.md, marginBottom: spacing.sm },
  headerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: spacing.lg, paddingVertical: spacing.md },
  closeBtn: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { fontSize: fontSizes.lg, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary, textAlign: 'center', flex: 1 },
  divider: { height: 1, backgroundColor: colors.borderSoft, marginHorizontal: spacing.lg },
  section: { paddingHorizontal: spacing.lg, paddingVertical: spacing.md },
  sectionTitle: { fontSize: fontSizes.md, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary, textAlign: 'right', marginBottom: spacing.sm },
  sortRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: spacing.sm, gap: spacing.md },
  sortLabelRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs, flex: 1, justifyContent: 'flex-end' },
  sortLabel: { fontSize: fontSizes.md, fontFamily: 'Tajawal_400Regular', color: colors.textSecondary, textAlign: 'right' },
  sortLabelActive: { color: colors.textPrimary, fontFamily: 'Tajawal_700Bold' },
  priceInputRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, justifyContent: 'flex-end' },
  priceInput: {
    flex: 1, backgroundColor: colors.surface, borderRadius: radii.md,
    borderWidth: 1, borderColor: colors.border,
    paddingVertical: spacing.sm, paddingHorizontal: spacing.md,
    alignItems: 'center',
  },
  priceInputVal: { fontSize: fontSizes.md, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary },
  priceDash: { fontSize: fontSizes.lg, color: colors.textMuted },
  priceRangeLabels: { flexDirection: 'row', justifyContent: 'space-between' },
  priceRangeLabel: { fontSize: fontSizes.xs, color: colors.textMuted, fontFamily: 'Tajawal_400Regular' },
  footer: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingHorizontal: spacing.lg, paddingVertical: spacing.md, borderTopWidth: 1, borderTopColor: colors.borderSoft },
  applyBtn: { flex: 1, backgroundColor: colors.primary, borderRadius: radii.pill, paddingVertical: spacing.md, alignItems: 'center' },
  applyTxt: { color: colors.white, fontSize: fontSizes.md, fontFamily: 'Tajawal_700Bold' },
  clearBtn2: { paddingHorizontal: spacing.md },
  clearTxt: { fontSize: fontSizes.sm, color: colors.textSecondary, fontFamily: 'Tajawal_500Medium' },
});
