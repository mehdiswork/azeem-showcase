import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, spacing, fontSizes } from '../theme';
import { Header } from '../components/Header';
import type { RootStackScreenProps } from '../navigation/types';

export const AboutScreen: React.FC<RootStackScreenProps<'About'>> = ({ navigation }) => { const insets = useSafeAreaInsets(); return (
  <View style={[styles.safe, { paddingTop: insets.top }]}>
    <Header onBack={() => navigation.goBack()} title="عن أعزم" />
    <ScrollView contentContainerStyle={{ padding: spacing.xl }}>
      <Text style={styles.brand}>أعزم "AEZM"</Text>
      <Text style={styles.body}>
        أعزم هي منصة متخصصة لحجز خدمات الضيافة السعودية الأصيلة، تجمع بين أفضل مقدمي خدمات الضيافة في المملكة في مكان واحد متكامل. نسعى دائماً لتقديم تجربة سلسة وموثوقة تليق بكرم الضيافة العربية وتلبي احتياجات كل مناسبة.
      </Text>

      <Text style={styles.sectionTitle}>ما الذي نقدمه؟</Text>
      <Text style={styles.body}>
        توفر منصة أعزم حلولاً شاملة لتنظيم المناسبات والفعاليات، من بوفيهات ومطابخ متنقلة وقهوجيين محترفين. يمكنك تصفح العروض واختيار مزودي الخدمة المناسبين ومقارنة الأسعار وإتمام الحجز في خطوات بسيطة.
      </Text>

      <Text style={styles.sectionTitle}>لماذا تختار أعزم؟</Text>
      {[
        'مزودو خدمة موثقون ومعتمدون',
        'أسعار شفافة بدون رسوم مخفية',
        'تقييمات حقيقية من العملاء',
        'دعم فني على مدار الساعة لضمان نجاح مناسبتك',
      ].map((line) => (
        <Text key={line} style={styles.bullet}>{'• '}{line}</Text>
      ))}
    </ScrollView>
  </View>
);
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  brand: { fontSize: fontSizes.xxl, fontFamily: 'Tajawal_800ExtraBold', color: colors.primary, textAlign: 'center', writingDirection: 'rtl', marginBottom: spacing.lg },
  sectionTitle: { fontSize: fontSizes.lg, fontFamily: 'Tajawal_800ExtraBold', color: colors.textPrimary, textAlign: 'right', writingDirection: 'rtl', marginTop: spacing.xl, marginBottom: spacing.sm },
  body: { fontSize: fontSizes.md, color: colors.textSecondary, textAlign: 'right', writingDirection: 'rtl', lineHeight: 24, marginBottom: spacing.sm },
  bullet: { fontSize: fontSizes.md, color: colors.textSecondary, textAlign: 'right', writingDirection: 'rtl', lineHeight: 28, paddingRight: spacing.sm },
});
