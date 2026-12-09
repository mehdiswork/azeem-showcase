import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  ActivityIndicator,
} from 'react-native';
import { colors, radii, spacing, fontSizes } from '../theme';

type Variant = 'primary' | 'secondary' | 'outline' | 'destructive' | 'ghost';

interface Props {
  title: string;
  onPress?: () => void;
  variant?: Variant;
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  icon?: React.ReactNode;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export const Button: React.FC<Props> = ({
  title,
  onPress,
  variant = 'primary',
  disabled,
  loading,
  fullWidth = true,
  icon,
  style,
  textStyle,
}) => {
  const bg =
    variant === 'primary'
      ? colors.primary
      : variant === 'destructive'
      ? colors.destructive
      : variant === 'secondary'
      ? colors.primarySoft
      : 'transparent';
  const border =
    variant === 'outline' ? colors.primary : 'transparent';
  const txt =
    variant === 'primary' || variant === 'destructive'
      ? colors.white
      : colors.primary;
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      disabled={disabled || loading}
      onPress={onPress}
      style={[
        styles.btn,
        {
          backgroundColor: bg,
          borderColor: border,
          borderWidth: variant === 'outline' ? 1.5 : 0,
          opacity: disabled ? 0.5 : 1,
          alignSelf: fullWidth ? 'stretch' : 'flex-start',
        },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={txt} />
      ) : (
        <>
          {icon}
          <Text style={[styles.txt, { color: txt }, textStyle]}>{title}</Text>
        </>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: spacing.xl,
    borderRadius: radii.pill,
    gap: spacing.sm,
  },
  txt: {
    fontSize: fontSizes.lg,
    fontFamily: 'Tajawal_700Bold',
    textAlign: 'center',
  },
});
