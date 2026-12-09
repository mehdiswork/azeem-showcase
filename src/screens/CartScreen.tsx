import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Image, TextInput } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path, Circle } from 'react-native-svg';
import { colors, radii, spacing, fontSizes, shadow } from '../theme';

const CalendarSvg = ({ size = 14, color = colors.textPrimary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M8 2v3M16 2v3M3 8h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
  </Svg>
);
const PencilSvg = ({ size = 14, color = colors.textMuted }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
  </Svg>
);
const ForkSvg = ({ size = 18, color = colors.primary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <Path d="M3 2v7c0 1.1.9 2 2 2h2v11h2V11h2a2 2 0 0 0 2-2V2h-2v5H7V2H5v5H3V2zM19 2c-1.7 0-3 1.3-3 3v6h2v11h2V2z" />
  </Svg>
);
const CheckSvg = ({ size = 10, color = colors.white }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M20 6L9 17l-5-5" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);
const ScooterSvg = ({ size = 18, color = colors.primary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M15 5h-4l-1 5H7l-3 3h3m12 0h-6" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <Circle cx="6" cy="16" r="2.5" stroke={color} strokeWidth="1.8" />
    <Circle cx="17" cy="16" r="2.5" stroke={color} strokeWidth="1.8" />
  </Svg>
);
const ChevRightSvg = ({ size = 20, color = colors.textMuted }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M9 6l6 6-6 6" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);
import { PROVIDERS } from '../data/mock';
import type { RootStackScreenProps } from '../navigation/types';

export const CartScreen: React.FC<RootStackScreenProps<'Cart'>> = ({navigation }) => {
  const insets = useSafeAreaInsets();
  const provider = PROVIDERS[0];
  const [step, setStep] = useState<1 | 2>(1);
  const [qty, setQty] = useState(2);
  const [note, setNote] = useState('');
  const [driverNote, setDriverNote] = useState('');
  const unitPrice = 1000;
  const subtotal = unitPrice * qty;
  const tax = 20;
  const delivery = 20;
  const total = subtotal + tax + delivery;

  // ── Step 1: السلة ─────────────────────────────────────
  const Step1 = () => (
    <>
      <View style={styles.headRow}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.closeBtn}><Text style={styles.closeTxt}>✕</Text></TouchableOpacity>
        <Text style={styles.title}>السلة</Text>
        <View style={styles.datePill}><CalendarSvg size={12} /><Text style={styles.dateTxt}>توصيل , 2 جانفي 2025</Text></View>
      </View>
      <ScrollView contentContainerStyle={{ padding: spacing.lg, paddingBottom: 160 }}>
        <ItemCard
          provider={provider}
          qty={qty}
          onQtyChange={setQty}
          note={note}
          onNoteChange={setNote}
        />
      </ScrollView>
      <StickyBottom total={total} onAction={() => setStep(2)} />
    </>
  );

  // ── Step 2: تفاصيل الدفع ──────────────────────────
  const Step2 = () => (
    <>
      <View style={styles.headRow}>
        <TouchableOpacity onPress={() => setStep(1)} style={styles.closeBtn}><Text style={styles.closeTxt}>✕</Text></TouchableOpacity>
        <Text style={styles.title}>تفاصيل الدفع</Text>
        <View style={{ width: 36 }} />
      </View>
      <ScrollView contentContainerStyle={{ padding: spacing.lg, paddingBottom: 160 }}>
        <ItemCard
          provider={provider}
          qty={qty}
          onQtyChange={setQty}
          note={note}
          onNoteChange={setNote}
        />
        {/* Price breakdown */}
        <View style={styles.priceCard}>
          <Text style={styles.sectionTitle}>تفاصيل الدفع</Text>
          <PriceRow label="مجموع السلة" value={`${subtotal}`} />
          <PriceRow label="الضرائب والرسوم" value={`${tax}`} />
          <PriceRow label="التوصيل" value={`${delivery}`} />
          <View style={styles.divider} />
          <PriceRow label="المجموع" value={`${total}`} bold />
        </View>
        {/* Delivery time */}
        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <Text style={styles.infoValue}>2 جانفي 2025 , 00 : 10 صباحا</Text>
            <View style={styles.infoLeft}>
              <CalendarSvg size={15} />
              <Text style={styles.infoLabel}>توقيت التوصيل</Text>
            </View>
          </View>
        </View>
        {/* Driver note */}
        <View style={styles.noteCard}>
          <View style={styles.noteRow}>
            <PencilSvg size={14} color={colors.textMuted} />
            <TextInput
              value={driverNote}
              onChangeText={setDriverNote}
              placeholder="أضف ملاحظة لسائق التوصيل"
              placeholderTextColor={colors.textMuted}
              style={styles.noteInput}
              textAlign="right"
            />
          </View>
        </View>
        {/* Cancellation policy */}
        <View style={styles.policyCard}>
          <Text style={styles.policyTitle}>سياسة الالغاء</Text>
          <Text style={styles.policyText}>
            يمكنك إلغاء الحجز مجاناً خلال 48 ساعة من وقت الحجز.{' '}
            <Text style={styles.policyLink}>تفاصيل</Text>
          </Text>
        </View>
      </ScrollView>
      <StickyBottom total={total} onAction={() => navigation.navigate('Payment', { total })} />
    </>
  );

  return (
    <View style={[styles.safe, { paddingTop: insets.top }]}>
      {/* Step dots */}
      <View style={styles.dotsRow}>
        <View style={[styles.stepDot, step === 2 && styles.stepDotActive]} />
        <View style={[styles.stepDot, step === 1 && styles.stepDotActive]} />
      </View>
      {step === 1 ? <Step1 /> : <Step2 />}
    </View>
  );
};

// ── Sub-components ───────────────────────────────────────
const ItemCard: React.FC<{
  provider: (typeof PROVIDERS)[0];
  qty: number;
  onQtyChange: (n: number) => void;
  note: string;
  onNoteChange: (s: string) => void;
}> = ({ provider, qty, onQtyChange, note, onNoteChange }) => (
  <View style={styles.card}>
    <View style={styles.providerRow}>
      {provider.isVerified && <View style={styles.verified}><CheckSvg size={10} color={colors.white} /></View>}
      <Text style={styles.providerName}>{provider.name}</Text>
      <ForkSvg size={18} color={colors.primary} />
    </View>
    <View style={styles.dashed} />
    <View style={styles.itemRow}>
      <Image source={{ uri: provider.heroImages[0] }} style={styles.itemImg} />
      <View style={{ flex: 1 }}>
        <Text style={styles.itemTitle}>باقة بوفيه ايطالي من النوع المتميز</Text>
        <Text style={styles.itemPrice}>1000 ﷼</Text>
        <Text style={styles.addons}>(+4 اضافات)</Text>
        <View style={styles.stepper}>
          <TouchableOpacity onPress={() => onQtyChange(qty + 1)} style={styles.stepBtn}><Text style={styles.stepTxt}>+</Text></TouchableOpacity>
          <Text style={styles.stepNum}>{qty}</Text>
          <TouchableOpacity onPress={() => onQtyChange(Math.max(1, qty - 1))} style={styles.stepBtn}><Text style={styles.stepTxt}>−</Text></TouchableOpacity>
        </View>
      </View>
    </View>
    <View style={styles.noteRow}>
      <PencilSvg size={14} color={colors.primary} />
      <TextInput
        value={note}
        onChangeText={onNoteChange}
        placeholder="أكتب ملاحظتك هنا"
        placeholderTextColor={colors.textMuted}
        style={styles.noteInput}
        textAlign="right"
      />
    </View>
  </View>
);

const StickyBottom: React.FC<{ total: number; onAction: () => void }> = ({ total, onAction }) => (
  <View style={styles.stickyBottom}>
    <TouchableOpacity style={styles.addrRow} onPress={() => {}}>
      <ChevRightSvg size={20} color={colors.textMuted} />
      <View style={styles.addrInfo}>
        <Text style={styles.addrTitle}>توصيل الى المنزل , الرياض</Text>
        <Text style={styles.addrSub}>عنوان كمئال الرياض شارع عبد الله</Text>
      </View>
      <ScooterSvg size={18} color={colors.primary} />
    </TouchableOpacity>
    <TouchableOpacity style={styles.ctaBtn} onPress={onAction}>
      <Text style={styles.ctaTxt}>دفع  •  {total} ﷼</Text>
    </TouchableOpacity>
  </View>
);

const PriceRow: React.FC<{ label: string; value: string; bold?: boolean }> = ({ label, value, bold }) => (
  <View style={styles.priceRow}>
    <View style={styles.priceValWrap}>
      <Text style={[styles.priceValue, bold && { fontFamily: 'Tajawal_800ExtraBold' }]}>{value}</Text>
      <Text style={[styles.priceCurrency, bold && { fontFamily: 'Tajawal_800ExtraBold' }]}>﷼</Text>
    </View>
    <Text style={[styles.priceLabel, bold && { fontFamily: 'Tajawal_800ExtraBold', color: colors.textPrimary }]}>{label}</Text>
  </View>
);

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.surface },
  dotsRow: { flexDirection: 'row', justifyContent: 'center', gap: spacing.sm, paddingTop: spacing.sm },
  stepDot: { width: 60, height: 4, borderRadius: 2, backgroundColor: colors.border },
  stepDotActive: { backgroundColor: colors.primary },

  headRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: spacing.lg, paddingVertical: spacing.md, gap: spacing.sm },
  title: { flex: 1, fontSize: fontSizes.xl, fontFamily: 'Tajawal_800ExtraBold', textAlign: 'center', color: colors.textPrimary },
  datePill: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: colors.white, paddingHorizontal: spacing.sm, paddingVertical: 4, borderRadius: radii.pill, borderWidth: 1, borderColor: colors.border },
  dateTxt: { fontSize: fontSizes.xs, color: colors.textPrimary, fontFamily: 'Tajawal_700Bold' },
  closeBtn: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  closeTxt: { color: colors.textPrimary, fontSize: 18, fontFamily: 'Tajawal_700Bold' },

  card: { backgroundColor: colors.white, borderRadius: radii.lg, padding: spacing.md, ...shadow.soft },
  providerRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  providerName: { fontSize: fontSizes.md, fontFamily: 'Tajawal_700Bold', color: colors.primary, textDecorationLine: 'underline', flex: 1, textAlign: 'right' },

  verified: { width: 20, height: 20, borderRadius: 10, backgroundColor: colors.star, alignItems: 'center', justifyContent: 'center' },
  dashed: { borderTopWidth: 1, borderTopColor: colors.border, borderStyle: 'dashed', marginVertical: spacing.sm },
  itemRow: { flexDirection: 'row', gap: spacing.md },
  itemImg: { width: 88, height: 88, borderRadius: radii.md },
  itemTitle: { fontSize: fontSizes.md, fontFamily: 'Tajawal_700Bold', textAlign: 'right', color: colors.textPrimary },
  itemPrice: { fontSize: fontSizes.md, color: colors.textPrimary, fontFamily: 'Tajawal_800ExtraBold', textAlign: 'right', marginTop: 4 },
  addons: { fontSize: fontSizes.xs, color: colors.textMuted, textAlign: 'right', marginTop: 2 },
  stepper: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, marginTop: spacing.sm },
  stepBtn: { width: 26, height: 26, borderRadius: 6, borderWidth: 1.5, borderColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  stepTxt: { color: colors.primary, fontFamily: 'Tajawal_800ExtraBold', fontSize: fontSizes.md },
  stepNum: { fontFamily: 'Tajawal_800ExtraBold', color: colors.textPrimary, fontSize: fontSizes.md, minWidth: 18, textAlign: 'center' },
  noteRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginTop: spacing.md, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.border, paddingTop: spacing.sm },
  noteIcon: { color: colors.textMuted, fontSize: 14 },
  noteInput: { flex: 1, fontSize: fontSizes.sm, color: colors.textPrimary, padding: 0, textAlign: 'right' },

  priceCard: { backgroundColor: colors.white, borderRadius: radii.lg, padding: spacing.md, marginTop: spacing.md, ...shadow.soft },
  sectionTitle: { fontSize: fontSizes.lg, fontFamily: 'Tajawal_800ExtraBold', textAlign: 'right', color: colors.textPrimary, marginBottom: spacing.sm },
  priceRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 5 },
  priceLabel: { fontSize: fontSizes.md, color: colors.textSecondary, textAlign: 'right' },
  priceValWrap: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  priceValue: { fontSize: fontSizes.md, color: colors.textPrimary, fontFamily: 'Tajawal_700Bold' },
  priceCurrency: { fontSize: fontSizes.sm, color: colors.textSecondary },
  divider: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.border, marginVertical: spacing.sm },

  infoCard: { backgroundColor: colors.white, borderRadius: radii.lg, padding: spacing.md, marginTop: spacing.md, ...shadow.soft },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  infoLeft: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  infoLabel: { fontSize: fontSizes.md, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary, textAlign: 'right' },
  infoIcon: { fontSize: 16 },
  infoValue: { fontSize: fontSizes.sm, color: colors.textSecondary, textAlign: 'right' },

  noteCard: { backgroundColor: colors.white, borderRadius: radii.lg, padding: spacing.md, marginTop: spacing.md, ...shadow.soft },
  policyCard: { backgroundColor: colors.white, borderRadius: radii.lg, padding: spacing.md, marginTop: spacing.md, ...shadow.soft },
  policyTitle: { fontSize: fontSizes.md, fontFamily: 'Tajawal_700Bold', textAlign: 'right', color: colors.textPrimary, marginBottom: spacing.xs },
  policyText: { fontSize: fontSizes.sm, color: colors.textSecondary, textAlign: 'right', lineHeight: 20 },
  policyLink: { color: colors.primary, fontFamily: 'Tajawal_700Bold' },

  stickyBottom: { position: 'absolute', left: 0, right: 0, bottom: 0, backgroundColor: colors.white, borderTopWidth: 1, borderTopColor: colors.border, paddingHorizontal: spacing.lg, paddingVertical: spacing.md, gap: spacing.sm },
  addrRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  addrIcon: { fontSize: 22 },
  addrInfo: { flex: 1 },
  addrTitle: { fontSize: fontSizes.sm, fontFamily: 'Tajawal_700Bold', textAlign: 'right', color: colors.textPrimary },
  addrSub: { fontSize: fontSizes.xs, color: colors.textSecondary, textAlign: 'right', marginTop: 2 },
  addrChev: { fontSize: 18, color: colors.textMuted },
  ctaBtn: { backgroundColor: colors.primary, paddingVertical: spacing.md, borderRadius: radii.pill, alignItems: 'center' },
  ctaTxt: { color: colors.white, fontFamily: 'Tajawal_800ExtraBold', fontSize: fontSizes.md },
});
