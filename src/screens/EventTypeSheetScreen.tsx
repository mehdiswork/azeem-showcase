import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, radii, spacing, fontSizes, shadow } from '../theme';
import type { RootStackScreenProps } from '../navigation/types';

const SORT = ['الأكثر صلة', 'الأعلى تقييماً', 'الأكثر مبيعاً', 'الأقل سعراً', 'الأعلى سعراً'];
const PLACE_TYPES = ['قصر', 'فيلا', 'كوخ', 'قاعة مناسبات', 'قاعة أفراح', 'بيت على البحر', 'صالة', 'خيمة', 'مجلس', 'حديقة مناسبات'];
const OUTDOOR = ['سطح', 'شرفة', 'حديقة', 'مسبح'];
const FACILITIES = ['موقف', 'مسرح منزلي', 'وايفاي', 'تلفاز', 'مكيف', 'حمام'];
const PRIVACY = ['خاص', 'عائلي', 'مختلط', 'رجالي', 'نسائي'];

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <View style={{ marginTop: spacing.lg }}>
    <Text style={styles.sectionTitle}>{title}</Text>
    {children}
  </View>
);

const Radio: React.FC<{ label: string; on: boolean; onPress: () => void }> = ({ label, on, onPress }) => (
  <TouchableOpacity onPress={onPress} style={styles.optRow}>
    <View style={[styles.radio, on && styles.radioOn]}>{on && <View style={styles.radioDot} />}</View>
    <Text style={styles.optLabel}>{label}</Text>
  </TouchableOpacity>
);

const Check: React.FC<{ label: string; on: boolean; onPress: () => void }> = ({ label, on, onPress }) => (
  <TouchableOpacity onPress={onPress} style={styles.optRow}>
    <View style={[styles.checkBox, on && styles.checkBoxOn]}>{on && <Text style={styles.checkMark}>✓</Text>}</View>
    <Text style={styles.optLabel}>{label}</Text>
  </TouchableOpacity>
);

const Pill: React.FC<{ label: string; on: boolean; onPress: () => void }> = ({ label, on, onPress }) => (
  <TouchableOpacity onPress={onPress} style={[styles.pill, on && styles.pillOn]}>
    <Text style={[styles.pillTxt, on && styles.pillTxtOn]}>{label}</Text>
  </TouchableOpacity>
);

export const EventTypeSheetScreen: React.FC<RootStackScreenProps<'EventTypeSheet'>> = ({navigation }) => {
  const insets = useSafeAreaInsets();
  const [sort, setSort] = useState(0);
  const [priceMin, setPriceMin] = useState('0');
  const [priceMax, setPriceMax] = useState('10000');
  const [types, setTypes] = useState<string[]>(['فيلا']);
  const [outdoor, setOutdoor] = useState<string[]>([]);
  const [facs, setFacs] = useState<string[]>([]);
  const [privacy, setPrivacy] = useState<string[]>([]);

  const toggle = (arr: string[], set: (v: string[]) => void, v: string) =>
    set(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

  return (
    <View style={[styles.safe, { paddingTop: insets.top }]}>
      <View style={styles.handle} />
      <View style={styles.head}>
        <TouchableOpacity onPress={() => navigation.goBack()}><Text style={styles.close}>✕</Text></TouchableOpacity>
        <Text style={styles.title}>الفلتر</Text>
        <TouchableOpacity onPress={() => { setTypes([]); setOutdoor([]); setFacs([]); setPrivacy([]); }}>
          <Text style={styles.reset}>إعادة تعيين</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={{ paddingHorizontal: spacing.lg, paddingBottom: 120 }}>
        <Section title="ترتيب حسب">
          {SORT.map((s, i) => <Radio key={s} label={s} on={sort === i} onPress={() => setSort(i)} />)}
        </Section>

        <Section title="السعر (ر.س)">
          <View style={styles.priceRow}>
            <View style={styles.priceBox}>
              <TextInput value={priceMax} onChangeText={setPriceMax} keyboardType="numeric" style={styles.priceInput} textAlign="center" />
              <Text style={styles.priceLabel}>الأعلى</Text>
            </View>
            <View style={styles.dashLine} />
            <View style={styles.priceBox}>
              <TextInput value={priceMin} onChangeText={setPriceMin} keyboardType="numeric" style={styles.priceInput} textAlign="center" />
              <Text style={styles.priceLabel}>الأقل</Text>
            </View>
          </View>
          <View style={styles.track}>
            <View style={styles.trackFill} />
            <View style={[styles.thumb, { left: '10%' }]} />
            <View style={[styles.thumb, { left: '70%' }]} />
          </View>
        </Section>

        <Section title="نوع المكان">
          {PLACE_TYPES.map((t) => <Check key={t} label={t} on={types.includes(t)} onPress={() => toggle(types, setTypes, t)} />)}
        </Section>

        <Section title="المساحات الخارجية">
          {OUTDOOR.map((t) => <Check key={t} label={t} on={outdoor.includes(t)} onPress={() => toggle(outdoor, setOutdoor, t)} />)}
        </Section>

        <Section title="مرافق وتجهيزات">
          <View style={styles.pillsWrap}>
            {FACILITIES.map((f) => <Pill key={f} label={f} on={facs.includes(f)} onPress={() => toggle(facs, setFacs, f)} />)}
          </View>
        </Section>

        <Section title="خصوصية المكان">
          <View style={styles.pillsWrap}>
            {PRIVACY.map((p) => <Pill key={p} label={p} on={privacy.includes(p)} onPress={() => toggle(privacy, setPrivacy, p)} />)}
          </View>
        </Section>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.cancelBtn}>
          <Text style={styles.cancelTxt}>الغاء</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.applyBtn}>
          <Text style={styles.applyTxt}>عرض النتائج (500)</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.white },
  handle: { width: 56, height: 4, borderRadius: 2, backgroundColor: colors.border, alignSelf: 'center', marginTop: spacing.sm },
  head: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: spacing.lg, paddingVertical: spacing.md },
  title: { fontSize: fontSizes.xl, fontFamily: 'Tajawal_800ExtraBold', color: colors.textPrimary, textAlign: 'right' },
  close: { fontSize: 22, color: colors.textPrimary, fontFamily: 'Tajawal_700Bold', width: 30 },
  reset: { color: colors.primary, fontFamily: 'Tajawal_700Bold', fontSize: fontSizes.sm },
  sectionTitle: { fontSize: fontSizes.lg, fontFamily: 'Tajawal_800ExtraBold', color: colors.textPrimary, textAlign: 'right', marginBottom: spacing.sm },

  optRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingVertical: spacing.sm },
  radio: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: colors.border, alignItems: 'center', justifyContent: 'center' },
  radioOn: { borderColor: colors.primary },
  radioDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: colors.primary },
  checkBox: { width: 22, height: 22, borderRadius: 6, borderWidth: 2, borderColor: colors.border, alignItems: 'center', justifyContent: 'center' },
  checkBoxOn: { borderColor: colors.primary, backgroundColor: colors.primary },
  checkMark: { color: colors.white, fontSize: 14, fontFamily: 'Tajawal_800ExtraBold' },
  optLabel: { flex: 1, fontSize: fontSizes.md, color: colors.textPrimary, textAlign: 'right' },

  priceRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  priceBox: { flex: 1, borderWidth: 1, borderColor: colors.border, borderRadius: radii.md, padding: spacing.sm, alignItems: 'center' },
  priceInput: { fontSize: fontSizes.lg, fontFamily: 'Tajawal_800ExtraBold', color: colors.textPrimary, padding: 0, minWidth: 80, textAlign: 'center' },
  priceLabel: { fontSize: fontSizes.xs, color: colors.textMuted, marginTop: 2, textAlign: 'center' },
  dashLine: { width: 16, height: 1, backgroundColor: colors.border },
  track: { height: 4, borderRadius: 2, backgroundColor: colors.surface, marginTop: spacing.lg, marginHorizontal: 4 },
  trackFill: { position: 'absolute', left: '10%', right: '30%', top: 0, bottom: 0, backgroundColor: colors.primary, borderRadius: 2 },
  thumb: { position: 'absolute', top: -8, width: 20, height: 20, borderRadius: 10, backgroundColor: colors.primary, borderWidth: 3, borderColor: colors.white, ...shadow.soft },

  pillsWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  pill: { paddingHorizontal: spacing.md, paddingVertical: 8, borderRadius: radii.pill, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.white },
  pillOn: { backgroundColor: colors.primarySoft, borderColor: colors.primary },
  pillTxt: { fontSize: fontSizes.sm, color: colors.textPrimary, fontFamily: 'Tajawal_700Bold' },
  pillTxtOn: { color: colors.primary, fontFamily: 'Tajawal_800ExtraBold' },

  footer: { position: 'absolute', left: 0, right: 0, bottom: 0, flexDirection: 'row', gap: spacing.md, padding: spacing.lg, backgroundColor: colors.white, borderTopWidth: 1, borderTopColor: colors.border },
  applyBtn: { flex: 1.5, backgroundColor: colors.primary, paddingVertical: spacing.md, borderRadius: radii.pill, alignItems: 'center' },
  applyTxt: { color: colors.white, fontFamily: 'Tajawal_800ExtraBold', fontSize: fontSizes.md },
  cancelBtn: { flex: 1, backgroundColor: colors.white, paddingVertical: spacing.md, borderRadius: radii.pill, alignItems: 'center', borderWidth: 1, borderColor: colors.border },
  cancelTxt: { color: colors.textPrimary, fontFamily: 'Tajawal_700Bold', fontSize: fontSizes.md },
});
