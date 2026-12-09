import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, TextInput } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, radii, spacing, fontSizes, shadow } from '../theme';
import type { RootStackScreenProps } from '../navigation/types';

const REASONS = [
  'تأخر في التوصيل',
  'الجودة لم تكن كما هو متوقع',
  'كميات غير صحيحة',
  'عناصر مفقودة',
  'تغير الخطة',
  'سبب آخر',
];

export const RefundScreen: React.FC<RootStackScreenProps<'Refund'>> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [sel, setSel] = useState(0);
  const [note, setNote] = useState('');

  return (
    <View style={[styles.safe, { paddingTop: insets.top }]}>
      <View style={styles.head}>
        <TouchableOpacity onPress={() => navigation.goBack()}><Text style={styles.close}>›</Text></TouchableOpacity>
        <Text style={styles.title}>طلب استرجاع</Text>
        <View style={{ width: 30 }} />
      </View>

      <ScrollView contentContainerStyle={{ padding: spacing.lg, paddingBottom: 140 }}>
        <View style={styles.banner}>
          <Text style={styles.bannerIcon}>!</Text>
          <Text style={styles.bannerTxt}>سيتم مراجعة طلبك خلال 24 ساعة. سترسل لك إشعاراً بالنتيجة.</Text>
        </View>

        <Text style={styles.section}>سبب الإلغاء</Text>
        {REASONS.map((r, i) => (
          <TouchableOpacity key={r} onPress={() => setSel(i)} style={styles.row}>
            <View style={[styles.radio, sel === i && styles.radioOn]}>{sel === i && <View style={styles.radioDot} />}</View>
            <Text style={styles.label}>{r}</Text>
          </TouchableOpacity>
        ))}

        <Text style={[styles.section, { marginTop: spacing.lg }]}>تفاصيل إضافية</Text>
        <TextInput
          value={note}
          onChangeText={setNote}
          placeholder="أخبرنا المزيد عن المشكلة..."
          placeholderTextColor={colors.textMuted}
          multiline
          style={styles.textarea}
          textAlign="right"
          textAlignVertical="top"
        />

        <View style={styles.refundCard}>
          <Text style={styles.refundTitle}>مبلغ الاسترجاع</Text>
          <Text style={styles.refundValue}>5120 ﷼</Text>
          <Text style={styles.refundSub}>سيتم إعادة المبلغ إلى طريقة الدفع الأصلية خلال 3-5 أيام عمل.</Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity onPress={() => navigation.replace('RefundStatus')} style={styles.cta}>
          <Text style={styles.ctaTxt}>إرسال الطلب</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.surface },
  head: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: spacing.lg, paddingVertical: spacing.md },
  title: { fontSize: fontSizes.xl, fontFamily: 'Tajawal_800ExtraBold', color: colors.textPrimary, textAlign: 'right' },
  close: { fontSize: 22, color: colors.textPrimary, fontFamily: 'Tajawal_700Bold', width: 30 },
  banner: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, backgroundColor: '#FFF4D6', padding: spacing.md, borderRadius: radii.md },
  bannerIcon: { width: 24, height: 24, borderRadius: 12, backgroundColor: '#A87800', color: colors.white, textAlign: 'center', fontFamily: 'Tajawal_800ExtraBold', lineHeight: 24 },
  bannerTxt: { flex: 1, color: '#7A5500', fontSize: fontSizes.sm, textAlign: 'right' },
  section: { fontSize: fontSizes.lg, fontFamily: 'Tajawal_800ExtraBold', color: colors.textPrimary, textAlign: 'right', marginTop: spacing.lg, marginBottom: spacing.sm },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingVertical: spacing.sm },
  radio: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: colors.border, alignItems: 'center', justifyContent: 'center' },
  radioOn: { borderColor: colors.primary },
  radioDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: colors.primary },
  label: { flex: 1, fontSize: fontSizes.md, color: colors.textPrimary, textAlign: 'right' },
  textarea: { borderWidth: 1, borderColor: colors.border, borderRadius: radii.md, padding: spacing.md, minHeight: 100, fontSize: fontSizes.md, color: colors.textPrimary, backgroundColor: colors.white, textAlign: 'right', textAlignVertical: 'top' },
  refundCard: { backgroundColor: colors.white, borderRadius: radii.lg, padding: spacing.lg, marginTop: spacing.lg, ...shadow.soft, alignItems: 'center' },
  refundTitle: { fontSize: fontSizes.md, color: colors.textSecondary, fontFamily: 'Tajawal_700Bold', textAlign: 'center' },
  refundValue: { fontSize: fontSizes.xxxl, color: colors.primary, fontFamily: 'Tajawal_800ExtraBold', marginTop: spacing.sm, textAlign: 'center' },
  refundSub: { fontSize: fontSizes.sm, color: colors.textSecondary, textAlign: 'center', marginTop: spacing.sm },
  footer: { position: 'absolute', left: 0, right: 0, bottom: 0, padding: spacing.lg, backgroundColor: colors.white, borderTopWidth: 1, borderTopColor: colors.border },
  cta: { backgroundColor: colors.destructive, paddingVertical: spacing.md, borderRadius: radii.pill, alignItems: 'center' },
  ctaTxt: { color: colors.white, fontFamily: 'Tajawal_800ExtraBold', fontSize: fontSizes.md },
});
