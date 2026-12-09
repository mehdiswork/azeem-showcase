import React from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import Svg, { Path, Circle } from 'react-native-svg';
import { colors, radii, spacing, fontSizes } from '../theme';

const SearchSvg = ({ size = 18, color = colors.textMuted }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Circle cx="11" cy="11" r="7" stroke={color} strokeWidth="2" />
    <Path d="M21 21l-4.35-4.35" stroke={color} strokeWidth="2" strokeLinecap="round" />
  </Svg>
);
const SparkSvg = ({ size = 16, color = colors.primary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <Path d="M12 2l2.4 7.6H22l-6.2 4.5 2.4 7.6L12 17.3l-6.2 4.4 2.4-7.6L2 9.6h7.6z" />
  </Svg>
);

interface Props {
  value?: string;
  onChangeText?: (v: string) => void;
  placeholder?: string;
  onPress?: () => void;
  editable?: boolean;
  showAi?: boolean;
  onAiPress?: () => void;
}

export const SearchBar: React.FC<Props> = ({
  value,
  onChangeText,
  placeholder = 'ابدأ البحث',
  onPress,
  editable = true,
  showAi = true,
  onAiPress,
}) => {
  const content = (
    <View style={styles.wrap}>
      <SearchSvg size={18} color={colors.textMuted} />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.textMuted}
        style={styles.input}
        editable={editable && !onPress}
        textAlign="right"
      />
      {showAi ? (
        <>
          <View style={styles.sep} />
          <TouchableOpacity onPress={onAiPress} hitSlop={8}>
            <View style={styles.aiBtn}>
              <SparkSvg size={14} color={colors.primary} />
            </View>
          </TouchableOpacity>
        </>
      ) : null}
    </View>
  );

  if (onPress) {
    return (
      <TouchableOpacity activeOpacity={0.8} onPress={onPress}>
        {content}
      </TouchableOpacity>
    );
  }
  return content;
};

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radii.pill,
    paddingHorizontal: spacing.lg,
    height: 52,
    gap: spacing.sm,
  },
  icon: { fontSize: 16, color: colors.primary },
  input: {
    flex: 1,
    fontSize: fontSizes.md,
    color: colors.textPrimary,
    paddingVertical: 0,
    textAlign: 'right',
  },
  sep: {
    width: 1,
    height: 24,
    backgroundColor: colors.border,
  },
  aiBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primarySoft,
  },
  aiIcon: { color: colors.primary, fontSize: 18, fontFamily: 'Tajawal_700Bold' },
});
