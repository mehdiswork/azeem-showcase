import React, { useState, useRef } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, Image, Dimensions,
  FlatList, StatusBar,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path, Circle, Rect } from 'react-native-svg';
import { colors, radii, spacing, fontSizes } from '../theme';
import type { RootStackScreenProps } from '../navigation/types';

const { width: SW, height: SH } = Dimensions.get('window');

const LOGO = require('../../assets/showcase-icon.png');
const BG_IMG = require('../../assets/showcase-icon.png');

// ── SVG ────────────────────────────────────────────────────────────────────

const ChevRightSvg = () => (
  <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
    <Path d="M9 6l6 6-6 6" stroke={colors.white} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

// ── Onboarding slides data ─────────────────────────────────────────────────

const SLIDES = [
  {
    id: '1',
    headline: 'ركن ضيافة يعكس ذوقك',
    body: 'صمّم ركن ضيافتك من الصفر — اختر الأثاث، والألوان، واللمسات الخاصة التي تجعل مناسبتك لا تُنسى.',
    tag: '#اعزم واترك الباقي علينا',
    image: require('../../assets/showcase-illustration.png'),
  },
  {
    id: '2',
    headline: 'اختر قطعة بقطعة',
    body: 'من الكراسي إلى الإضاءة والستائر والعربيات — اختر كل تفصيلة بنفسك وشاهد تصميمك يتشكّل أمامك.',
    tag: '#اعزم واترك الباقي علينا',
    image: require('../../assets/showcase-illustration.png'),
  },
  {
    id: '3',
    headline: 'احجز وتوصّل في يومك',
    body: 'بعد التصميم، احجز مباشرة وسنوصّل ركن ضيافتك الكامل إلى مكانك في الوقت المحدد.',
    tag: '#اعزم واترك الباقي علينا',
    image: require('../../assets/showcase-illustration.png'),
  },
];

export const WelcomeScreen: React.FC<RootStackScreenProps<'Onboarding'>> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const listRef = useRef<FlatList>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const isLast = activeIdx === SLIDES.length - 1;

  const onNext = () => {
    if (isLast) {
      navigation.navigate('Phone');
    } else {
      const next = activeIdx + 1;
      listRef.current?.scrollToIndex({ index: next, animated: true });
      setActiveIdx(next);
    }
  };

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

      {/* Image carousel */}
      <FlatList
        ref={listRef}
        data={SLIDES}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={s => s.id}
        onMomentumScrollEnd={e => {
          const idx = Math.round(e.nativeEvent.contentOffset.x / SW);
          setActiveIdx(Math.max(0, Math.min(idx, SLIDES.length - 1)));
        }}
        renderItem={({ item }) => (
          <Image source={item.image} style={styles.bgImg} resizeMode="cover" />
        )}
      />

      {/* Dark gradient overlay */}
      <View style={StyleSheet.absoluteFill} pointerEvents="none">
        <View style={styles.gradientTop} />
        <View style={styles.gradientBottom} />
      </View>

      {/* Content overlay */}
      <View style={[styles.content, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
        {/* Brand logo */}
        <View style={styles.logoWrap}>
          <Image source={LOGO} style={styles.logo} resizeMode="contain" />
        </View>

        {/* Slide text */}
        <View style={styles.textBlock}>
          <Text style={styles.tag}>{SLIDES[activeIdx].tag}</Text>
          <Text style={styles.headline}>{SLIDES[activeIdx].headline}</Text>
          <Text style={styles.body}>{SLIDES[activeIdx].body}</Text>
        </View>

        {/* Dots + CTA */}
        <View style={styles.footer}>
          <TouchableOpacity
            style={styles.nextBtn}
            activeOpacity={0.85}
            onPress={onNext}
          >
            {isLast ? (
              <Text style={styles.nextBtnTxt}>ابدأ الآن</Text>
            ) : (
              <ChevRightSvg />
            )}
          </TouchableOpacity>

          <View style={styles.dots}>
            {SLIDES.map((_, i) => (
              <View key={i} style={[styles.dot, activeIdx === i && styles.dotActive]} />
            ))}
          </View>

          <TouchableOpacity
            onPress={() => navigation.navigate('Phone')}
            style={styles.skipBtn}
          >
            <Text style={styles.skipTxt}>تخطى</Text>
          </TouchableOpacity>
        </View>

        {/* Sign in / continue as guest */}
        {isLast && (
          <View style={styles.authBtns}>
            <TouchableOpacity
              style={styles.btnPrimary}
              activeOpacity={0.85}
              onPress={() => navigation.navigate('Phone')}
            >
              <Text style={styles.btnPrimaryTxt}>تسجيل الدخول</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.btnOutline}
              activeOpacity={0.75}
              onPress={() => navigation.navigate('Main')}
            >
              <Text style={styles.btnOutlineTxt}>المتابعة دون حساب</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#2A0A15' },

  bgImg: {
    width: SW,
    height: SH,
    position: 'absolute',
  },

  gradientTop: {
    position: 'absolute',
    top: 0, left: 0, right: 0,
    height: 200,
    backgroundColor: 'rgba(30,0,12,0.5)',
  },
  gradientBottom: {
    position: 'absolute',
    bottom: 0, left: 0, right: 0,
    height: SH * 0.55,
    backgroundColor: 'rgba(22,0,10,0.82)',
  },

  content: {
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
  },

  logoWrap: {
    alignItems: 'center',
    paddingTop: spacing.xxl,
  },
  logo: { width: 120, height: 60 },

  textBlock: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingBottom: spacing.xl,
  },
  tag: {
    fontSize: fontSizes.sm,
    color: 'rgba(255,255,255,0.65)',
    fontFamily: 'Tajawal_500Medium',
    textAlign: 'right',
    marginBottom: spacing.sm,
  },
  headline: {
    fontSize: 28,
    fontFamily: 'Tajawal_800ExtraBold',
    color: colors.white,
    textAlign: 'right',
    lineHeight: 38,
    marginBottom: spacing.md,
  },
  body: {
    fontSize: fontSizes.md,
    color: 'rgba(255,255,255,0.8)',
    fontFamily: 'Tajawal_400Regular',
    textAlign: 'right',
    lineHeight: 24,
  },

  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.xl,
  },
  skipBtn: { paddingVertical: spacing.sm, paddingHorizontal: spacing.sm },
  skipTxt: { fontSize: fontSizes.sm, color: 'rgba(255,255,255,0.6)', fontFamily: 'Tajawal_500Medium' },
  dots: { flexDirection: 'row', gap: 8 },
  dot: {
    width: 8, height: 8, borderRadius: 4,
    backgroundColor: 'rgba(255,255,255,0.35)',
  },
  dotActive: {
    width: 24, height: 8, borderRadius: 4,
    backgroundColor: colors.white,
  },
  nextBtn: {
    width: 48, height: 48,
    borderRadius: 24,
    backgroundColor: colors.primary,
    alignItems: 'center', justifyContent: 'center',
  },

  authBtns: {
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  btnPrimary: {
    backgroundColor: colors.white,
    borderRadius: radii.pill,
    paddingVertical: spacing.md + 2,
    alignItems: 'center',
  },
  btnPrimaryTxt: {
    color: colors.primary,
    fontSize: fontSizes.lg,
    fontFamily: 'Tajawal_700Bold',
  },
  btnOutline: {
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.45)',
    borderRadius: radii.pill,
    paddingVertical: spacing.md + 2,
    alignItems: 'center',
  },
  btnOutlineTxt: {
    color: colors.white,
    fontSize: fontSizes.md,
    fontFamily: 'Tajawal_500Medium',
  },
  nextBtnTxt: {
    color: colors.white,
    fontSize: fontSizes.sm,
    fontFamily: 'Tajawal_700Bold',
  },
});
