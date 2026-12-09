import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, radii, spacing, fontSizes, shadow } from '../theme';
import { Header } from '../components/Header';
import type { RootStackScreenProps } from '../navigation/types';

export const LanguageScreen: React.FC<RootStackScreenProps<'Language'>> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [lang, setLang] = useState<'ar' | 'en'>('ar');
  return (
    <View style={[styles.safe, { paddingTop: insets.top }]}>
      <Header onBack={() => navigation.goBack()} title="اللغة" />
      <View style={{ padding: spacing.lg, gap: spacing.md }}>
        {[
          { id: 'ar', label: 'العربية', flag: 'SA' },
          { id: 'en', label: 'English', flag: 'EN' },
        ].map((l) => {
          const sel = l.id === lang;
          return (
            <TouchableOpacity
              key={l.id}
              style={[styles.row, sel && { borderColor: colors.primary, backgroundColor: colors.primarySoft }]}
              onPress={() => setLang(l.id as 'ar' | 'en')}
            >
              <View style={[styles.radio, sel && styles.radioOn]}>{sel && <View style={styles.radioDot} />}</View>
              <Text style={styles.label}>{l.label}</Text>
              <View style={styles.flagBadge}><Text style={styles.flagBadgeTxt}>{l.flag}</Text></View>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.surface },
  row: {
    flexDirection: 'row', alignItems: 'center',
    padding: spacing.md, backgroundColor: colors.white, borderRadius: radii.lg,
    borderWidth: 1.5, borderColor: colors.border, gap: spacing.md, ...shadow.soft,
  },
  label: { flex: 1, textAlign: 'right', fontSize: fontSizes.lg, color: colors.textPrimary, fontFamily: 'Tajawal_700Bold' },
  radio: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: colors.border, alignItems: 'center', justifyContent: 'center' },
  radioOn: { borderColor: colors.primary },
  flagBadge: { backgroundColor: colors.primary, borderRadius: 4, paddingHorizontal: 6, paddingVertical: 3, minWidth: 32, alignItems: 'center' },
  flagBadgeTxt: { fontSize: fontSizes.xs, color: colors.white, fontFamily: 'Tajawal_700Bold', letterSpacing: 0.5, textAlign: 'center' },
  radioDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: colors.primary },
});
