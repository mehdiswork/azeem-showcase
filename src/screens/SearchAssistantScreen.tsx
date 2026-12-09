import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, TextInput,
  ScrollView, Image, ImageSourcePropType,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path, Circle, Rect } from 'react-native-svg';
import { colors, radii, spacing, fontSizes, shadow } from '../theme';
import { CATEGORIES, SAUDI_CITIES } from '../data/mock';
import type { RootStackScreenProps } from '../navigation/types';

const SUGGESTIONS = ['حفلة عرس', 'ليلة خطوبة', 'عشاء عمل', 'حفل تخرج'];
const AR_MONTHS = [
  'يناير','فبراير','مارس','أبريل','مايو','يونيو',
  'يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر',
];

// -- SVG Icons --------------------------------------------------------------

const CloseSvg = () => (
  <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
    <Path d="M18 6 6 18M6 6l12 12" stroke={colors.destructive} strokeWidth={2.5} strokeLinecap="round" />
  </Svg>
);

const SearchSvg = ({ color = colors.textMuted }: { color?: string }) => (
  <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
    <Path
      d="M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.35-4.35"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

const NavSvg = () => (
  <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
    <Path
      d="M3 11l19-9-9 19-2-8-8-2z"
      stroke={colors.textMuted}
      strokeWidth={1.8}
      strokeLinejoin="round"
    />
  </Svg>
);

const HistorySvg = () => (
  <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
    <Path
      d="M17 7L7 17M7 7h10v10"
      stroke={colors.textMuted}
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

const CalendarSvg = ({ color = colors.textMuted }: { color?: string }) => (
  <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
    <Rect x="3" y="4" width="18" height="18" rx="2" stroke={color} strokeWidth={1.8} />
    <Path d="M16 2v4M8 2v4M3 10h18" stroke={color} strokeWidth={1.8} strokeLinecap="round" />
  </Svg>
);

const PinCircleSvg = ({ color = colors.textMuted }: { color?: string }) => (
  <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
    <Circle cx="12" cy="12" r="9" stroke={color} strokeWidth={1.8} />
    <Path
      d="M12 7c-1.66 0-3 1.34-3 3 0 2.25 3 6 3 6s3-3.75 3-6c0-1.66-1.34-3-3-3z"
      fill={color}
    />
    <Circle cx="12" cy="10" r="1" fill={colors.white} />
  </Svg>
);

// -- Screen -----------------------------------------------------------------

export const SearchAssistantScreen: React.FC<RootStackScreenProps<'SearchAssistant'>> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState('');
  const [selectedOcc, setSelectedOcc] = useState<string | null>(null);
  const [selectedCat, setSelectedCat] = useState<string | null>(null);
  const [expanded, setExpanded] = useState<'what' | 'when' | 'where'>('what');
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedCity, setSelectedCity] = useState<string | null>(null);
  const [cityQuery, setCityQuery] = useState('');

  const today = new Date();
  const months = [
    { year: today.getFullYear(), month: today.getMonth() },
    { year: today.getMonth() === 11 ? today.getFullYear() + 1 : today.getFullYear(), month: (today.getMonth() + 1) % 12 },
  ];

  const isPast = (y: number, m: number, d: number) =>
    new Date(y, m, d) < new Date(today.getFullYear(), today.getMonth(), today.getDate());

  const dateKey = (y: number, m: number, d: number) => `${y}-${m}-${d}`;

  const filteredCities = SAUDI_CITIES.filter(c => !cityQuery || c.includes(cityQuery));

  const whatLabel = selectedOcc ?? (selectedCat ? CATEGORIES.find(c => c.id === selectedCat)?.label : null) ?? 'ماذا تريد؟';
  const whenLabel = selectedDate ?? 'متى تريد؟';
  const whereLabel = selectedCity ?? 'أين تريد؟';

  const doSearch = () => {
    navigation.navigate('SearchResults', selectedCat ? { category: selectedCat } : undefined);
  };

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>

      {/* -- CLOSE BUTTON -- */}
      <View style={styles.closeRow}>
        <TouchableOpacity style={styles.closeBtn} onPress={() => navigation.goBack()}>
          <CloseSvg />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: spacing.lg, paddingBottom: 100 }}
      >

        {/* -- WHAT SECTION -- */}
        {expanded === 'what' ? (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>ما هي مناسبتك؟</Text>

            {/* Search input */}
            <View style={styles.searchRow}>
              <SearchSvg />
              <TextInput
                value={query}
                onChangeText={setQuery}
                placeholder="ابحث هنا"
                placeholderTextColor={colors.textMuted}
                style={styles.textInput}
                textAlign="right"
              />
            </View>

            {/* Suggestions */}
            {SUGGESTIONS.map((s, i) => (
              <TouchableOpacity
                key={i}
                style={styles.occRow}
                onPress={() => { setSelectedOcc(s); setExpanded('when'); }}
              >
                <Text style={styles.occLabel}>{s}</Text>
                <View style={styles.occIconWrap}>
                  {i === 0 ? <NavSvg /> : <HistorySvg />}
                </View>
              </TouchableOpacity>
            ))}

            {/* Categories sub-section */}
            <View style={styles.divider} />
            <Text style={styles.subHead}>التصنيفات</Text>

            {CATEGORIES.filter(c => c.id === 'venues' || c.id === 'sweet_salty').map(cat => {
              const src: ImageSourcePropType =
                typeof cat.image === 'number' ? cat.image : { uri: cat.image };
              return (
                <TouchableOpacity
                  key={cat.id}
                  style={styles.catRow}
                  onPress={() => { setSelectedCat(cat.id); setExpanded('when'); }}
                >
                  <Text style={styles.catRowLabel}>{cat.label}</Text>
                  <Image source={src} style={styles.catThumb} resizeMode="cover" />
                </TouchableOpacity>
              );
            })}
          </View>
        ) : (
          /* Collapsed what card */
          <TouchableOpacity
            style={styles.collapsedCard}
            onPress={() => setExpanded('what')}
            activeOpacity={0.8}
          >
            <Text style={styles.collapsedValue}>{whatLabel}</Text>
            <Text style={styles.collapsedLabel}>ماذا</Text>
          </TouchableOpacity>
        )}

        {/* -- WHEN SECTION -- */}
        {expanded === 'when' ? (
          <View style={[styles.card, { marginTop: spacing.md }]}>
            <Text style={styles.cardTitle}>متى؟</Text>

            {months.map(({ year, month }, mi) => {
              const daysInMonth = new Date(year, month + 1, 0).getDate();
              const firstDay = new Date(year, month, 1).getDay();
              const rows: (number | null)[][] = [];
              let row: (number | null)[] = Array(7).fill(null);
              for (let d = 1; d <= daysInMonth; d++) {
                // Place each day by its column (0=Sun..6=Sat ? RTL show 7 cols)
                const col = (new Date(year, month, d).getDay()) % 7;
                row[col] = d;
                if (col === 6 || d === daysInMonth) {
                  rows.push([...row]);
                  row = Array(7).fill(null);
                }
              }
              return (
                <View key={mi}>
                  <Text style={styles.monthTitle}>{AR_MONTHS[month]} {year}</Text>
                  {rows.map((r, ri) => (
                    <View key={ri} style={styles.calRow}>
                      {[...r].reverse().map((d, ci) => {
                        if (!d) return <View key={ci} style={styles.calCell} />;
                        const key = dateKey(year, month, d);
                        const past = isPast(year, month, d);
                        const sel = selectedDate === key;
                        return (
                          <TouchableOpacity
                            key={ci}
                            style={[styles.calCell, sel && styles.calCellSel]}
                            onPress={() => !past && setSelectedDate(sel ? null : key)}
                            disabled={past}
                          >
                            <Text style={[
                              styles.calDay,
                              past && styles.calDayPast,
                              sel && styles.calDaySel,
                            ]}>
                              {String(d).padStart(2, '0')}
                            </Text>
                          </TouchableOpacity>
                        );
                      })}
                    </View>
                  ))}
                  {mi === 0 && <View style={styles.calDivider} />}
                </View>
              );
            })}
          </View>
        ) : (
          /* Collapsed when card */
          <TouchableOpacity
            style={[styles.collapsedCard, { marginTop: spacing.md }]}
            onPress={() => setExpanded('when')}
            activeOpacity={0.8}
          >
            <View style={styles.collapsedLeft}>
              <CalendarSvg />
              <Text style={styles.collapsedValue}>{whenLabel}</Text>
            </View>
            <Text style={styles.collapsedLabel}>متى؟</Text>
          </TouchableOpacity>
        )}

        {/* -- WHERE SECTION -- */}
        {expanded === 'where' ? (
          <View style={[styles.card, { marginTop: spacing.md }]}>
            <Text style={styles.cardTitle}>أين؟</Text>

            <View style={styles.searchRow}>
              <SearchSvg />
              <TextInput
                value={cityQuery}
                onChangeText={setCityQuery}
                placeholder="ابحث عن مدينة"
                placeholderTextColor={colors.textMuted}
                style={styles.textInput}
                textAlign="right"
              />
            </View>

            {filteredCities.map(city => (
              <TouchableOpacity
                key={city}
                style={styles.cityRow}
                onPress={() => setSelectedCity(city)}
              >
                <Text style={[
                  styles.cityLabel,
                  selectedCity === city && { color: colors.primary, fontFamily: 'Tajawal_800ExtraBold' },
                ]}>
                  {city}
                </Text>
                <View style={styles.pinIconWrap}>
                  <PinCircleSvg color={colors.textMuted} />
                </View>
              </TouchableOpacity>
            ))}
          </View>
        ) : (
          /* Collapsed where card */
          <TouchableOpacity
            style={[styles.collapsedCard, { marginTop: spacing.md }]}
            onPress={() => setExpanded('where')}
            activeOpacity={0.8}
          >
            <View style={styles.collapsedLeft}>
              <PinCircleSvg />
              <Text style={styles.collapsedValue}>{whereLabel}</Text>
            </View>
            <Text style={styles.collapsedLabel}>أين</Text>
          </TouchableOpacity>
        )}

      </ScrollView>

      {/* -- BOTTOM BAR -- */}
      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, spacing.md) }]}>
        <TouchableOpacity onPress={() => {
          setSelectedOcc(null);
          setSelectedCat(null);
          setSelectedDate(null);
          setSelectedCity(null);
          setExpanded('what');
        }}>
          <Text style={styles.cancelLink}>إعادة تعيين</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.searchBtn} onPress={doSearch} activeOpacity={0.85}>
          <SearchSvg color={colors.white} />
          <Text style={styles.searchBtnTxt}>  بحث</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

// -- Styles ------------------------------------------------------------------

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F2F2F7' },

  closeRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadow.card,
  },

  // Cards
  card: {
    backgroundColor: colors.white,
    borderRadius: radii.xl,
    padding: spacing.lg,
    ...shadow.card,
  },
  cardTitle: {
    fontSize: fontSizes.lg,
    fontFamily: 'Tajawal_800ExtraBold',
    color: colors.textPrimary,
    textAlign: 'right',
    marginBottom: spacing.md,
  },

  // Collapsed card (one-line)
  collapsedCard: {
    backgroundColor: colors.white,
    borderRadius: radii.xl,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    ...shadow.card,
  },
  collapsedLabel: {
    fontSize: fontSizes.sm,
    color: colors.textMuted,
    fontFamily: 'Tajawal_500Medium',
    textAlign: 'right',
  },
  collapsedValue: {
    fontSize: fontSizes.md,
    color: colors.textPrimary,
    fontFamily: 'Tajawal_700Bold',
    textAlign: 'right',
  },
  collapsedLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },

  // Search input row
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    paddingHorizontal: spacing.md,
    height: 44,
    marginBottom: spacing.md,
    gap: spacing.sm,
  },
  textInput: {
    flex: 1,
    fontSize: fontSizes.md,
    color: colors.textPrimary,
    padding: 0,
    textAlign: 'right',
  },

  // Suggestions
  occRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm + 2,
  },
  occLabel: {
    fontSize: fontSizes.md,
    color: colors.textPrimary,
    textAlign: 'right',
    flex: 1,
  },
  occIconWrap: {
    width: 34,
    height: 34,
    borderRadius: radii.sm,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: spacing.sm,
  },

  // Divider + sub-header
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.md,
  },
  subHead: {
    fontSize: fontSizes.sm,
    color: colors.textMuted,
    textAlign: 'right',
    marginBottom: spacing.sm,
  },

  // Category rows inside "what"
  catRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
  },
  catRowLabel: {
    fontSize: fontSizes.md,
    color: colors.textPrimary,
    fontFamily: 'Tajawal_700Bold',
    flex: 1,
    textAlign: 'right',
    marginLeft: spacing.sm,
  },
  catThumb: {
    width: 44,
    height: 44,
    borderRadius: radii.sm,
    overflow: 'hidden',
  },

  // Calendar
  monthTitle: {
    fontSize: fontSizes.md,
    fontFamily: 'Tajawal_800ExtraBold',
    color: colors.textPrimary,
    textAlign: 'right',
    marginBottom: spacing.sm,
  },
  calRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  calCell: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 6,
    borderRadius: radii.sm,
  },
  calCellSel: {
    backgroundColor: colors.primary,
  },
  calDay: {
    fontSize: fontSizes.sm,
    color: colors.textPrimary,
    fontFamily: 'Tajawal_500Medium',
  },
  calDayPast: {
    textDecorationLine: 'line-through',
    color: colors.textMuted,
  },
  calDaySel: {
    color: colors.white,
    fontFamily: 'Tajawal_700Bold',
  },
  calDivider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.lg,
  },

  // City rows
  cityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  cityLabel: {
    fontSize: fontSizes.md,
    color: colors.textPrimary,
    flex: 1,
    textAlign: 'right',
  },
  pinIconWrap: {
    width: 34,
    height: 34,
    borderRadius: radii.sm,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: spacing.sm,
  },

  // Footer
  footer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  cancelLink: {
    fontSize: fontSizes.sm,
    color: colors.textPrimary,
    fontFamily: 'Tajawal_700Bold',
    textDecorationLine: 'underline',
  },
  searchBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xxl,
    borderRadius: radii.pill,
  },
  searchBtnTxt: {
    color: colors.white,
    fontFamily: 'Tajawal_800ExtraBold',
    fontSize: fontSizes.md,
  },
});
