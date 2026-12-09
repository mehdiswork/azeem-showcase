import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';
import { colors, radii, spacing, fontSizes, shadow } from '../theme';
import { Header } from '../components/Header';
import { FAQ_ITEMS } from '../data/mock';
import type { RootStackScreenProps } from '../navigation/types';

const HeadphonesSvg = ({ size = 16, color = colors.primary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M3 18v-6a9 9 0 0 1 18 0v6" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const ChevDownSvg = ({ size = 18, color = colors.textMuted }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M6 9l6 6 6-6" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const ChevUpSvg = ({ size = 18, color = colors.primary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M18 15l-6-6-6 6" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

export const FaqScreen: React.FC<RootStackScreenProps<'Faq'>> = ({navigation }) => {
  const insets = useSafeAreaInsets();
  const [open, setOpen] = useState<number | null>(0);
  return (
    <View style={[styles.safe, { paddingTop: insets.top }]}>
      <Header onBack={() => navigation.goBack()} title="الأسئلة الشائعة" />
      <ScrollView contentContainerStyle={{ padding: spacing.lg, gap: spacing.md }}>
        <Text style={styles.heading}>الأسئلة الشائعة عن تطبيق أعزم</Text>
        <Text style={styles.subheading}>إجابات سريعة عن أكثر الأسئلة شيوعاً حول تطبيق أعزم وطريقة استخدامه لتنظيم المناسبات عبر الجوال.</Text>
        {FAQ_ITEMS.map((it, i) => (
          <TouchableOpacity
            key={i}
            style={[styles.faqItem, i === 0 && { borderTopWidth: 1, borderTopColor: colors.border }]}
            onPress={() => setOpen(open === i ? null : i)}
            activeOpacity={0.85}
          >
            <View style={styles.row}>
              <Text style={styles.q}>{it.q}</Text>
              {open === i ? <ChevUpSvg size={18} /> : <ChevDownSvg size={18} />}
            </View>
            {open === i && (
              <>
                <View style={styles.separator} />
                <Text style={styles.a}>{it.a}</Text>
              </>
            )}
          </TouchableOpacity>
        ))}
        <View style={styles.footer}>
          <Text style={styles.footerTxt}>لم تجد الاجابة على أسئلتك ؟</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
            <View style={styles.supportLink}><HeadphonesSvg size={15} color={colors.primary} /><Text style={styles.footerLink}>تواصل مع الدعم</Text></View>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  heading: { fontSize: fontSizes.xl, fontFamily: 'Tajawal_800ExtraBold', color: colors.textPrimary, textAlign: 'right', writingDirection: 'rtl', marginBottom: spacing.sm },
  subheading: { fontSize: fontSizes.md, color: colors.textSecondary, textAlign: 'right', writingDirection: 'rtl', lineHeight: 22, marginBottom: spacing.md },
  faqItem: {
    backgroundColor: colors.background,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  separator: { height: 1, backgroundColor: colors.border, marginTop: spacing.sm, marginBottom: spacing.xs },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  q: { fontSize: fontSizes.md, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary, textAlign: 'right', writingDirection: 'rtl', flex: 1 },
  chev: { fontSize: 18, color: colors.primary, marginLeft: spacing.sm },
  a: { marginTop: spacing.sm, fontSize: fontSizes.md, color: colors.textSecondary, textAlign: 'right', writingDirection: 'rtl', lineHeight: 22, marginBottom: spacing.sm },
  footer: { alignItems: 'center', paddingVertical: spacing.xl, gap: spacing.sm },
  footerTxt: { fontSize: fontSizes.md, color: colors.textSecondary, textAlign: 'center' },
  footerLink: { fontSize: fontSizes.md, color: colors.primary, fontFamily: 'Tajawal_700Bold', textAlign: 'center' },
  supportLink: { flexDirection: 'row', alignItems: 'center', gap: 6 },
});
