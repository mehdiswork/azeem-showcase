import React, { useRef, useState, useEffect } from 'react';
import {
  View, FlatList, StyleSheet, Dimensions, TouchableOpacity,
  ImageBackground, Text, ImageSourcePropType,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, radii, spacing, fontSizes } from '../theme';
import type { Banner } from '../data/mock';

const { width } = Dimensions.get('window');
const ITEM_W = width - spacing.lg * 2;

interface Props {
  banners: Banner[];
  autoPlayInterval?: number;
}

export const BannerCarousel: React.FC<Props> = ({ banners, autoPlayInterval = 4000 }) => {
  const listRef = useRef<FlatList>(null);
  const [active, setActive] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setActive((prev) => {
        const next = (prev + 1) % banners.length;
        listRef.current?.scrollToIndex({ index: next, animated: true });
        return next;
      });
    }, autoPlayInterval);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [banners.length, autoPlayInterval]);

  const onScroll = (e: any) => {
    const idx = Math.round(e.nativeEvent.contentOffset.x / ITEM_W);
    setActive(idx);
  };

  return (
    <View>
      <FlatList
        ref={listRef}
        data={banners}
        horizontal
        inverted
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        snapToInterval={ITEM_W}
        decelerationRate="fast"
        onMomentumScrollEnd={onScroll}
        keyExtractor={(b) => b.id}
        contentContainerStyle={{ paddingHorizontal: spacing.lg, gap: spacing.lg }}
        renderItem={({ item }) => {
          const isPrimary = item.variant === 'primary';
          return (
            <TouchableOpacity activeOpacity={0.9} style={styles.slide}>
              <ImageBackground
                source={typeof item.image === 'number' ? item.image : { uri: item.image } as ImageSourcePropType}
                style={styles.bg}
                imageStyle={{ borderRadius: radii.xl }}
              >
                <LinearGradient
                  colors={
                    isPrimary
                      ? ['rgba(74,15,31,0.5)', 'rgba(122,28,48,0.95)']
                      : ['rgba(247,242,238,0.2)', 'rgba(247,242,238,0.92)']
                  }
                  style={[StyleSheet.absoluteFill, { borderRadius: radii.xl }]}
                />
                <View style={styles.content}>
                  <View style={[styles.tag, isPrimary ? styles.tagLight : styles.tagDark]}>
                    <Text style={[styles.tagText, { color: isPrimary ? colors.white : colors.primary }]}>
                      {item.tag}
                    </Text>
                  </View>
                  <Text style={[styles.title, { color: isPrimary ? colors.white : colors.primary }]}>
                    {item.title}
                  </Text>
                  <Text style={[styles.sub, { color: isPrimary ? 'rgba(255,255,255,0.9)' : colors.textSecondary }]}>
                    {item.subtitle}
                  </Text>
                </View>
              </ImageBackground>
            </TouchableOpacity>
          );
        }}
      />
      {/* Dot pagination */}
      <View style={styles.dots}>
        {banners.map((_, i) => (
          <TouchableOpacity
            key={i}
            onPress={() => {
              listRef.current?.scrollToIndex({ index: i, animated: true });
              setActive(i);
            }}
          >
            <View style={[styles.dot, active === i && styles.dotActive]} />
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  slide: { width: ITEM_W, height: 180 },
  bg: { flex: 1, borderRadius: radii.xl, overflow: 'hidden' },
  content: { flex: 1, padding: spacing.lg, justifyContent: 'flex-end', alignItems: 'flex-start' },
  tag: { paddingHorizontal: spacing.md, paddingVertical: 6, borderRadius: radii.pill, marginBottom: spacing.sm },
  tagLight: { backgroundColor: 'rgba(255,255,255,0.18)' },
  tagDark: { backgroundColor: colors.white },
  tagText: { fontSize: fontSizes.sm, fontFamily: 'Tajawal_700Bold', textAlign: 'right' },
  title: { fontSize: fontSizes.xxl, fontFamily: 'Tajawal_800ExtraBold', textAlign: 'right' },
  sub: { fontSize: fontSizes.md, textAlign: 'right', marginTop: 4 },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    marginTop: spacing.sm,
  },
  dot: {
    width: 6, height: 6, borderRadius: 3,
    backgroundColor: colors.border,
  },
  dotActive: {
    width: 20, height: 6, borderRadius: 3,
    backgroundColor: colors.primary,
  },
});
