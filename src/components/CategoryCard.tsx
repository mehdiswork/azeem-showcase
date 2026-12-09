import React from 'react';
import { TouchableOpacity, Text, View, Image, StyleSheet, ImageSourcePropType } from 'react-native';
import { colors, radii, spacing, fontSizes, shadow } from '../theme';
import type { CategoryInfo } from '../data/mock';

interface Props {
  category: CategoryInfo;
  onPress?: () => void;
  /** When provided, card width is forced; default 104. */
  width?: number;
}

export const CategoryCard: React.FC<Props> = ({ category, onPress, width = 104 }) => {
  const src: ImageSourcePropType =
    typeof category.image === 'number' ? category.image : { uri: category.image };
  return (
    <TouchableOpacity activeOpacity={0.85} onPress={onPress} style={[styles.wrap, { width }]}>
      <View style={styles.imageWrap}>
        <Image source={src} style={styles.image} />
      </View>
      <Text style={styles.label} numberOfLines={2}>{category.label}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  wrap: {
    backgroundColor: colors.white,
    borderRadius: radii.lg,
    padding: spacing.sm,
    marginLeft: spacing.sm,
    alignItems: 'center',
    ...shadow.soft,
  },
  imageWrap: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: radii.md,
    overflow: 'hidden',
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: { width: '100%', height: '100%' },
  label: {
    marginTop: 6,
    fontSize: fontSizes.sm,
    fontFamily: 'Tajawal_700Bold',
    color: colors.textPrimary,
    textAlign: 'center',
  },
});
