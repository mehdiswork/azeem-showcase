import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import Svg, { Path, Circle } from 'react-native-svg';
import { colors, radii, spacing, fontSizes, shadow } from '../theme';
import type { Place } from '../data/mock';

const HeartSvg = ({ size = 18, filled = false }: { size?: number; filled?: boolean }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? colors.destructive : 'none'}>
    <Path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" stroke={filled ? colors.destructive : colors.textPrimary} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);
const StarSvg = ({ size = 12, color = colors.star }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <Path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </Svg>
);
const PeopleSvg = ({ size = 12, color = colors.textSecondary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <Circle cx="9" cy="7" r="4" stroke={color} strokeWidth="1.8" />
    <Path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);
const CarSvg = ({ size = 12, color = colors.textSecondary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M5 17H3a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-2" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M5 17v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-2M15 17v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-2" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
    <Path d="M5 9l2-4h10l2 4" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <Circle cx="7.5" cy="14.5" r="1" fill={color} />
    <Circle cx="16.5" cy="14.5" r="1" fill={color} />
  </Svg>
);

interface Props {
  place: Place;
  onPress?: () => void;
  onFavorite?: () => void;
  favorited?: boolean;
}

export const PlaceCard: React.FC<Props> = ({ place, onPress, onFavorite, favorited }) => {
  return (
    <TouchableOpacity activeOpacity={0.9} onPress={onPress} style={styles.card}>
      <View style={styles.imageWrap}>
        <Image source={typeof place.images[0] === 'number' ? place.images[0] : { uri: place.images[0] as string }} style={styles.image} />
        <TouchableOpacity style={styles.heart} onPress={onFavorite} hitSlop={8}>
          <HeartSvg size={18} filled={!!favorited} />
        </TouchableOpacity>
        <View style={styles.dots}>
          {place.images.slice(0, 4).map((_, i) => (
            <View key={i} style={[styles.dot, i === 0 && styles.dotActive]} />
          ))}
        </View>
      </View>
      <View style={styles.body}>
        <Text style={styles.title} numberOfLines={2}>{place.name}</Text>
        <View style={styles.metaRow}>
          {place.availableToday !== undefined && (
            <Text style={styles.metaItem}>{place.availableToday ? 'اليوم' : 'غير متوفر'}</Text>
          )}
          <Text style={styles.dotSep}>•</Text>
          <View style={styles.metaItemRow}><StarSvg size={12} color={colors.star} /><Text style={styles.metaItem}>{place.rating}</Text></View>
          <Text style={styles.dotSep}>•</Text>
          <View style={styles.metaItemRow}><PeopleSvg size={12} color={colors.textSecondary} /><Text style={styles.metaItem}>{place.capacityMin}-{place.capacityMax}</Text></View>
          <Text style={styles.dotSep}>•</Text>
          <View style={styles.metaItemRow}><CarSvg size={12} color={colors.textSecondary} /><Text style={styles.metaItem}>{place.distanceKm} كم</Text></View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surfaceCard,
    borderRadius: radii.lg,
    marginBottom: spacing.lg,
    overflow: 'hidden',
    ...shadow.card,
  },
  imageWrap: { position: 'relative', height: 200 },
  image: { width: '100%', height: '100%' },
  heart: {
    position: 'absolute',
    top: spacing.md,
    left: spacing.md,
    width: 36, height: 36, borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.9)',
    alignItems: 'center', justifyContent: 'center',
  },
  heartIcon: { fontSize: 18, color: colors.textPrimary },
  dots: {
    position: 'absolute', bottom: spacing.sm, alignSelf: 'center',
    flexDirection: 'row', gap: 4,
  },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: 'rgba(255,255,255,0.5)' },
  dotActive: { width: 18, backgroundColor: colors.white },
  body: { padding: spacing.md },
  title: { fontSize: fontSizes.lg, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary, textAlign: 'right' },
  metaRow: {
    flexDirection: 'row', alignItems: 'center',
    marginTop: spacing.sm, flexWrap: 'wrap',
  },
  metaItemRow: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  metaItem: { fontSize: fontSizes.sm, color: colors.textSecondary, textAlign: 'right' },
  dotSep: { marginHorizontal: spacing.xs, color: colors.textMuted },
});
