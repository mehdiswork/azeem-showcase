import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import { colors, radii, spacing, fontSizes } from '../theme';
import { Button } from '../components/Button';
import { AuthLayout } from '../components/AuthLayout';
import type { RootStackScreenProps } from '../navigation/types';

export const PhoneScreen: React.FC<RootStackScreenProps<'Phone'>> = ({ navigation }) => {
  const [phone, setPhone] = useState('');
  const [focused, setFocused] = useState(false);
  const canSubmit = phone.replace(/\s/g, '').length >= 9;
  const submit = () => navigation.navigate('Otp', { phone: phone || '55 112 5556' });
  return (
    <AuthLayout onForward={submit} forwardDisabled={!canSubmit}>
      <Text style={styles.title}>أدخل رقم هاتفك</Text>
      <Text style={styles.subtitle}>هذه شاشة تجريبية. لن يتم إرسال رسالة نصية.</Text>

      <View style={[styles.inputWrap, (focused || canSubmit) && styles.inputWrapActive]}>
        {/* Phone number input - RTL: on the right side */}
        <TextInput
          style={styles.input}
          keyboardType="phone-pad"
          placeholder="أدخل الرقم"
          value={phone}
          onChangeText={setPhone}
          placeholderTextColor={colors.textMuted}
          textAlign="right"
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
        />
        {/* Country code - on the left side (RTL: start side) */}
        <View style={styles.codeWrap}>
          <Text style={styles.flagEmoji}>🇸🇦</Text>
          <Text style={styles.code}>+966</Text>
        </View>
      </View>

      <View style={{ flex: 1 }} />

      <Text style={styles.legal}>
        بالمتابعة، فإنك توافق على{' '}
        <Text style={styles.link}>شروط الخدمة وسياسة الخصوصية</Text>
        {' '}الخاصة بنا.
      </Text>

      <View style={{ height: spacing.lg }} />
      <Button title="متابعة" onPress={submit} disabled={!canSubmit} />
    </AuthLayout>
  );
};

const styles = StyleSheet.create({
  title: {
    fontSize: 28,
    fontFamily: 'Tajawal_800ExtraBold',
    textAlign: 'center',
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  subtitle: {
    fontSize: fontSizes.md,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.xl,
    lineHeight: 22,
  },
  inputWrap: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.md,
    overflow: 'hidden',
    height: 56,
    alignItems: 'center',
  },
  inputWrapActive: {
    borderColor: colors.primary,
  },
  input: {
    flex: 1,
    fontSize: fontSizes.lg,
    paddingHorizontal: spacing.md,
    color: colors.textPrimary,
    height: '100%',
    textAlign: 'right',
  },
  codeWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    gap: 6,
    borderRightWidth: 1,
    borderRightColor: colors.border,
    height: '65%',
  },
  flagEmoji: { fontSize: 22 },
  code: { fontSize: fontSizes.md, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary },
  legal: {
    fontSize: fontSizes.sm,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
  },
  link: { color: colors.primary, fontFamily: 'Tajawal_700Bold' },
});
