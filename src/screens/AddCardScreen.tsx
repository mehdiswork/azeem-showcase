import React, { useState } from 'react';
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity,
  TextInput, KeyboardAvoidingView, Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path, Circle, Rect } from 'react-native-svg';
import { colors, radii, spacing, fontSizes, shadow } from '../theme';
import type { RootStackScreenProps } from '../navigation/types';

/* ── SVG ── */
const ChevRightSvg = ({ size = 20, color = colors.textPrimary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M9 6l6 6-6 6" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);
const LockSvg = ({ size = 14, color = colors.textMuted }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Rect x="3" y="11" width="18" height="11" rx="2" stroke={color} strokeWidth="1.6" />
    <Path d="M7 11V7a5 5 0 0 1 10 0v4" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
  </Svg>
);
const CreditCardSvg = ({ size = 60, color = '#E2C97E' }: { size?: number; color?: string }) => (
  <Svg width={size} height={size * 0.63} viewBox="0 0 60 38" fill="none">
    <Rect width="60" height="38" rx="6" fill={colors.primary} />
    <Rect x="4" y="12" width="16" height="12" rx="2" fill={color} opacity="0.7" />
    <Rect x="4" y="28" width="20" height="4" rx="1" fill="#fff" opacity="0.5" />
    <Rect x="28" y="28" width="12" height="4" rx="1" fill="#fff" opacity="0.4" />
    <Circle cx="48" cy="22" r="8" fill="#F40009" opacity="0.7" />
    <Circle cx="42" cy="22" r="8" fill="#FF5F00" opacity="0.7" />
  </Svg>
);

const detectBrand = (num: string): 'visa' | 'mc' | 'mada' | null => {
  const n = num.replace(/\s/g, '');
  if (n.startsWith('4')) return 'visa';
  if (/^5[1-5]/.test(n) || /^2[2-7]/.test(n)) return 'mc';
  if (n.startsWith('9')) return 'mada';
  return null;
};

const formatCardNumber = (raw: string): string => {
  const digits = raw.replace(/\D/g, '').slice(0, 16);
  return digits.replace(/(.{4})/g, '$1 ').trim();
};

const BrandBadge = ({ brand }: { brand: 'visa' | 'mc' | 'mada' | null }) => {
  if (!brand) return null;
  const labels = { visa: 'VISA', mc: 'MC', mada: 'MADA' };
  const bgs = { visa: '#1A1F71', mc: '#EB001B', mada: '#003f7f' };
  return (
    <View style={{ backgroundColor: bgs[brand], borderRadius: 4, paddingHorizontal: 6, paddingVertical: 2 }}>
      <Text style={{ color: '#fff', fontSize: 10, fontFamily: 'Tajawal_700Bold' }}>{labels[brand]}</Text>
    </View>
  );
};

export const AddCardScreen: React.FC<RootStackScreenProps<'AddCard'>> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [cardNum, setCardNum] = useState('');
  const [expiry, setExpiry] = useState('');
  const [ccv, setCcv] = useState('');
  const [name, setName] = useState('');
  const brand = detectBrand(cardNum);

  const handleCardNum = (t: string) => setCardNum(formatCardNumber(t));
  const handleExpiry = (t: string) => {
    const digits = t.replace(/\D/g, '').slice(0, 4);
    if (digits.length >= 3) setExpiry(digits.slice(0, 2) + '/' + digits.slice(2));
    else setExpiry(digits);
  };

  const canSave = cardNum.replace(/\s/g, '').length === 16 && expiry.length === 5 && ccv.length >= 3 && name.length > 2;

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={[s.root, { paddingTop: insets.top }]}>
        {/* HEADER */}
        <View style={s.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={s.backBtn} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
            <ChevRightSvg size={22} />
          </TouchableOpacity>
          <Text style={s.headerTitle}>إضافة بطاقة الدفع</Text>
          <View style={{ width: 36 }} />
        </View>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: spacing.lg, paddingBottom: 100 }}>
          {/* CARD PREVIEW */}
          <View style={s.cardPreview}>
            <View style={s.previewTop}>
              <CreditCardSvg size={72} />
              <View style={s.previewTopRight}>
                <Text style={s.previewNumber}>
                  {cardNum.length > 0 ? cardNum.padEnd(19, ' ') : '**** **** **** ****'}
                </Text>
              </View>
            </View>
            <View style={s.previewBottom}>
              <Text style={s.previewLabel}>{name || 'اسم حامل البطاقة'}</Text>
              <Text style={s.previewLabel}>{expiry || 'MM/YY'}</Text>
            </View>
          </View>

          {/* FORM */}
          <View style={s.form}>
            {/* Card number */}
            <View style={s.fieldWrap}>
              <Text style={s.fieldLabel}>رقم البطاقة</Text>
              <View style={s.inputRow}>
                <BrandBadge brand={brand} />
                <TextInput
                  style={s.input}
                  placeholder="**** **** **** ****"
                  placeholderTextColor={colors.textMuted}
                  value={cardNum}
                  onChangeText={handleCardNum}
                  keyboardType="number-pad"
                  textAlign="right"
                />
              </View>
            </View>

            {/* Expiry + CCV */}
            <View style={s.rowFields}>
              <View style={[s.fieldWrap, { flex: 1 }]}>
                <Text style={s.fieldLabel}>تاريخ الانتهاء</Text>
                <TextInput
                  style={[s.input, s.inputBordered]}
                  placeholder="MM/YY"
                  placeholderTextColor={colors.textMuted}
                  value={expiry}
                  onChangeText={handleExpiry}
                  keyboardType="number-pad"
                  textAlign="center"
                />
              </View>
              <View style={[s.fieldWrap, { flex: 1 }]}>
                <View style={s.ccvLabelRow}>
                  <LockSvg size={13} />
                  <Text style={s.fieldLabel}>CCV</Text>
                </View>
                <TextInput
                  style={[s.input, s.inputBordered]}
                  placeholder="***"
                  placeholderTextColor={colors.textMuted}
                  value={ccv}
                  onChangeText={t => setCcv(t.replace(/\D/g, '').slice(0, 4))}
                  keyboardType="number-pad"
                  secureTextEntry
                  textAlign="center"
                />
              </View>
            </View>

            {/* Cardholder name */}
            <View style={s.fieldWrap}>
              <Text style={s.fieldLabel}>اسم حامل البطاقة</Text>
              <TextInput
                style={[s.input, s.inputBordered]}
                placeholder="الاسم كما يظهر على البطاقة"
                placeholderTextColor={colors.textMuted}
                value={name}
                onChangeText={setName}
                textAlign="right"
                autoCapitalize="words"
              />
            </View>

            {/* Security note */}
            <View style={s.secureNote}>
              <LockSvg size={13} color={colors.success} />
              <Text style={s.secureText}>بياناتك محمية بتشفير SSL آمن 256-bit</Text>
            </View>
          </View>
        </ScrollView>

        {/* SAVE BUTTON */}
        <View style={[s.footer, { paddingBottom: insets.bottom + spacing.md }]}>
          <TouchableOpacity
            style={[s.saveBtn, !canSave && s.saveBtnDisabled]}
            onPress={() => canSave && navigation.goBack()}
            activeOpacity={canSave ? 0.85 : 1}
          >
            <Text style={s.saveBtnText}>حفظ البطاقة</Text>
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
};

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },

  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: spacing.lg, paddingVertical: spacing.md,
    borderBottomWidth: 1, borderBottomColor: colors.border,
    backgroundColor: colors.white,
  },
  backBtn: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { fontSize: fontSizes.lg, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary, textAlign: 'center' },

  cardPreview: {
    backgroundColor: colors.primary, borderRadius: radii.xl,
    padding: spacing.xl, marginBottom: spacing.xl,
    minHeight: 160, justifyContent: 'space-between',
    ...shadow.card,
  },
  previewTop: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.md },
  previewTopRight: { flex: 1 },
  previewNumber: {
    fontSize: fontSizes.lg, letterSpacing: 3,
    color: 'rgba(255,255,255,0.9)', fontFamily: 'Tajawal_700Bold', marginTop: spacing.xs,
  },
  previewBottom: {
    flexDirection: 'row', justifyContent: 'space-between',
    marginTop: spacing.xl,
  },
  previewLabel: { fontSize: fontSizes.sm, color: 'rgba(255,255,255,0.8)', fontFamily: 'Tajawal_500Medium' },

  form: { gap: spacing.md },
  fieldWrap: { gap: spacing.xs },
  fieldLabel: {
    fontSize: fontSizes.sm, fontFamily: 'Tajawal_700Bold', color: colors.textSecondary,
    textAlign: 'right',
  },
  inputRow: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: colors.white, borderRadius: radii.md,
    borderWidth: 1.5, borderColor: colors.border,
    paddingHorizontal: spacing.md,
    gap: spacing.sm,
    ...shadow.card,
  },
  input: {
    flex: 1, height: 50,
    fontSize: fontSizes.md, color: colors.textPrimary, textAlign: 'right',
  },
  inputBordered: {
    backgroundColor: colors.white, borderRadius: radii.md,
    borderWidth: 1.5, borderColor: colors.border,
    paddingHorizontal: spacing.md, height: 50,
    fontSize: fontSizes.md, color: colors.textPrimary,
    ...shadow.card,
  },
  rowFields: { flexDirection: 'row', gap: spacing.md },
  ccvLabelRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-start', gap: 4 },

  secureNote: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: 6, marginTop: spacing.sm,
  },
  secureText: { fontSize: fontSizes.xs, color: colors.textMuted, textAlign: 'center' },

  footer: {
    backgroundColor: colors.white,
    borderTopWidth: 1, borderTopColor: colors.border,
    paddingHorizontal: spacing.lg, paddingTop: spacing.md,
  },
  saveBtn: {
    backgroundColor: colors.primary, borderRadius: radii.lg,
    paddingVertical: spacing.md + 2, alignItems: 'center',
  },
  saveBtnDisabled: { backgroundColor: colors.border },
  saveBtnText: { color: colors.white, fontSize: fontSizes.md, fontFamily: 'Tajawal_700Bold' },
});
