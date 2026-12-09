import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { colors, radii, spacing, fontSizes } from '../theme';
import { Button } from '../components/Button';
import { AuthLayout } from '../components/AuthLayout';
import type { RootStackScreenProps } from '../navigation/types';

export const ProfileSetupScreen: React.FC<RootStackScreenProps<'ProfileSetup'>> = ({ navigation }) => {
  const [first, setFirst] = useState('');
  const [last, setLast] = useState('');
  const ok = first.trim().length > 0 && last.trim().length > 0;
  const submit = () => navigation.navigate('LocationPermission');
  return (
    <AuthLayout onForward={submit} forwardDisabled={!ok}>
      <Text style={styles.title}>أوشكت على الانتهاء</Text>
      <Text style={styles.subtitle}>أضف اسمك لإكمال إنشاء حسابك.</Text>

      <Field label="الاسم الاول" value={first} onChange={setFirst} />
      <Field label="الاسم الاخير" value={last} onChange={setLast} />

      <View style={{ flex: 1 }} />

      <Text style={styles.legal}>
        بتسجيلك فأنت توافق على{' '}
        <Text style={styles.legalLink}>شروط و الاحكام الاستخدام</Text>
      </Text>

      <View style={{ height: spacing.xl }} />
      <Button title="متابعة" onPress={submit} />
    </AuthLayout>
  );
};

const Field: React.FC<{ label: string; value: string; onChange: (v: string) => void }> = ({
  label, value, onChange,
}) => (
  <View style={fieldStyles.wrap}>
    <TextInput
      value={value}
      onChangeText={onChange}
      placeholder={label}
      style={[fieldStyles.input, value ? fieldStyles.inputFilled : null]}
      textAlign="right"
      placeholderTextColor={colors.textMuted}
    />
  </View>
);

const fieldStyles = StyleSheet.create({
  wrap: { marginBottom: spacing.md },
  input: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.md,
    paddingHorizontal: spacing.md,
    height: 56,
    fontSize: fontSizes.md,
    color: colors.textPrimary,
  },
  inputFilled: { borderColor: colors.primary, backgroundColor: colors.primarySoft },
});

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
  },
  legal: {
    fontSize: fontSizes.sm,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
  },
  legalLink: {
    color: colors.primary,
    fontFamily: 'Tajawal_700Bold',
  },
});
