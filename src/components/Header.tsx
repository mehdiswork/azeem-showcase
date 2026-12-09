import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ViewStyle } from 'react-native';
import { colors, spacing, fontSizes } from '../theme';

interface Props {
  title?: string;
  onBack?: () => void;
  right?: React.ReactNode;
  left?: React.ReactNode;
  transparent?: boolean;
  style?: ViewStyle;
  showBack?: boolean;
}

// RTL header: title centered, back arrow goes to the START which is right-side in RTL.
// We render the right slot first so in RTL it appears on the right (start side).
export const Header: React.FC<Props> = ({
  title,
  onBack,
  right,
  left,
  transparent,
  style,
  showBack = true,
}) => {
  return (
    <View
      style={[
        styles.wrap,
        { backgroundColor: transparent ? 'transparent' : colors.background },
        style,
      ]}
    >
      {/* In RTL, first child = visual RIGHT (start). Back button belongs at start. */}
      <View style={styles.side}>
        {right ?? (showBack && onBack ? (
          <TouchableOpacity onPress={onBack} hitSlop={10}>
            <Text style={styles.chev}>{'›'}</Text>
          </TouchableOpacity>
        ) : null)}
      </View>
      {title ? <Text style={styles.title} numberOfLines={1}>{title}</Text> : <View style={{ flex: 1 }} />}
      <View style={styles.side}>
        {left ?? null}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    paddingBottom: spacing.md,
    minHeight: 56,
  },
  side: {
    minWidth: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    flex: 1,
    textAlign: 'center',
    fontSize: fontSizes.xl,
    fontFamily: 'Tajawal_700Bold',
    color: colors.textPrimary,
  },
  chev: {
    fontSize: 26,
    color: colors.textPrimary,
    fontFamily: 'Tajawal_700Bold',
  },
});
