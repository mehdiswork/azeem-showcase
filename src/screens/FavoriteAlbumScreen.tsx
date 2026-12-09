import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Image,
  TouchableOpacity,
  Dimensions,
  Animated,
  Modal,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path, Circle, Rect } from 'react-native-svg';
import { colors, radii, spacing, fontSizes, shadow } from '../theme';
import { FAVORITES } from '../data/mock';
import type { RootStackScreenProps } from '../navigation/types';

const { width: SW } = Dimensions.get('window');

// ─── SVG Icons ────────────────────────────────────────────────────────────

const BackIcon = ({ size = 22, color = colors.textPrimary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M15 18l-6-6 6-6" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const MoreIcon = ({ size = 22, color = colors.textPrimary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Circle cx="12" cy="5" r="1.5" fill={color} />
    <Circle cx="12" cy="12" r="1.5" fill={color} />
    <Circle cx="12" cy="19" r="1.5" fill={color} />
  </Svg>
);

const HeartFilledIcon = ({ size = 20, color = colors.primary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <Path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </Svg>
);

const CalendarIcon = ({ size = 14, color = colors.textSecondary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Rect x="3" y="4" width="18" height="18" rx="2" stroke={color} strokeWidth="1.8" />
    <Path d="M16 2v4M8 2v4M3 10h18" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
  </Svg>
);

const PeopleIcon = ({ size = 14, color = colors.textSecondary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <Circle cx="9" cy="7" r="4" stroke={color} strokeWidth="1.8" />
    <Path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const StarFilled = ({ size = 14, color = colors.star }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <Path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </Svg>
);

// ─── Local assets for place images ───────────────────────────────────────

const PLACE_IMAGES = [
  require('../../assets/showcase-illustration.png') as number,
  require('../../assets/showcase-illustration.png') as number,
  require('../../assets/showcase-illustration.png') as number,
  require('../../assets/showcase-illustration.png') as number,
];

const PLACE_NAMES = [
  'قاعة الضيافة الملكية - الرياض',
  'مجلس الأمراء للضيافة الراقية',
  'قاعة النخيل للمناسبات',
  'استراحة السلام الفاخرة',
];

const PLACE_META = [
  { date: '01/12', capacity: '20-50', rating: 4.8, price: 1200 },
  { date: '15/12', capacity: '10-30', rating: 4.6, price: 900 },
  { date: '20/12', capacity: '30-80', rating: 4.9, price: 1500 },
  { date: '25/12', capacity: '15-40', rating: 4.7, price: 1100 },
];

// ─── Screen ───────────────────────────────────────────────────────────────

export const FavoriteAlbumScreen: React.FC<RootStackScreenProps<'FavoriteAlbum'>> = ({
  navigation,
  route,
}) => {
  const insets = useSafeAreaInsets();
  const album = FAVORITES.find(f => f.id === route.params.id) ?? FAVORITES[0];

  const [items, setItems] = useState(PLACE_IMAGES.map((img, i) => ({ id: `place-${i}`, img, name: PLACE_NAMES[i], meta: PLACE_META[i] })));
  const [removedItem, setRemovedItem] = useState<(typeof items)[0] | null>(null);
  const toastOpacity = useRef(new Animated.Value(0)).current;
  const removedRef = useRef<(typeof items)[0] | null>(null);

  useEffect(() => {
    if (removedItem) {
      removedRef.current = removedItem;
      Animated.sequence([
        Animated.timing(toastOpacity, { toValue: 1, duration: 200, useNativeDriver: true }),
        Animated.delay(3500),
        Animated.timing(toastOpacity, { toValue: 0, duration: 250, useNativeDriver: true }),
      ]).start(() => setRemovedItem(null));
    }
  }, [removedItem, toastOpacity]);

  const removeItem = (id: string) => {
    const removed = items.find(i => i.id === id);
    setItems(prev => prev.filter(i => i.id !== id));
    if (removed) setRemovedItem(removed);
  };

  const undoRemove = () => {
    if (removedRef.current) {
      setItems(prev => [...prev, removedRef.current!]);
      setRemovedItem(null);
      toastOpacity.setValue(0);
    }
  };

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      {/* ── Header ── */}
      <View style={styles.header}>
        {/* RTL: Back (RIGHT), Title (CENTER), More (LEFT) */}
        <TouchableOpacity style={styles.headerBtn} onPress={() => navigation.goBack()}>
          <BackIcon size={22} />
        </TouchableOpacity>

        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>{album.title}</Text>
          <Text style={styles.headerSub}>{album.savedCount} حفظ</Text>
        </View>

        <TouchableOpacity style={styles.headerBtn}>
          <MoreIcon size={22} />
        </TouchableOpacity>
      </View>

      {/* ── Places list ── */}
      <FlatList
        data={items}
        keyExtractor={p => p.id}
        contentContainerStyle={[styles.listContent, { paddingBottom: insets.bottom + 100 }]}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={styles.card}>
            {/* Place image */}
            <View style={styles.imageWrap}>
              <Image source={item.img} style={styles.placeImg} resizeMode="cover" />

              {/* Heart button — remove from album */}
              <TouchableOpacity style={styles.heartBtn} onPress={() => removeItem(item.id)}>
                <HeartFilledIcon size={18} color={colors.primary} />
              </TouchableOpacity>

              {/* Dot pagination placeholder */}
              <View style={styles.dots}>
                {[0, 1, 2, 3].map(i => (
                  <View key={i} style={[styles.dot, i === 0 && styles.dotActive]} />
                ))}
              </View>
            </View>

            {/* Card body */}
            <TouchableOpacity
              style={styles.cardBody}
              onPress={() => navigation.navigate('ProductDetail', { id: item.id })}
              activeOpacity={0.8}
            >
              <Text style={styles.placeName} numberOfLines={2}>{item.name}</Text>

              <View style={styles.metaRow}>
                <View style={styles.metaItem}>
                  <Text style={styles.metaValue}>
                    {item.meta.price.toLocaleString('ar-SA')} ر.س
                  </Text>
                </View>

                <View style={styles.metaDivider} />

                <View style={styles.metaItem}>
                  <StarFilled size={13} />
                  <Text style={styles.metaValue}>{item.meta.rating}</Text>
                </View>

                <View style={styles.metaDivider} />

                <View style={styles.metaItem}>
                  <PeopleIcon size={13} />
                  <Text style={styles.metaValue}>{item.meta.capacity}</Text>
                </View>

                <View style={styles.metaDivider} />

                <View style={styles.metaItem}>
                  <CalendarIcon size={13} />
                  <Text style={styles.metaValue}>{item.meta.date}</Text>
                </View>
              </View>
            </TouchableOpacity>
          </View>
        )}
      />

      {/* ── Undo toast ── */}
      {removedItem && (
        <Animated.View style={[styles.toast, { opacity: toastOpacity }]} pointerEvents="box-none">
          <Image source={removedItem.img} style={styles.toastThumb} />
          <Text style={styles.toastTxt} numberOfLines={2}>
            تم الحذف من "{album.title}"
          </Text>
          <TouchableOpacity onPress={undoRemove} style={styles.undoBtn}>
            <Text style={styles.undoTxt}>إلغاء</Text>
          </TouchableOpacity>
        </Animated.View>
      )}
    </View>
  );
};

// ─── Styles ───────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.surface },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerBtn: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  headerCenter: { flex: 1, alignItems: 'center' },
  headerTitle: {
    fontSize: fontSizes.lg,
    fontFamily: 'Tajawal_800ExtraBold',
    color: colors.textPrimary,
    textAlign: 'center',
  },
  headerSub: {
    fontSize: fontSizes.xs,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: 1,
  },

  listContent: { padding: spacing.lg, gap: spacing.lg },

  card: {
    backgroundColor: colors.white,
    borderRadius: radii.lg,
    overflow: 'hidden',
    ...shadow.card,
  },
  imageWrap: { position: 'relative' },
  placeImg: { width: '100%', height: 230 },
  heartBtn: {
    position: 'absolute',
    top: spacing.md,
    left: spacing.md,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.92)',
    alignItems: 'center',
    justifyContent: 'center',
    ...shadow.card,
  },
  dots: {
    position: 'absolute',
    bottom: spacing.sm,
    alignSelf: 'center',
    flexDirection: 'row',
    gap: 4,
  },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: 'rgba(255,255,255,0.45)' },
  dotActive: { width: 18, height: 6, borderRadius: 3, backgroundColor: colors.white },

  cardBody: { padding: spacing.md },
  placeName: {
    fontSize: fontSizes.lg,
    fontFamily: 'Tajawal_800ExtraBold',
    color: colors.textPrimary,
    textAlign: 'right',
    marginBottom: spacing.sm,
    lineHeight: 24,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    flexWrap: 'wrap',
    gap: 0,
  },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  metaValue: { fontSize: fontSizes.sm, color: colors.textSecondary, textAlign: 'right' },
  metaDivider: {
    width: 1,
    height: 12,
    backgroundColor: colors.border,
    marginHorizontal: spacing.sm,
  },

  toast: {
    position: 'absolute',
    bottom: 28,
    left: spacing.lg,
    right: spacing.lg,
    backgroundColor: colors.white,
    borderRadius: radii.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    ...shadow.card,
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  toastThumb: { width: 42, height: 42, borderRadius: radii.sm },
  toastTxt: {
    flex: 1,
    fontSize: fontSizes.sm,
    color: colors.textPrimary,
    textAlign: 'right',
    fontFamily: 'Tajawal_500Medium',
  },
  undoBtn: { paddingHorizontal: spacing.sm },
  undoTxt: { color: colors.primary, fontFamily: 'Tajawal_700Bold', fontSize: fontSizes.sm, textAlign: 'center' },
});
