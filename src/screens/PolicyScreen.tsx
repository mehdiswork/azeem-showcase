import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, spacing, fontSizes } from '../theme';
import { Header } from '../components/Header';
import type { RootStackScreenProps } from '../navigation/types';

const Section: React.FC<{ title: string; children: string }> = ({ title, children }) => (
  <View style={{ marginBottom: spacing.lg }}>
    <Text style={styles.title}>{title}</Text>
    <Text style={styles.body}>{children}</Text>
  </View>
);

export const PolicyScreen: React.FC<RootStackScreenProps<'Policy'>> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.safe, { paddingTop: insets.top }]}>
      <Header onBack={() => navigation.goBack()} title="سياسة الخصوصية" />
      <ScrollView contentContainerStyle={{ padding: spacing.xl }}>
        <Section title="1. مقدمة">
          باستخدامك لتطبيق أعزم، أنت توافق على هذه السياسة. نحن نحترم خصوصيتك ونلتزم بحماية بياناتك وفق أحكام النظام السعودي.
        </Section>
        <Section title="2. البيانات المجموعة">
          نجمع بياناتك لتحسين تجربتك وتقديم خدماتنا بكفاءة ولن نبيعها أو نشاركها مع أي جهة خارجية دون إذنك.
        </Section>
        <Section title="3. الإلغاء">
          يحق لك إلغاء حجزك قبل مرور 72 ساعة من موعد الخدمة. بعد ذلك قد تطبق رسوم إلغاء جزئية.
        </Section>
        <Section title="4. المدفوعات">
          تتم عمليات الدفع بطريقة آمنة عبر بوابات دفع معتمدة ولا يتم حفظ بيانات بطاقتك على خوادمنا.
        </Section>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.surface },
  title: { fontSize: fontSizes.lg, fontFamily: 'Tajawal_800ExtraBold', color: colors.textPrimary, textAlign: 'right', writingDirection: 'rtl', marginBottom: spacing.sm },
  body: { fontSize: fontSizes.md, color: colors.textSecondary, textAlign: 'right', writingDirection: 'rtl', lineHeight: 22 },
});
