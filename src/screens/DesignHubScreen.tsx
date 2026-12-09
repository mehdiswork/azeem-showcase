import React, { useState, useRef } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, FlatList,
  Image, Dimensions, TextInput, StatusBar, Modal, ScrollView, Animated,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path, Circle, Rect } from 'react-native-svg';
import { colors, radii, spacing, fontSizes, shadow } from '../theme';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import { ShareModal } from '../components/ShareModal';
import { SaveDesignModal } from '../components/SaveDesignModal';
import { SavedToast } from '../components/SavedToast';

const { width: SW, height: SH } = Dimensions.get('window');

// ── SVG Icons ─────────────────────────────────────────────────────────────

const ChevronRightSvg = () => (
  <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
    <Path d="M9 18l6-6-6-6" stroke={colors.textPrimary} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const DotsHorizSvg = () => (
  <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
    <Circle cx="5" cy="12" r="1.5" fill={colors.textPrimary} />
    <Circle cx="12" cy="12" r="1.5" fill={colors.textPrimary} />
    <Circle cx="19" cy="12" r="1.5" fill={colors.textPrimary} />
  </Svg>
);

const CheckSvg = () => (
  <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
    <Path d="M20 6L9 17l-5-5" stroke="#fff" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const StarSvg = () => (
  <Svg width={12} height={12} viewBox="0 0 24 24" fill={colors.accent}>
    <Path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </Svg>
);

const PlusSvg = () => (
  <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
    <Path d="M12 5v14M5 12h14" stroke="#fff" strokeWidth={2.5} strokeLinecap="round" />
  </Svg>
);

const MinusSvg = ({ col = colors.textSecondary }: { col?: string }) => (
  <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
    <Path d="M5 12h14" stroke={col} strokeWidth={2.5} strokeLinecap="round" />
  </Svg>
);

const TrashSvg = () => (
  <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
    <Path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" stroke={colors.destructive} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const EditSvg = () => (
  <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
    <Path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" stroke={colors.primary} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" stroke={colors.primary} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const CloseSvg = () => (
  <Svg width={12} height={12} viewBox="0 0 24 24" fill="none">
    <Path d="M18 6L6 18M6 6l12 12" stroke="#fff" strokeWidth={2.5} strokeLinecap="round" />
  </Svg>
);

// ── Tab Icons ─────────────────────────────────────────────────────────────

const StandsSvg = ({ active }: { active: boolean }) => (
  <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
    <Path d="M12 3l1 5H8l1-5" stroke={active ? colors.primary : colors.textMuted} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M8 8h8v10a2 2 0 01-2 2h-4a2 2 0 01-2-2V8z" stroke={active ? colors.primary : colors.textMuted} strokeWidth={1.5} fill={active ? colors.primarySoft : 'none'} />
    <Path d="M6 8h12" stroke={active ? colors.primary : colors.textMuted} strokeWidth={1.5} strokeLinecap="round" />
  </Svg>
);

const ChairTabSvg = ({ active }: { active: boolean }) => (
  <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
    <Path d="M6 3h12a1 1 0 011 1v5a1 1 0 01-1 1H6a1 1 0 01-1-1V4a1 1 0 011-1z" stroke={active ? colors.primary : colors.textMuted} strokeWidth={1.5} fill={active ? colors.primarySoft : 'none'} />
    <Path d="M5 10h14M8 10v10M16 10v10M8 16h8" stroke={active ? colors.primary : colors.textMuted} strokeWidth={1.5} strokeLinecap="round" />
  </Svg>
);

const TableTabSvg = ({ active }: { active: boolean }) => (
  <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
    <Rect x="4" y="4" width="16" height="5" rx="1" fill={active ? colors.primarySoft : 'none'} stroke={active ? colors.primary : colors.textMuted} strokeWidth={1.5} />
    <Path d="M8 9v10M16 9v10" stroke={active ? colors.primary : colors.textMuted} strokeWidth={1.5} strokeLinecap="round" />
  </Svg>
);

const BackdropSvg = ({ active }: { active: boolean }) => (
  <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
    <Rect x="3" y="3" width="18" height="14" rx="2" stroke={active ? colors.primary : colors.textMuted} strokeWidth={1.5} fill={active ? colors.primarySoft : 'none'} />
    <Path d="M3 17l4.5-4.5L10 15l4-4 7 6" stroke={active ? colors.primary : colors.textMuted} strokeWidth={1.3} strokeLinecap="round" strokeLinejoin="round" />
    <Circle cx="8" cy="8" r="2" fill={active ? colors.primary : colors.textMuted} />
    <Path d="M7 21h10" stroke={active ? colors.primary : colors.textMuted} strokeWidth={1.5} strokeLinecap="round" />
  </Svg>
);

const ColorWheelSvg = ({ active }: { active: boolean }) => (
  <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
    <Circle cx="12" cy="12" r="9" stroke={active ? colors.primary : colors.textMuted} strokeWidth={1.5} />
    <Path d="M12 3a9 9 0 016.364 15.364" stroke="#E74C3C" strokeWidth={3} strokeLinecap="round" />
    <Path d="M18.364 18.364A9 9 0 013 12" stroke="#F39C12" strokeWidth={3} strokeLinecap="round" />
    <Path d="M3 12a9 9 0 019-9" stroke="#2ECC71" strokeWidth={3} strokeLinecap="round" />
    <Circle cx="12" cy="12" r="3" fill={colors.white} />
  </Svg>
);

const TextTabSvg = ({ active }: { active: boolean }) => (
  <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
    <Path d="M4 7V4h16v3M9 20h6M12 4v16" stroke={active ? colors.primary : colors.textMuted} strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

// ── Data ──────────────────────────────────────────────────────────────────

const BOTTOM_TABS = [
  { id: 'text', label: '\u0627\u0644\u0643\u062a\u0627\u0628\u0629', Icon: TextTabSvg },
  { id: 'color', label: '\u0644\u0648\u0646 \u0627\u0644\u062b\u064a\u0645', Icon: ColorWheelSvg },
  { id: 'backgrounds', label: '\u062e\u0644\u0641\u064a\u0627\u062a', Icon: BackdropSvg },
  { id: 'tables', label: '\u0627\u0644\u0637\u0627\u0648\u0644\u0627\u062a', Icon: TableTabSvg },
  { id: 'chairs', label: '\u0627\u0644\u0643\u0631\u0627\u0633\u064a', Icon: ChairTabSvg },
  { id: 'stands', label: '\u0627\u0644\u0633\u062a\u0627\u0646\u062f\u0627\u062a', Icon: StandsSvg },
];

const TAB_LABELS: Record<string, string> = {
  chairs: '\u0627\u0644\u0643\u0631\u0627\u0633\u064a',
  stands: '\u0627\u0644\u0633\u062a\u0627\u0646\u062f\u0627\u062a',
  tables: '\u0627\u0644\u0637\u0627\u0648\u0644\u0627\u062a',
  backgrounds: '\u062e\u0644\u0641\u064a\u0627\u062a',
};

const SIZE_OPTIONS = [
  '\u0643\u0644 \u0627\u0644\u0623\u062d\u062c\u0627\u0645',
  '\u062d\u062c\u0645 \u0635\u063a\u064a\u0631',
  '\u062d\u062c\u0645 \u0645\u062a\u0648\u0633\u0637',
  '\u062d\u062c\u0645 \u0643\u0628\u064a\u0631',
];

const CHAIR_PRODUCTS = [
  { id: 'c1', name: '\u0643\u0631\u0633\u064a \u0623\u0646\u064a\u0642', price: 80, image: require('../../assets/showcase-illustration.png'), starred: true },
  { id: 'c2', name: '\u0643\u0631\u0633\u064a \u0641\u0627\u062e\u0631', price: 120, image: require('../../assets/showcase-illustration.png'), starred: false },
  { id: 'c3', name: '\u0643\u0631\u0633\u064a \u0643\u0644\u0627\u0633\u064a\u0643', price: 60, image: require('../../assets/showcase-illustration.png'), starred: true },
  { id: 'c4', name: '\u0643\u0631\u0633\u064a \u0639\u0635\u0631\u064a', price: 90, image: require('../../assets/showcase-illustration.png'), starred: false },
  { id: 'c5', name: '\u0643\u0631\u0633\u064a \u0645\u062e\u0645\u0644', price: 100, image: require('../../assets/showcase-illustration.png'), starred: true },
  { id: 'c6', name: '\u0643\u0631\u0633\u064a \u062e\u0634\u0628\u064a', price: 70, image: require('../../assets/showcase-illustration.png'), starred: false },
];
const STAND_PRODUCTS = [
  { id: 's1', name: '\u0633\u062a\u0627\u0646\u062f \u0643\u0644\u0627\u0633\u064a\u0643', price: 45, image: require('../../assets/showcase-illustration.png'), starred: false },
  { id: 's2', name: '\u0633\u062a\u0627\u0646\u062f \u0641\u0627\u062e\u0631', price: 65, image: require('../../assets/showcase-illustration.png'), starred: true },
  { id: 's3', name: '\u0633\u062a\u0627\u0646\u062f \u0645\u0639\u062f\u0646\u064a', price: 55, image: require('../../assets/showcase-illustration.png'), starred: false },
  { id: 's4', name: '\u0633\u062a\u0627\u0646\u062f \u062e\u0634\u0628\u064a', price: 50, image: require('../../assets/showcase-illustration.png'), starred: true },
];
const TABLE_PRODUCTS = [
  { id: 't1', name: '\u0637\u0627\u0648\u0644\u0629 \u0645\u0633\u062a\u062f\u064a\u0631\u0629', price: 150, image: require('../../assets/showcase-illustration.png'), starred: true },
  { id: 't2', name: '\u0637\u0627\u0648\u0644\u0629 \u0637\u0648\u064a\u0644\u0629', price: 200, image: require('../../assets/showcase-illustration.png'), starred: false },
  { id: 't3', name: '\u0637\u0627\u0648\u0644\u0629 \u0645\u0633\u062a\u0637\u064a\u0644\u0629', price: 180, image: require('../../assets/showcase-illustration.png'), starred: false },
  { id: 't4', name: '\u0637\u0627\u0648\u0644\u0629 \u0635\u063a\u064a\u0631\u0629', price: 90, image: require('../../assets/showcase-illustration.png'), starred: true },
];
const BG_PRODUCTS = [
  { id: 'b1', name: '\u062e\u0644\u0641\u064a\u0629 \u0628\u064a\u0636\u0627\u0621', price: 30, image: require('../../assets/showcase-illustration.png'), starred: false },
  { id: 'b2', name: '\u062e\u0644\u0641\u064a\u0629 \u0646\u0628\u0627\u062a\u064a\u0629', price: 50, image: require('../../assets/showcase-illustration.png'), starred: true },
  { id: 'b3', name: '\u062e\u0644\u0641\u064a\u0629 \u0645\u0639\u062f\u0646\u064a\u0629', price: 40, image: require('../../assets/showcase-illustration.png'), starred: false },
  { id: 'b4', name: '\u062e\u0644\u0641\u064a\u0629 \u062e\u0634\u0628\u064a\u0629', price: 45, image: require('../../assets/showcase-illustration.png'), starred: true },
];

const COLOR_SWATCHES = [
  '#E74C3C', '#C8A96E', '#1A5E32', '#7A1C30', 'rainbow',
  '#3D1C00', '#D4781A', '#C4A53E', '#D5D8DC', '#C4A882',
  '#8B0000', '#F0C800', '#F08080', '#1A1A1A', '#3498DB',
];

function getTabProducts(tabId: string) {
  switch (tabId) {
    case 'chairs': return CHAIR_PRODUCTS;
    case 'stands': return STAND_PRODUCTS;
    case 'tables': return TABLE_PRODUCTS;
    case 'backgrounds': return BG_PRODUCTS;
    default: return CHAIR_PRODUCTS;
  }
}

const ALL_PRODUCTS = [...CHAIR_PRODUCTS, ...STAND_PRODUCTS, ...TABLE_PRODUCTS, ...BG_PRODUCTS];
const GRID_ITEM_W = (SW - spacing.lg * 2 - spacing.sm) / 2;
const TAB_BAR_H = 72;
const PANEL_H = SH * 0.44;

// ── Product Grid Item ─────────────────────────────────────────────────────

interface ProductItem { id: string; name: string; price: number; image: any; starred: boolean; }

const ProductGridItem: React.FC<{
  item: ProductItem; selected: boolean; qty: number;
  onSelect: () => void; onQtyChange: (d: number) => void;
}> = ({ item, selected, qty, onSelect, onQtyChange }) => (
  <TouchableOpacity style={[pg.card, selected && pg.cardSel]} onPress={onSelect} activeOpacity={0.85}>
    {selected && <View style={pg.checkBadge}><CheckSvg /></View>}
    {item.starred && <View style={pg.starBadge}><StarSvg /></View>}
    <Image source={item.image} style={pg.img} resizeMode="cover" />
    <View style={pg.info}>
      <Text style={pg.name} numberOfLines={1}>{item.name}</Text>
      <Text style={pg.price}>{'\u20aa\u00a0'}{item.price}</Text>
      <View style={pg.qtyRow}>
        <TouchableOpacity style={pg.qtyPlus} onPress={() => onQtyChange(1)}><PlusSvg /></TouchableOpacity>
        <Text style={pg.qtyTxt}>{qty}</Text>
        <TouchableOpacity style={pg.qtyMinus} onPress={() => onQtyChange(-1)} disabled={qty === 0}>
          <MinusSvg col={qty > 0 ? colors.textPrimary : colors.textMuted} />
        </TouchableOpacity>
      </View>
    </View>
  </TouchableOpacity>
);

const pg = StyleSheet.create({
  card: { width: GRID_ITEM_W, backgroundColor: colors.white, borderRadius: radii.lg, overflow: 'hidden', borderWidth: 1.5, borderColor: 'transparent', ...shadow.card },
  cardSel: { borderColor: colors.primary },
  img: { width: '100%', height: 100 },
  checkBadge: { position: 'absolute', top: spacing.xs, right: spacing.xs, width: 24, height: 24, borderRadius: 12, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center', zIndex: 2 },
  starBadge: { position: 'absolute', top: spacing.xs, left: spacing.xs, width: 22, height: 22, borderRadius: 11, backgroundColor: colors.white, alignItems: 'center', justifyContent: 'center', zIndex: 2, ...shadow.card },
  info: { padding: spacing.sm, alignItems: 'flex-end' },
  name: { fontSize: fontSizes.sm, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary, textAlign: 'right' },
  price: { fontSize: fontSizes.xs, fontFamily: 'Tajawal_700Bold', color: colors.primary, marginTop: 2 },
  qtyRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs, marginTop: spacing.xs },
  qtyPlus: { width: 26, height: 26, borderRadius: 13, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  qtyMinus: { width: 26, height: 26, borderRadius: 13, borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center' },
  qtyTxt: { fontSize: fontSizes.xs, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary, minWidth: 18, textAlign: 'center' },
});

// ── Panel Section Header ──────────────────────────────────────────────────

const PanelSectionHeader: React.FC<{
  tabId: string; sizeLabel: string; hasFilter: boolean;
  onClearFilter: () => void; onSizePress: () => void;
}> = ({ tabId, sizeLabel, hasFilter, onClearFilter, onSizePress }) => {
  const label = TAB_LABELS[tabId] ?? '';
  return (
    <View style={ph.row}>
      <View style={ph.leftGroup}>
        {hasFilter && (
          <TouchableOpacity style={ph.cancelPill} onPress={onClearFilter} activeOpacity={0.8}>
            <CloseSvg />
            <Text style={ph.cancelTxt}>{'\u0625\u0644\u063a\u0627\u0621'}</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity style={ph.sizeBtn} onPress={onSizePress} activeOpacity={0.8}>
          <Text style={ph.sizeTxt}>{sizeLabel}</Text>
          <Image source={require('../../assets/showcase-icon.png')} style={ph.sortIcon} />
        </TouchableOpacity>
      </View>
      <Text style={ph.title}>{label}</Text>
    </View>
  );
};

const ph = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: spacing.lg, paddingVertical: spacing.sm, borderBottomWidth: 1, borderBottomColor: colors.borderSoft },
  title: { fontSize: fontSizes.md, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary },
  leftGroup: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  cancelPill: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: colors.primary, borderRadius: radii.pill, paddingHorizontal: spacing.sm, paddingVertical: 4 },
  cancelTxt: { fontSize: fontSizes.xs, color: '#fff', fontFamily: 'Tajawal_700Bold' },
  sizeBtn: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: colors.surface, borderRadius: radii.pill, paddingHorizontal: spacing.sm, paddingVertical: 4, borderWidth: 1, borderColor: colors.border },
  sizeTxt: { fontSize: fontSizes.xs, color: colors.textSecondary, fontFamily: 'Tajawal_500Medium' },
  sortIcon: { width: 14, height: 14, tintColor: colors.textMuted },
});

// ── Size Dropdown ─────────────────────────────────────────────────────────

const SizeDropdown: React.FC<{
  visible: boolean; selected: string; onSelect: (s: string) => void; onClose: () => void;
}> = ({ visible, selected, onSelect, onClose }) => (
  <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
    <TouchableOpacity style={sd.overlay} onPress={onClose} activeOpacity={1}>
      <View style={sd.menu}>
        {SIZE_OPTIONS.map(opt => (
          <TouchableOpacity key={opt} style={sd.item} onPress={() => { onSelect(opt); onClose(); }} activeOpacity={0.8}>
            {opt === selected && (
              <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
                <Path d="M20 6L9 17l-5-5" stroke={colors.primary} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
              </Svg>
            )}
            <Text style={[sd.optTxt, opt === selected && sd.optTxtActive]}>{opt}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </TouchableOpacity>
  </Modal>
);

const sd = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.2)' },
  menu: { position: 'absolute', bottom: PANEL_H + TAB_BAR_H, left: spacing.lg, backgroundColor: colors.white, borderRadius: radii.lg, minWidth: 160, overflow: 'hidden', elevation: 12, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.15, shadowRadius: 12 },
  item: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, paddingHorizontal: spacing.lg, paddingVertical: spacing.md, borderBottomWidth: 1, borderBottomColor: colors.borderSoft },
  optTxt: { fontSize: fontSizes.sm, fontFamily: 'Tajawal_500Medium', color: colors.textSecondary },
  optTxtActive: { color: colors.primary, fontFamily: 'Tajawal_700Bold' },
});

// ── Text Customization ────────────────────────────────────────────────────

const TextCustomSection: React.FC = () => {
  const [bgText, setBgText] = useState('');
  const [logo, setLogo] = useState(false);
  const [notes, setNotes] = useState('');
  const MAX = 500;
  return (
    <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: spacing.lg }}>
      <Text style={tc.label}>{'\u0627\u0644\u0643\u062a\u0627\u0628\u0629 \u0639\u0644\u0649 \u0627\u0644\u062e\u0644\u0641\u064a\u0629'}</Text>
      <View style={tc.taWrap}>
        <TextInput style={tc.ta} value={bgText} onChangeText={t => t.length <= MAX && setBgText(t)}
          placeholder={'\u0623\u0643\u062a\u0628 \u0639\u0644\u0649 \u062e\u0644\u0641\u064a\u0629 \u0627\u0644\u0631\u0643\u0646. \u0645\u062b\u0627\u0644: \u0645\u0631\u062d\u0628\u0627\u064b \u0628\u0643\u0645 \u0641\u064a \u0645\u0639\u0631\u0636 \u0627\u0644\u062f\u0648\u0644\u064a 2026'}
          placeholderTextColor={colors.textMuted} multiline textAlign="right" textAlignVertical="top" />
        <Text style={tc.counter}>{bgText.length}/{MAX}</Text>
      </View>
      <Text style={tc.label}>{'\u0634\u0639\u0627\u0631 \u0623\u0648 \u0635\u0648\u0631\u0629 \u0644\u0644\u0637\u0628\u0627\u0639\u0629'}</Text>
      {logo ? (
        <View style={tc.fileRow}>
          <TouchableOpacity onPress={() => setLogo(false)}><TrashSvg /></TouchableOpacity>
          <TouchableOpacity style={{ marginLeft: spacing.sm }}><EditSvg /></TouchableOpacity>
          <Text style={tc.fileName}>{'\u0645\u0644\u0641 \u0627\u0644\u0634\u0639\u0627\u0631 .PNG'}</Text>
        </View>
      ) : (
        <TouchableOpacity style={tc.uploadBtn} onPress={() => setLogo(true)} activeOpacity={0.8}>
          <Image source={require('../../assets/showcase-icon.png')} style={tc.uploadIcon} />
          <Text style={tc.uploadTxt}>{'\u0627\u0631\u0641\u0639 \u0635\u0648\u0631\u0629 \u0627\u0644\u0634\u0639\u0627\u0631'}</Text>
        </TouchableOpacity>
      )}
      <Text style={tc.hint}>{'\u2022 \u064a\u064f\u0631\u062c\u0649 \u0627\u062e\u062a\u064a\u0627\u0631 \u0645\u0644\u0641 \u0644\u0627 \u064a\u062a\u062c\u0627\u0648\u0632 10 \u0645\u064a\u062c\u0627\u0628\u0627\u064a\u062a. \u0627\u0644\u0635\u064a\u063a: JPG\u060c PNG\u060c PDF'}</Text>
      <Text style={tc.extraCost}>{'\u062a\u0643\u0644\u0641\u0629 \u0625\u0636\u0627\u0641\u064a\u0629: \u20aa\u00a080 +'}</Text>
      <Text style={tc.label}>{'\u0645\u0644\u0627\u062d\u0638\u0627\u062a \u0625\u0636\u0627\u0641\u064a\u0629 (\u0627\u062e\u062a\u064a\u0627\u0631\u064a)'}</Text>
      <TextInput style={tc.notes} value={notes} onChangeText={setNotes}
        placeholder={'\u0623\u0636\u0641 \u062a\u0639\u0644\u064a\u0645\u0627\u062a \u062e\u0627\u0635\u0629: \u0645\u0648\u0642\u0639 \u0627\u0644\u0634\u0639\u0627\u0631\u060c \u062a\u0646\u0633\u064a\u0642 \u0627\u0644\u0646\u0635...'}
        placeholderTextColor={colors.textMuted} multiline textAlign="right" textAlignVertical="top" />
    </ScrollView>
  );
};

const tc = StyleSheet.create({
  label: { fontSize: fontSizes.md, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary, textAlign: 'right', marginBottom: spacing.sm, marginTop: spacing.md },
  taWrap: { backgroundColor: colors.surface, borderRadius: radii.md, borderWidth: 1, borderColor: colors.border, padding: spacing.sm, minHeight: 100 },
  ta: { fontSize: fontSizes.sm, color: colors.textPrimary, fontFamily: 'Tajawal_400Regular', minHeight: 80, textAlign: 'right' },
  counter: { fontSize: fontSizes.xs, color: colors.textMuted, textAlign: 'left', marginTop: spacing.xs },
  fileRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end', backgroundColor: colors.surface, borderRadius: radii.md, borderWidth: 1, borderColor: colors.border, padding: spacing.md, gap: spacing.sm },
  fileName: { fontSize: fontSizes.sm, color: colors.textPrimary, fontFamily: 'Tajawal_500Medium', textAlign: 'right', flex: 1 },
  uploadBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: colors.surface, borderRadius: radii.md, borderWidth: 1.5, borderColor: colors.border, borderStyle: 'dashed', padding: spacing.lg, gap: spacing.sm },
  uploadIcon: { width: 22, height: 22, tintColor: colors.textMuted },
  uploadTxt: { fontSize: fontSizes.sm, color: colors.textMuted, fontFamily: 'Tajawal_500Medium' },
  hint: { fontSize: fontSizes.xs, color: colors.textMuted, textAlign: 'right', marginTop: spacing.xs },
  extraCost: { fontSize: fontSizes.sm, color: colors.primary, fontFamily: 'Tajawal_700Bold', textAlign: 'right', marginTop: spacing.xs, marginBottom: spacing.md },
  notes: { backgroundColor: colors.surface, borderRadius: radii.md, borderWidth: 1, borderColor: colors.border, padding: spacing.md, fontSize: fontSizes.sm, color: colors.textPrimary, fontFamily: 'Tajawal_400Regular', minHeight: 80, textAlign: 'right' },
});

// ── Color Picker ──────────────────────────────────────────────────────────

const ColorPickerSection: React.FC<{
  onSelect: (color: string) => void; selected: string | null;
  onClear: () => void; hasFilter: boolean;
}> = ({ onSelect, selected, onClear, hasFilter }) => (
  <View style={{ flex: 1 }}>
    <View style={ph.row}>
      <View style={ph.leftGroup}>
        {hasFilter && (
          <TouchableOpacity style={ph.cancelPill} onPress={onClear} activeOpacity={0.8}>
            <CloseSvg />
            <Text style={ph.cancelTxt}>{'\u0625\u0644\u063a\u0627\u0621'}</Text>
          </TouchableOpacity>
        )}
      </View>
      <Text style={ph.title}>{'\u0644\u0648\u0646 \u062b\u064a\u0645 \u0627\u0644\u0631\u0643\u0646'}</Text>
    </View>
    <ScrollView contentContainerStyle={cp.grid}>
      {COLOR_SWATCHES.map((c, i) => (
        <TouchableOpacity key={i} onPress={() => onSelect(c)} activeOpacity={0.85}
          style={[cp.swatch, c === 'rainbow' ? cp.rainbow : { backgroundColor: c }, selected === c && cp.swatchSel]}
        >
          {c === 'rainbow' && (
            <View style={cp.rainbowInner}>
              <View style={[cp.rainbowSegment, { backgroundColor: '#E74C3C' }]} />
              <View style={[cp.rainbowSegment, { backgroundColor: '#F39C12' }]} />
              <View style={[cp.rainbowSegment, { backgroundColor: '#2ECC71' }]} />
              <View style={[cp.rainbowSegment, { backgroundColor: '#3498DB' }]} />
              <View style={[cp.rainbowSegment, { backgroundColor: '#9B59B6' }]} />
            </View>
          )}
          {selected === c && c !== 'rainbow' && (
            <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
              <Path d="M20 6L9 17l-5-5" stroke="#fff" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
            </Svg>
          )}
        </TouchableOpacity>
      ))}
    </ScrollView>
  </View>
);

const cp = StyleSheet.create({
  grid: { padding: spacing.lg, flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md, justifyContent: 'flex-end' },
  swatch: { width: 50, height: 50, borderRadius: 25, alignItems: 'center', justifyContent: 'center', borderWidth: 1.5, borderColor: 'transparent', overflow: 'hidden' },
  rainbow: { backgroundColor: '#fff' },
  rainbowInner: { flexDirection: 'row', width: '100%', height: '100%' },
  rainbowSegment: { flex: 1, height: '100%' },
  swatchSel: { borderColor: colors.textPrimary, borderWidth: 2.5 },
});

// ── More Options Menu ─────────────────────────────────────────────────────

const MoreOptionsMenu: React.FC<{
  visible: boolean; onClose: () => void; onSave: () => void; onShare: () => void;
}> = ({ visible, onClose, onSave, onShare }) => (
  <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
    <TouchableOpacity style={mo.overlay} onPress={onClose} activeOpacity={1}>
      <View style={mo.menu}>
        <TouchableOpacity style={mo.item} onPress={() => { onClose(); onSave(); }} activeOpacity={0.8}>
          <Text style={mo.itemTxt}>{'\u062d\u0641\u0638 \u0627\u0644\u062a\u0635\u0645\u064a\u0645'}</Text>
        </TouchableOpacity>
        <View style={mo.divider} />
        <TouchableOpacity style={mo.item} onPress={() => { onClose(); onShare(); }} activeOpacity={0.8}>
          <Text style={mo.itemTxt}>{'\u0645\u0634\u0627\u0631\u0643\u0629'}</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  </Modal>
);

const mo = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.3)' },
  menu: { position: 'absolute', top: 70, left: spacing.lg, backgroundColor: colors.white, borderRadius: radii.lg, minWidth: 160, overflow: 'hidden', shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.15, shadowRadius: 12, elevation: 12 },
  item: { paddingHorizontal: spacing.lg, paddingVertical: spacing.md + 2 },
  itemTxt: { fontSize: fontSizes.md, fontFamily: 'Tajawal_500Medium', color: colors.textPrimary, textAlign: 'right' },
  divider: { height: 1, backgroundColor: colors.borderSoft, marginHorizontal: spacing.sm },
});

// ── Screen ────────────────────────────────────────────────────────────────

type Props = NativeStackScreenProps<RootStackParamList, 'DesignHub'>;

export const DesignHubScreen: React.FC<Props> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState<string>('chairs');
  const [panelOpen, setPanelOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<string | null>('c1');
  const [selectedColor, setSelectedColor] = useState<string | null>('#7A1C30');
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [showMore, setShowMore] = useState(false);
  const [showShare, setShowShare] = useState(false);
  const [showSave, setShowSave] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const [showSizeDropdown, setShowSizeDropdown] = useState(false);
  const [selectedSize, setSelectedSize] = useState(SIZE_OPTIONS[0]);

  const panelAnim = useRef(new Animated.Value(0)).current;

  const togglePanel = (tab: string) => {
    if (activeTab === tab && panelOpen) {
      Animated.spring(panelAnim, { toValue: 0, useNativeDriver: false, tension: 65, friction: 11 }).start(() => setPanelOpen(false));
    } else {
      setActiveTab(tab);
      if (!panelOpen) {
        setPanelOpen(true);
        Animated.spring(panelAnim, { toValue: 1, useNativeDriver: false, tension: 65, friction: 11 }).start();
      }
    }
  };

  const adjustQty = (id: string, d: number) =>
    setQuantities(prev => ({ ...prev, [id]: Math.max(0, (prev[id] ?? 0) + d) }));

  const totalPrice = Object.entries(quantities).reduce((sum, [id, qty]) => {
    const p = ALL_PRODUCTS.find(x => x.id === id);
    return sum + (p ? p.price * qty : 0);
  }, 0);

  const panelHeight = panelAnim.interpolate({ inputRange: [0, 1], outputRange: [0, PANEL_H] });
  const thumbnails = CHAIR_PRODUCTS.slice(0, 4).map(p => p.image);
  const hasFilter = selectedSize !== SIZE_OPTIONS[0];

  const handleSaveDesign = (name: string) => {
    setToastMsg('\u062a\u0645 \u062d\u0641\u0638 \u0631\u0643\u0646 \u0627\u0644\u0636\u064a\u0627\u0641\u0629 "' + name + '"');
    setShowToast(true);
  };

  // Background display image: use venue preview when color selected, or fav-place for products
  const displayBg = selectedColor === 'rainbow'
    ? require('../../assets/showcase-illustration.png')
    : require('../../assets/showcase-illustration.png');

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />

      {/* ── HEADER ── */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.circleBtn} onPress={() => navigation.goBack()} activeOpacity={0.8}>
          <ChevronRightSvg />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{'\u0635\u0645\u0645 \u0631\u0643\u0646 \u0636\u064a\u0627\u0641\u062a\u0643'}</Text>
        <View style={styles.headerLeft}>
          <TouchableOpacity
            style={styles.priceBadge}
            onPress={() => navigation.navigate('BookingReview')}
            activeOpacity={0.85}
          >
            <Image source={require('../../assets/showcase-icon.png')} style={styles.basketIcon} />
            <Text style={styles.priceTxt}>{'\u20aa\u00a0'}{totalPrice || 80} {'\u062d\u0640'}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.circleBtn} onPress={() => setShowMore(true)} activeOpacity={0.8}>
            <DotsHorizSvg />
          </TouchableOpacity>
        </View>
      </View>

      {/* ── MAIN DISPLAY AREA ── */}
      <View style={styles.displayArea}>
        <Image source={displayBg} style={styles.displayBg} resizeMode="cover" />
        {/* Undo/Redo */}
        <View style={styles.undoRedoRow}>
          <TouchableOpacity style={styles.undoRedoBtn}>
            <Image source={require('../../assets/showcase-icon.png')} style={styles.undoRedoIcon} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.undoRedoBtn}>
            <Image source={require('../../assets/showcase-icon.png')} style={styles.undoRedoIcon} />
          </TouchableOpacity>
        </View>
      </View>

      {/* ── DRAG HANDLE ── */}
      {panelOpen && (
        <View style={styles.dragHandleBar}>
          <View style={styles.dragHandle} />
        </View>
      )}

      {/* ── PRODUCT PANEL (animated slide-up) ── */}
      <Animated.View style={[styles.panel, { height: panelHeight }]}>
        {panelOpen && (() => {
          if (activeTab === 'text') return <TextCustomSection />;
          if (activeTab === 'color') return (
            <ColorPickerSection
              onSelect={setSelectedColor}
              selected={selectedColor}
              onClear={() => setSelectedColor(null)}
              hasFilter={selectedColor !== null}
            />
          );
          const products = getTabProducts(activeTab);
          return (
            <View style={{ flex: 1 }}>
              <PanelSectionHeader
                tabId={activeTab}
                sizeLabel={selectedSize}
                hasFilter={hasFilter}
                onClearFilter={() => setSelectedSize(SIZE_OPTIONS[0])}
                onSizePress={() => setShowSizeDropdown(true)}
              />
              <FlatList
                data={products}
                numColumns={2}
                keyExtractor={i => i.id}
                contentContainerStyle={pp.grid}
                columnWrapperStyle={pp.row}
                showsVerticalScrollIndicator={false}
                renderItem={({ item }) => (
                  <ProductGridItem
                    item={item}
                    selected={selectedProduct === item.id}
                    qty={quantities[item.id] ?? 0}
                    onSelect={() => setSelectedProduct(item.id)}
                    onQtyChange={d => adjustQty(item.id, d)}
                  />
                )}
              />
            </View>
          );
        })()}
      </Animated.View>

      {/* ── BOTTOM TAB BAR ── */}
      <View style={[styles.tabBar, { height: TAB_BAR_H + Math.max(insets.bottom, 0), paddingBottom: Math.max(insets.bottom, 4) }]}>
        {BOTTOM_TABS.map(tab => {
          const active = activeTab === tab.id && panelOpen;
          return (
            <TouchableOpacity key={tab.id} style={styles.tabItem} onPress={() => togglePanel(tab.id)} activeOpacity={0.75}>
              <tab.Icon active={active} />
              <Text style={[styles.tabLabel, active && styles.tabLabelActive]}>{tab.label}</Text>
              {active && <View style={styles.tabUnderline} />}
            </TouchableOpacity>
          );
        })}
      </View>

      {/* ── REVIEW BUTTON ── */}
      {!panelOpen && (
        <TouchableOpacity
          style={[styles.reviewBtn, { bottom: TAB_BAR_H + Math.max(insets.bottom, 0) + spacing.md }]}
          onPress={() => navigation.navigate('BookingReview')}
          activeOpacity={0.85}
        >
          <Text style={styles.reviewBtnTxt}>{'\u0645\u0631\u0627\u062c\u0639\u0629 \u0627\u0644\u062d\u062c\u0632'}</Text>
        </TouchableOpacity>
      )}

      {/* ── MODALS ── */}
      <MoreOptionsMenu visible={showMore} onClose={() => setShowMore(false)} onSave={() => setShowSave(true)} onShare={() => setShowShare(true)} />
      <SizeDropdown visible={showSizeDropdown} selected={selectedSize} onSelect={setSelectedSize} onClose={() => setShowSizeDropdown(false)} />
      <ShareModal visible={showShare} onClose={() => setShowShare(false)} thumbnails={thumbnails} />
      <SaveDesignModal visible={showSave} onClose={() => setShowSave(false)} onSave={handleSaveDesign} thumbnails={thumbnails} />
      <SavedToast visible={showToast} message={toastMsg} onHide={() => setShowToast(false)} />
    </View>
  );
};

const pp = StyleSheet.create({
  grid: { paddingHorizontal: spacing.lg, paddingVertical: spacing.md, paddingBottom: spacing.xxl },
  row: { gap: spacing.sm, marginBottom: spacing.sm },
});

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#E8E4DF' },

  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: spacing.lg, paddingVertical: spacing.sm,
    backgroundColor: 'transparent', position: 'absolute', top: 0, left: 0, right: 0, zIndex: 10,
  },
  circleBtn: {
    width: 44, height: 44, borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.92)', alignItems: 'center', justifyContent: 'center',
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.08, shadowRadius: 4, elevation: 2,
  },
  headerTitle: { fontSize: fontSizes.lg, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary, textAlign: 'center', flex: 1, marginHorizontal: spacing.sm },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  priceBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.primary, borderRadius: radii.pill, paddingHorizontal: spacing.md, paddingVertical: spacing.xs + 2, gap: 4 },
  priceTxt: { fontSize: fontSizes.sm, color: '#fff', fontFamily: 'Tajawal_700Bold' },
  basketIcon: { width: 16, height: 16, tintColor: '#fff' },

  displayArea: { flex: 1, backgroundColor: '#E8E4DF', position: 'relative' },
  displayBg: { width: '100%', height: '100%', position: 'absolute' },

  undoRedoRow: { position: 'absolute', bottom: spacing.lg, right: spacing.lg, flexDirection: 'row', gap: spacing.sm },
  undoRedoBtn: {
    width: 44, height: 44, borderRadius: radii.md,
    backgroundColor: 'rgba(255,255,255,0.92)', alignItems: 'center', justifyContent: 'center',
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.12, shadowRadius: 6, elevation: 4,
  },
  undoRedoIcon: { width: 22, height: 22, tintColor: colors.textSecondary },

  dragHandleBar: { backgroundColor: colors.white, paddingTop: spacing.sm, alignItems: 'center' },
  dragHandle: { width: 36, height: 4, borderRadius: 2, backgroundColor: colors.border, marginBottom: spacing.xs },

  panel: { backgroundColor: colors.white, overflow: 'hidden' },

  tabBar: { flexDirection: 'row', backgroundColor: colors.white, borderTopWidth: 1, borderTopColor: colors.borderSoft, paddingTop: spacing.xs },
  tabItem: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingVertical: spacing.xs, position: 'relative' },
  tabLabel: { fontSize: 9, fontFamily: 'Tajawal_500Medium', color: colors.textMuted, marginTop: 2, textAlign: 'center' },
  tabLabelActive: { color: colors.primary, fontFamily: 'Tajawal_700Bold' },
  tabUnderline: { position: 'absolute', bottom: 0, left: '15%', right: '15%', height: 2, backgroundColor: colors.primary, borderRadius: 1 },

  reviewBtn: {
    position: 'absolute', left: spacing.lg, right: spacing.lg,
    backgroundColor: colors.primary, borderRadius: radii.pill, paddingVertical: spacing.md + 2, alignItems: 'center',
    shadowColor: colors.primary, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.35, shadowRadius: 12, elevation: 8,
  },
  reviewBtnTxt: { color: '#fff', fontSize: fontSizes.lg, fontFamily: 'Tajawal_700Bold' },
});
