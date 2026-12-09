import React, { useState, useRef } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import { colors, radii, spacing, fontSizes } from '../theme';
import { Button } from '../components/Button';
import { AuthLayout } from '../components/AuthLayout';
import type { RootStackScreenProps } from '../navigation/types';

const OTP_LENGTH = 6;

export const OtpScreen: React.FC<RootStackScreenProps<'Otp'>> = ({ navigation, route }) => {
  const [code, setCode] = useState(Array(OTP_LENGTH).fill(''));
  const refs = useRef<Array<TextInput | null>>([]);

  const setDigit = (i: number, v: string) => {
    const arr = [...code];
    arr[i] = v.slice(-1);
    setCode(arr);
    if (v && i < OTP_LENGTH - 1) refs.current[i + 1]?.focus();
  };

  const handleKeyPress = (i: number, key: string) => {
    if (key === 'Backspace' && !code[i] && i > 0) {
      refs.current[i - 1]?.focus();
    }
  };

  const filled = code.every((c) => c !== '');
  const submit = () => navigation.navigate('ProfileSetup');

  return (
    <AuthLayout onForward={submit} forwardDisabled={!filled}>
      <Text style={styles.title}>تأكيد رقم الهاتف</Text>
      <Text style={styles.subtitle}>
        {'أدخل رمز التحقق المكوّن من 6 أرقام الذي أرسلناه إلى '}
        <Text style={styles.phoneHighlight}>+966 {route.params.phone}</Text>
      </Text>

      {/* OTP cells — RTL: right-to-left order */}
      <View style={styles.row}>
        {code.map((d, i) => (
          <TextInput
            key={i}
            ref={(r) => { refs.current[i] = r; }}
            value={d}
            onChangeText={(v) => setDigit(i, v)}
            onKeyPress={({ nativeEvent }) => handleKeyPress(i, nativeEvent.key)}
            keyboardType="number-pad"
            maxLength={1}
            style={[styles.cell, d ? styles.cellFilled : null]}
            placeholder="0"
            placeholderTextColor={colors.textMuted}
            textAlign="center"
          />
        ))}
      </View>

      <View style={{ flex: 1 }} />

      {/* Resend */}
      <View style={styles.resendRow}>
        <Text style={styles.noCode}>لم يصلك الرمز؟{' '}</Text>
        <TouchableOpacity onPress={() => setCode(Array(OTP_LENGTH).fill(''))}>
          <Text style={styles.resendLink}>أرسل مرة أخرى</Text>
        </TouchableOpacity>
      </View>
      <Button title="متابعة" onPress={submit} disabled={!filled} />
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
  phoneHighlight: {
    color: colors.primary,
    fontFamily: 'Tajawal_700Bold',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  cell: {
    flex: 1,
    height: 60,
    borderRadius: radii.md,
    borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    fontSize: 24,
    fontFamily: 'Tajawal_700Bold',
    color: colors.textPrimary,
  },
  cellFilled: {
    borderColor: colors.primary,
    backgroundColor: colors.primarySoft,
  },
  resendRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
  },
  noCode: {
    color: colors.textSecondary,
    fontSize: fontSizes.sm,
    textAlign: 'center',
  },
  resendLink: {
    color: colors.primary,
    fontFamily: 'Tajawal_700Bold',
    fontSize: fontSizes.sm,
    textDecorationLine: 'underline',
  },
});
