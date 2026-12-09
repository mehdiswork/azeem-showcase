import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, TextInput, Image,
  KeyboardAvoidingView, Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path, Circle, Polygon } from 'react-native-svg';
import { colors, radii, spacing, fontSizes } from '../theme';
import { PROVIDERS } from '../data/mock';
import type { RootStackScreenProps } from '../navigation/types';

/* ── SVG icons ── */
const CloseSvg = () => (
  <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
    <Path d="M18 6L6 18M6 6l12 12" stroke={colors.destructive} strokeWidth="2.5" strokeLinecap="round" />
  </Svg>
);

const StarFilledSvg = ({ size = 44 }: { size?: number }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill={colors.primary}>
    <Path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </Svg>
);

const StarOutlineSvg = ({ size = 44 }: { size?: number }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="#E8E8E8">
    <Path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
      stroke="#E8E8E8" strokeWidth="0.5" />
  </Svg>
);

const BikeSvg = () => (
  <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
    <Circle cx="5.5" cy="17.5" r="2.5" stroke={colors.textMuted} strokeWidth="1.5" />
    <Circle cx="18.5" cy="17.5" r="2.5" stroke={colors.textMuted} strokeWidth="1.5" />
    <Path d="M8 17.5h8M14 5h2l2.5 5.5" stroke={colors.textMuted} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M5.5 17.5l3.5-8 2.5 3 2.5-8" stroke={colors.textMuted} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const VerifiedHexSvg = ({ size = 20 }: { size?: number }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24">
    <Polygon
      points="12,2 15.5,5 20,5 20,9.5 23,12 20,14.5 20,19 15.5,19 12,22 8.5,19 4,19 4,14.5 1,12 4,9.5 4,5 8.5,5"
      fill="#E0A800"
    />
    <Path d="M9 12l2 2 4-4" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const PencilSvg = () => (
  <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
    <Path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"
      stroke={colors.primary} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"
      stroke={colors.primary} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const CookingPotSmallSvg = () => (
  <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
    <Path d="M4 9h16" stroke={colors.accent} strokeWidth="2" strokeLinecap="round" />
    <Path d="M5 9v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9" stroke={colors.accent} strokeWidth="2" strokeLinecap="round" />
    <Path d="M9 5v4M12 3v6M15 5v4" stroke={colors.accent} strokeWidth="1.8" strokeLinecap="round" />
  </Svg>
);

/* ── Screen ── */
export const RatingScreen: React.FC<RootStackScreenProps<'Rating'>> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [stars, setStars] = useState(0);
  const [comment, setComment] = useState('');

  const provider = PROVIDERS[0];

  return (
    <KeyboardAvoidingView
      style={s.overlay}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      {/* Dark overlay top — tap to dismiss */}
      <TouchableOpacity style={s.overlayTop} onPress={() => navigation.goBack()} activeOpacity={1} />

      {/* Bottom sheet */}
      <View style={[s.sheet, { paddingBottom: insets.bottom + spacing.xl }]}>
        {/* Drag handle */}
        <View style={s.dragHandle} />

        {/* Close button */}
        <TouchableOpacity
          style={s.closeBtn}
          onPress={() => navigation.goBack()}
          activeOpacity={0.8}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <CloseSvg />
        </TouchableOpacity>

        {/* Title */}
        <Text style={s.title}>كيف كان طلبك ؟</Text>

        {/* Provider photo + logo badge */}
        <View style={s.photoWrap}>
          <Image
            source={{ uri: provider.heroImages[0] }}
            style={s.photo}
          />
          <View style={s.logoBadge}>
            <CookingPotSmallSvg />
          </View>
        </View>

        {/* Provider name with verified badge */}
        <View style={s.nameRow}>
          <Text style={s.providerName}>{provider.name}</Text>
          <VerifiedHexSvg size={20} />
        </View>

        {/* Date row */}
        <View style={s.dateRow}>
          <Text style={s.dateTxt}>2 جانفي 2025  10:30 صباحا</Text>
          <BikeSvg />
        </View>

        {/* Divider */}
        <View style={s.divider} />

        {/* Rating subtitle */}
        <Text style={s.ratingSubtitle}>تقييم مقدم الخدمة</Text>

        {/* Stars — row so star 1 is rightmost (Arabic reading direction) */}
        <View style={s.starsRow}>
          {[1, 2, 3, 4, 5].map(i => (
            <TouchableOpacity key={i} onPress={() => setStars(i)} activeOpacity={0.7}>
              {i <= stars ? <StarFilledSvg size={46} /> : <StarOutlineSvg size={46} />}
            </TouchableOpacity>
          ))}
        </View>

        {/* Comment input — single line with pencil icon */}
        <View style={s.commentWrap}>
          <TextInput
            style={s.commentInput}
            placeholder="أضف تعليقك"
            placeholderTextColor={colors.textMuted}
            value={comment}
            onChangeText={setComment}
            textAlign="right"
            returnKeyType="done"
          />
          <PencilSvg />
        </View>

        {/* Submit button */}
        <TouchableOpacity
          style={[s.submitBtn, stars === 0 && s.submitDisabled]}
          onPress={() => { if (stars > 0) navigation.goBack(); }}
          activeOpacity={stars > 0 ? 0.85 : 1}
        >
          <Text style={[s.submitTxt, stars === 0 && s.submitTxtDisabled]}>إرسال التقييم</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

const s = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.55)',
    justifyContent: 'flex-end',
  },
  overlayTop: {
    flex: 1,
  },
  sheet: {
    backgroundColor: colors.white,
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    alignItems: 'center',
  },
  dragHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#D0D0D0',
    marginBottom: spacing.sm,
    alignSelf: 'center',
  },
  closeBtn: {
    position: 'absolute',
    top: spacing.md + 2,
    right: spacing.lg,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#FEE8E8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 26,
    fontFamily: 'Tajawal_800ExtraBold',
    color: colors.textPrimary,
    textAlign: 'center',
    marginTop: spacing.md,
    marginBottom: spacing.xl,
  },
  photoWrap: {
    width: 84,
    height: 84,
    marginBottom: spacing.sm,
  },
  photo: {
    width: 84,
    height: 84,
    borderRadius: 42,
  },
  logoBadge: {
    position: 'absolute',
    bottom: -2,
    left: -2,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#F5EBD5',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.white,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: spacing.sm,
    marginBottom: 4,
  },
  providerName: {
    fontSize: fontSizes.md,
    fontFamily: 'Tajawal_700Bold',
    color: colors.textPrimary,
    textAlign: 'right',
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: spacing.lg,
  },
  dateTxt: {
    fontSize: fontSizes.sm,
    color: colors.textSecondary,
    textAlign: 'right',
  },
  divider: {
    width: '100%',
    height: 1,
    backgroundColor: colors.border,
    marginBottom: spacing.lg,
  },
  ratingSubtitle: {
    fontSize: fontSizes.md,
    fontFamily: 'Tajawal_700Bold',
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  starsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.lg,
    alignSelf: 'center',
  },
  commentWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    borderRadius: radii.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 2,
    width: '100%',
    marginBottom: spacing.lg,
    gap: spacing.sm,
  },
  commentInput: {
    flex: 1,
    fontSize: fontSizes.md,
    color: colors.textPrimary,
    padding: 0,
    textAlign: 'right',
  },
  submitBtn: {
    width: '100%',
    backgroundColor: colors.primary,
    borderRadius: radii.lg,
    paddingVertical: spacing.md + 2,
    alignItems: 'center',
  },
  submitDisabled: {
    backgroundColor: '#E8E8E8',
  },
  submitTxt: {
    fontSize: fontSizes.md,
    fontFamily: 'Tajawal_700Bold',
    color: colors.white,
  },
  submitTxtDisabled: {
    color: '#AAAAAA',
  },
});
