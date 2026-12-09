import React from 'react';
import { View, Text, ImageBackground, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, radii, spacing, fontSizes } from '../theme';
import type { Banner } from '../data/mock';

interface Props {
  banner: Banner;
  onPress?: () => void;
}

export const HeroBanner: React.FC<Props> = ({ banner, onPress }) => {
  const isPrimary = banner.variant === 'primary';
  return (
    <TouchableOpacity activeOpacity={0.9} onPress={onPress} style={styles.wrap}>
      <ImageBackground
        source={typeof banner.image === 'number' ? banner.image : { uri: banner.image as string }}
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
            <Text style={[styles.tagText, isPrimary ? { color: colors.white } : { color: colors.primary }]}>
              {banner.tag}
            </Text>
          </View>
          <Text style={[styles.title, { color: isPrimary ? colors.white : colors.primary }]}>
            {banner.title}
          </Text>
          <Text style={[styles.sub, { color: isPrimary ? 'rgba(255,255,255,0.9)' : colors.textSecondary }]}>
            {banner.subtitle}
          </Text>
        </View>
      </ImageBackground>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  wrap: { height: 180, marginHorizontal: spacing.lg },
  bg: { flex: 1, borderRadius: radii.xl, overflow: 'hidden' },
  content: { flex: 1, padding: spacing.lg, justifyContent: 'flex-end', alignItems: 'flex-start' },
  tag: { paddingHorizontal: spacing.md, paddingVertical: 6, borderRadius: radii.pill, marginBottom: spacing.sm },
  tagLight: { backgroundColor: 'rgba(255,255,255,0.18)' },
  tagDark: { backgroundColor: colors.white },
  tagText: { fontSize: fontSizes.sm, fontFamily: 'Tajawal_700Bold' },
  title: { fontSize: fontSizes.xxl, fontFamily: 'Tajawal_800ExtraBold', textAlign: 'right' },
  sub: { fontSize: fontSizes.md, textAlign: 'right', marginTop: 4 },
});
