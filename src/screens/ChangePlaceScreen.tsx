import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, TextInput,
  ScrollView, Dimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path, Circle, Rect } from 'react-native-svg';
import { colors, radii, spacing, fontSizes, shadow } from '../theme';
import type { RootStackScreenProps } from '../navigation/types';

const { width: SW, height: SH } = Dimensions.get('window');

// ── Data ───────────────────────────────────────────────────────────────────

interface SavedAddr { id: string; label: string; address: string; type: 'home' | 'work' | 'other' }

const MOCK_RESULTS = [
  'الرياض , شارع عبد الله , السعودية',
  'الرياض , شارع عبد الله , السعودية',
  'الرياض , شارع عبد الله , السعودية',
  'الرياض , شارع عبد الله , السعودية',
  'الرياض , شارع عبد الله , السعودية',
];

const SAVED_ADDRESSES: SavedAddr[] = [
  { id: '1', label: 'عنوان البيت', address: 'تجريبي', type: 'home' },
  { id: '2', label: 'عنوان العمل', address: 'تجريبي', type: 'work' },
  { id: '3', label: 'عنوان العمل', address: 'تجريبي', type: 'other' },
];

const PLACE_TYPES = [
  { id: 'villa',  label: 'منزل / فيلا' },
  { id: 'apt',    label: 'شقة' },
  { id: 'office', label: 'مكتب' },
  { id: 'hotel',  label: 'فندق' },
  { id: 'garden', label: 'حديقة' },
  { id: 'other',  label: 'أخرى' },
];

// ── SVG Icons ──────────────────────────────────────────────────────────────

const SearchSvg = ({ color = colors.textMuted, size = 20 }: { color?: string; size?: number }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.35-4.35"
      stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const PinFilledSvg = ({ color = colors.primary, size = 20 }: { color?: string; size?: number }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" fill={color} />
    <Circle cx="12" cy="9" r="2.5" fill="#fff" />
  </Svg>
);

const PinOutlineSvg = ({ color = colors.textMuted, size = 20 }: { color?: string; size?: number }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"
      stroke={color} strokeWidth={1.8} fill="none" />
    <Circle cx="12" cy="9" r="2" stroke={color} strokeWidth={1.5} fill="none" />
  </Svg>
);

const XSvg = ({ color = colors.textMuted, size = 14 }: { color?: string; size?: number }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M18 6 6 18M6 6l12 12" stroke={color} strokeWidth={2.5} strokeLinecap="round" />
  </Svg>
);

const BackChevSvg = () => (
  <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
    <Path d="M9 18l6-6-6-6" stroke={colors.textPrimary} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const MapRouteSvg = ({ color = colors.primary }: { color?: string }) => (
  <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
    <Path d="M3 11l19-9-9 19-2-8-8-2z" stroke={color} strokeWidth={2} strokeLinejoin="round" />
  </Svg>
);

const CurrentLocSvg = () => (
  <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
    <Circle cx="12" cy="12" r="3" fill={colors.primary} />
    <Circle cx="12" cy="12" r="7" stroke={colors.primary} strokeWidth={1.8} fill="none" />
    <Path d="M12 2v3M12 19v3M2 12h3M19 12h3" stroke={colors.primary} strokeWidth={1.8} strokeLinecap="round" />
  </Svg>
);

const CheckSvg = () => (
  <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
    <Path d="M20 6L9 17l-5-5" stroke={colors.primary} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const PencilSvg = ({ color = colors.textMuted }: { color?: string }) => (
  <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
    <Path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"
      stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"
      stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const TrashSvg = () => (
  <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
    <Path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" stroke={colors.destructive} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M10 11v6M14 11v6" stroke={colors.destructive} strokeWidth={2} strokeLinecap="round" />
  </Svg>
);

const EditPenSvg = () => (
  <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
    <Path d="M12 20h9M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"
      stroke={colors.white} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

// Address type icons (outline with primary color)
const HomeAddrSvg = () => (
  <Svg width={26} height={26} viewBox="0 0 24 24" fill="none">
    <Path d="M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9.5z"
      stroke={colors.primary} strokeWidth={1.8} fill="none" />
    <Path d="M9 21V12h6v9" stroke={colors.primary} strokeWidth={1.8} strokeLinecap="round" />
    <Rect x="15" y="3" width="8" height="8" rx="4" fill={colors.primary} />
    <Path d="M19 5.5v3M17.5 7h3" stroke="#fff" strokeWidth={1.5} strokeLinecap="round" />
  </Svg>
);

const WorkAddrSvg = () => (
  <Svg width={26} height={26} viewBox="0 0 24 24" fill="none">
    <Rect x="3" y="7" width="12" height="14" rx="1" stroke={colors.primary} strokeWidth={1.8} fill="none" />
    <Path d="M6 11h6M6 14h6M6 17h4" stroke={colors.primary} strokeWidth={1.5} strokeLinecap="round" />
    <Rect x="15" y="3" width="8" height="8" rx="4" fill={colors.primary} />
    <Path d="M17 7h4M19 5v4" stroke="#fff" strokeWidth={1.5} strokeLinecap="round" />
  </Svg>
);

const OtherAddrSvg = () => (
  <Svg width={26} height={26} viewBox="0 0 24 24" fill="none">
    <Rect x="4" y="3" width="14" height="18" rx="2" stroke={colors.primary} strokeWidth={1.8} fill="none" />
    <Path d="M8 8h8M8 12h8M8 16h5" stroke={colors.primary} strokeWidth={1.5} strokeLinecap="round" />
    <Rect x="15" y="1" width="8" height="8" rx="4" fill={colors.primary} />
    <Path d="M17 5h4M19 3v4" stroke="#fff" strokeWidth={1.5} strokeLinecap="round" />
  </Svg>
);

// Place type icons
const VillaSvg = ({ active }: { active: boolean }) => {
  const c = active ? colors.primary : colors.textMuted;
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
      <Path d="M2 10L12 3l10 7v11H2V10z" stroke={c} strokeWidth={1.8} fill="none" />
      <Path d="M9 21V14h6v7" stroke={c} strokeWidth={1.8} />
    </Svg>
  );
};

const AptSvg = ({ active }: { active: boolean }) => {
  const c = active ? colors.primary : colors.textMuted;
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
      <Rect x="3" y="3" width="18" height="18" rx="1" stroke={c} strokeWidth={1.8} fill="none" />
      <Path d="M3 9h18M3 15h18M9 3v18M15 3v18" stroke={c} strokeWidth={1.3} />
    </Svg>
  );
};

const OfficeSvg = ({ active }: { active: boolean }) => {
  const c = active ? colors.primary : colors.textMuted;
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
      <Rect x="3" y="2" width="13" height="20" rx="1" stroke={c} strokeWidth={1.8} fill="none" />
      <Path d="M7 7h6M7 11h6M7 15h4" stroke={c} strokeWidth={1.5} strokeLinecap="round" />
      <Path d="M16 8h5v14h-5" stroke={c} strokeWidth={1.8} />
    </Svg>
  );
};

const HotelSvg = ({ active }: { active: boolean }) => {
  const c = active ? colors.primary : colors.textMuted;
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
      <Rect x="3" y="5" width="18" height="16" rx="1" stroke={c} strokeWidth={1.8} fill="none" />
      <Path d="M7 21V5M17 21V5M3 13h18" stroke={c} strokeWidth={1.4} />
      <Rect x="7" y="8" width="4" height="4" rx="1" stroke={c} strokeWidth={1.3} fill="none" />
      <Rect x="13" y="8" width="4" height="4" rx="1" stroke={c} strokeWidth={1.3} fill="none" />
    </Svg>
  );
};

const GardenSvg = ({ active }: { active: boolean }) => {
  const c = active ? colors.primary : colors.textMuted;
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
      <Path d="M5 20h14M5 20v-5M19 20v-5M4 15h16M9 15v-4h6v4"
        stroke={c} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M12 11c-2 0-3.5-1.5-3.5-3.5S12 4 12 4s3.5 1.5 3.5 3.5S14 11 12 11z"
        stroke={c} strokeWidth={1.5} fill="none" />
    </Svg>
  );
};

const OtherTypeSvg = ({ active }: { active: boolean }) => {
  const c = active ? colors.primary : colors.textMuted;
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
      <Path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"
        stroke={c} strokeWidth={1.8} fill="none" />
      <Circle cx="12" cy="9" r="2" stroke={c} strokeWidth={1.5} fill="none" />
    </Svg>
  );
};

const PlaceTypeIcon = ({ id, active }: { id: string; active: boolean }) => {
  switch (id) {
    case 'villa':  return <VillaSvg active={active} />;
    case 'apt':    return <AptSvg active={active} />;
    case 'office': return <OfficeSvg active={active} />;
    case 'hotel':  return <HotelSvg active={active} />;
    case 'garden': return <GardenSvg active={active} />;
    default:       return <OtherTypeSvg active={active} />;
  }
};

// ── Map Placeholder ────────────────────────────────────────────────────────

const MapBg = ({ height, showPin }: { height: number; showPin?: boolean }) => (
  <View style={{ height, overflow: 'hidden', backgroundColor: '#E8E2D5' }}>
    <Svg width={SW} height={height}>
      {/* Roads horizontal */}
      <Path d={`M0,${height * 0.22} H${SW}`} stroke="#C8BCA8" strokeWidth={16} />
      <Path d={`M0,${height * 0.48} H${SW}`} stroke="#C8BCA8" strokeWidth={24} />
      <Path d={`M0,${height * 0.72} H${SW}`} stroke="#C8BCA8" strokeWidth={16} />
      {/* Roads vertical */}
      <Path d={`M${SW * 0.18},0 V${height}`} stroke="#C8BCA8" strokeWidth={14} />
      <Path d={`M${SW * 0.48},0 V${height}`} stroke="#C8BCA8" strokeWidth={24} />
      <Path d={`M${SW * 0.76},0 V${height}`} stroke="#C8BCA8" strokeWidth={14} />
      {/* Blocks */}
      <Rect x={4}            y={4}              width={SW*0.18-8}  height={height*0.18} fill="#DDD6C5" rx={4} />
      <Rect x={SW*0.2}       y={4}              width={SW*0.26}    height={height*0.18} fill="#F0EAE0" rx={4} />
      <Rect x={SW*0.5}       y={4}              width={SW*0.24}    height={height*0.18} fill="#DDD6C5" rx={4} />
      <Rect x={SW*0.78}      y={4}              width={SW*0.22}    height={height*0.18} fill="#F0EAE0" rx={4} />
      <Rect x={4}            y={height*0.25}    width={SW*0.18-8}  height={height*0.2}  fill="#F0EAE0" rx={4} />
      <Rect x={SW*0.2}       y={height*0.25}    width={SW*0.26}    height={height*0.2}  fill="#DDD6C5" rx={4} />
      <Rect x={SW*0.5}       y={height*0.25}    width={SW*0.24}    height={height*0.2}  fill="#F5F0E8" rx={4} />
      <Rect x={SW*0.78}      y={height*0.25}    width={SW*0.22}    height={height*0.2}  fill="#DDD6C5" rx={4} />
      <Rect x={4}            y={height*0.51}    width={SW*0.18-8}  height={height*0.18} fill="#DDD6C5" rx={4} />
      <Rect x={SW*0.2}       y={height*0.51}    width={SW*0.26}    height={height*0.18} fill="#F5F0E8" rx={4} />
      <Rect x={SW*0.5}       y={height*0.51}    width={SW*0.24}    height={height*0.18} fill="#DDD6C5" rx={4} />
      <Rect x={SW*0.78}      y={height*0.51}    width={SW*0.22}    height={height*0.18} fill="#F0EAE0" rx={4} />
      <Rect x={4}            y={height*0.75}    width={SW*0.18-8}  height={height*0.23} fill="#F0EAE0" rx={4} />
      <Rect x={SW*0.2}       y={height*0.75}    width={SW*0.26}    height={height*0.23} fill="#DDD6C5" rx={4} />
      <Rect x={SW*0.5}       y={height*0.75}    width={SW*0.24}    height={height*0.23} fill="#F5F0E8" rx={4} />
    </Svg>
    {showPin && (
      <View pointerEvents="none" style={{
        position: 'absolute', top: '50%', left: '50%',
        marginLeft: -14, marginTop: -38, alignItems: 'center',
      }}>
        <View style={{ width: 28, height: 28, borderRadius: 14, backgroundColor: colors.primary, borderWidth: 3, borderColor: colors.white }} />
        <View style={{ width: 3, height: 12, backgroundColor: colors.primary }} />
      </View>
    )}
  </View>
);

// ── Screen ─────────────────────────────────────────────────────────────────

export const ChangePlaceScreen: React.FC<RootStackScreenProps<'ChangePlace'>> = ({ navigation, route }) => {
  const insets = useSafeAreaInsets();
  const isVenue = !((route.params as Record<string, unknown> | undefined)?.mode === 'delivery');

  const [viewMode, setViewMode] = useState<'sheet' | 'map' | 'type' | 'detail'>('sheet');
  const [query, setQuery] = useState('');
  const [selectedResult, setSelectedResult] = useState<string | null>(null);
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [notes, setNotes] = useState('');
  const [selectedAddr, setSelectedAddr] = useState<SavedAddr | null>(null);

  const showResults = query.trim().length > 0;

  // ── SHEET VIEW ────────────────────────────────────────────────────────────
  if (viewMode === 'sheet') {
    return (
      <View style={styles.root}>
        <View style={[styles.card, { paddingTop: Math.max(insets.top, 24) }]}>
          <View style={styles.handle} />

          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={styles.sheetContent}
          >
            {/* Title */}
            <View style={styles.titleRow}>
              <Text style={styles.title}>
                {isVenue ? 'مكان الضيافة ب ؟' : 'توصيل الى ؟'}
              </Text>
              {!isVenue && <View style={styles.titleIcon}><MapRouteSvg /></View>}
            </View>
            {!isVenue && <Text style={styles.subtitle}>أدخل موقعك للتوصيل</Text>}

            {/* Search bar */}
            <View style={styles.searchBar}>
              {/* RTL: first child = rightmost = search icon */}
              <View style={styles.searchIconWrap}><SearchSvg /></View>
              <TextInput
                value={query}
                onChangeText={setQuery}
                placeholder={isVenue ? 'أدخل اسم المكان' : 'ابحث عن عنوان'}
                placeholderTextColor={colors.textMuted}
                style={styles.searchInput}
                textAlign="right"
              />
              {showResults && (
                <TouchableOpacity onPress={() => setQuery('')} style={styles.clearBtn} hitSlop={8}>
                  <XSvg />
                </TouchableOpacity>
              )}
              {!isVenue && <View style={styles.searchDivider} />}
              {!isVenue && (
                <TouchableOpacity style={styles.mapIconBtn} onPress={() => setViewMode('map')} hitSlop={8}>
                  <MapRouteSvg />
                </TouchableOpacity>
              )}
            </View>

            {/* Results or default content */}
            {showResults ? (
              MOCK_RESULTS.map((r, i) => (
                <TouchableOpacity
                  key={i}
                  style={[styles.resultRow, i === MOCK_RESULTS.length - 1 && { borderBottomWidth: 0 }]}
                  onPress={() => {
                    setSelectedResult(r);
                    if (isVenue) { navigation.goBack(); }
                    else { setViewMode('map'); }
                  }}
                >
                  {/* RTL: text right, pin circle left */}
                  <Text style={styles.resultTxt} numberOfLines={1}>{r}</Text>
                  <View style={styles.pinCircle}><PinOutlineSvg size={16} /></View>
                </TouchableOpacity>
              ))
            ) : (
              <>
                {!isVenue && (
                  <TouchableOpacity style={styles.currentRow} onPress={() => setViewMode('map')}>
                    {/* RTL: X circle right, text left */}
                    <View style={styles.deleteCircle}><XSvg color={colors.primary} size={12} /></View>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.rowTitle}>عنوانك الحالي</Text>
                      <Text style={styles.rowSub} numberOfLines={1}>موقع المكان مثال السعودية ...</Text>
                    </View>
                  </TouchableOpacity>
                )}
                {!isVenue && (
                  <>
                    <View style={styles.savedHead}>
                      {/* RTL: title right, add button left */}
                      <Text style={styles.sectionLabel}>العناوين المحفوظة</Text>
                      <TouchableOpacity hitSlop={8}>
                        <Text style={styles.addNew}>+ عنوان جديد</Text>
                      </TouchableOpacity>
                    </View>
                    {SAVED_ADDRESSES.map((a) => (
                      <TouchableOpacity
                        key={a.id}
                        style={styles.savedRow}
                        onPress={() => { setSelectedAddr(a); setViewMode('detail'); }}
                      >
                        {/* RTL: icon right, text left */}
                        <View style={styles.savedIconWrap}>
                          {a.type === 'home' ? <HomeAddrSvg /> : a.type === 'work' ? <WorkAddrSvg /> : <OtherAddrSvg />}
                        </View>
                        <View style={{ flex: 1 }}>
                          <Text style={styles.rowTitle}>{a.label}</Text>
                          <Text style={styles.rowSub} numberOfLines={1}>{a.address}</Text>
                        </View>
                      </TouchableOpacity>
                    ))}
                  </>
                )}
              </>
            )}
          </ScrollView>

          {/* Fixed footer */}
          <View style={[styles.sheetFooter, { paddingBottom: Math.max(insets.bottom, spacing.lg) }]}>
            <TouchableOpacity
              style={styles.locBtn}
              onPress={() => isVenue ? navigation.goBack() : setViewMode('map')}
            >
              {/* RTL: text right, icon left */}
              <Text style={styles.locBtnTxt}>استخدام موقعي الحالي</Text>
              <CurrentLocSvg />
            </TouchableOpacity>
            {isVenue && (
              <TouchableOpacity style={styles.cta} onPress={() => navigation.goBack()}>
                <Text style={styles.ctaTxt}>حفظ</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </View>
    );
  }

  // ── DETAIL VIEW ──────────────────────────────────────────────────────────
  if (viewMode === 'detail' && selectedAddr) {
    return (
      <View style={[styles.root, { backgroundColor: colors.white }]}>
        <View style={{ flex: 1, paddingTop: insets.top }}>
          <TouchableOpacity style={styles.backLink} onPress={() => setViewMode('sheet')} hitSlop={8}>
            <Text style={styles.backLinkTxt}>رجوع  ›</Text>
          </TouchableOpacity>

          <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
            <MapBg height={220} />
            <View style={styles.detailContent}>
              <View style={styles.addrCard}>
                {/* RTL: text right, icon left */}
                <View style={{ flex: 1 }}>
                  <Text style={styles.addrCity}>{selectedAddr.label}</Text>
                  <Text style={styles.addrFull} numberOfLines={2}>{selectedAddr.address}</Text>
                </View>
                <View style={styles.addrIconWrap}><PinOutlineSvg color={colors.textMuted} /></View>
              </View>

              <View style={styles.notesWrap}>
                {/* RTL: input right, pencil left */}
                <TextInput
                  value={notes}
                  onChangeText={setNotes}
                  placeholder="لوريم ايبسوم دولور سيت أميت، كونسيكتيتور أديبيسيسينغ إليت، سيدى دو إيوسم."
                  placeholderTextColor={colors.textMuted}
                  style={styles.notesInput}
                  multiline
                  textAlign="right"
                  textAlignVertical="top"
                />
                <View style={styles.pencilWrap}><PencilSvg /></View>
              </View>
            </View>
          </ScrollView>
        </View>

        <View style={[styles.detailFooter, { paddingBottom: Math.max(insets.bottom, spacing.lg) }]}>
          {/* RTL: edit button right (flex:1), trash left */}
          <TouchableOpacity style={styles.editBtn} onPress={() => setViewMode('map')}>
            <EditPenSvg />
            <Text style={styles.editBtnTxt}>تعديل</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.trashBtn} hitSlop={8}>
            <TrashSvg />
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  // ── MAP VIEW ─────────────────────────────────────────────────────────────
  if (viewMode === 'map') {
    return (
      <View style={{ flex: 1 }}>
        <MapBg height={SH} showPin={!showResults} />

        {/* Floating search bar */}
        <View style={[styles.mapOverlay, { top: insets.top + spacing.sm }]}>
          <View style={styles.mapSearchRow}>
            {/* RTL: back button rightmost */}
            <TouchableOpacity style={styles.backCircle} onPress={() => setViewMode('sheet')} hitSlop={8}>
              <BackChevSvg />
            </TouchableOpacity>
            <View style={styles.mapSearchBox}>
              {/* RTL: search icon right, input middle, X left */}
              <View style={styles.searchIconWrap}><SearchSvg size={18} /></View>
              <TextInput
                value={query}
                onChangeText={setQuery}
                placeholder="ابحث"
                placeholderTextColor={colors.textMuted}
                style={styles.mapSearchInput}
                textAlign="right"
              />
              {showResults && (
                <TouchableOpacity onPress={() => setQuery('')} style={styles.clearBtn} hitSlop={8}>
                  <XSvg size={12} />
                </TouchableOpacity>
              )}
            </View>
          </View>

          {/* Floating results dropdown */}
          {showResults && (
            <View style={styles.mapDropdown}>
              {MOCK_RESULTS.map((r, i) => (
                <TouchableOpacity
                  key={i}
                  style={[styles.mapResultRow, i > 0 && styles.mapResultBorder]}
                  onPress={() => { setSelectedResult(r); setQuery(''); }}
                >
                  {/* RTL: text right, pin left */}
                  <Text style={styles.resultTxt} numberOfLines={1}>{r}</Text>
                  <View style={styles.pinCircle}><PinOutlineSvg size={16} /></View>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        {/* "تعديل البين" floating chip */}
        {!showResults && (
          <View style={styles.editPinFloat}>
            <TouchableOpacity style={styles.editPinChip}>
              {/* RTL: text right, pin left */}
              <Text style={styles.editPinTxt}>تعديل البين</Text>
              <PinFilledSvg size={16} />
            </TouchableOpacity>
          </View>
        )}

        {/* Bottom card */}
        <View style={[styles.mapBottomCard, { paddingBottom: Math.max(insets.bottom, spacing.lg) }]}>
          <View style={styles.addrCard}>
            <View style={{ flex: 1 }}>
              <Text style={styles.addrCity}>الرياض</Text>
              <Text style={styles.addrFull} numberOfLines={2}>
                {selectedResult ?? 'الرياض , شارع عبد الله , السعودية , لوريم ايبسوم دولوروم'}
              </Text>
            </View>
            <View style={styles.addrIconWrap}><PinOutlineSvg color={colors.textMuted} /></View>
          </View>
          <TouchableOpacity style={styles.cta} onPress={() => setViewMode('type')}>
            <Text style={styles.ctaTxt}>متابعة</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  // ── TYPE VIEW ────────────────────────────────────────────────────────────
  return (
    <View style={{ flex: 1 }}>
      <View style={StyleSheet.absoluteFill}>
        <MapBg height={SH} />
        <View style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(0,0,0,0.22)' }]} />
      </View>

      {/* Floating search bar */}
      <View style={[styles.mapOverlay, { top: insets.top + spacing.sm }]}>
        <View style={styles.mapSearchRow}>
          <TouchableOpacity style={styles.backCircle} onPress={() => setViewMode('map')} hitSlop={8}>
            <BackChevSvg />
          </TouchableOpacity>
          <View style={styles.mapSearchBox}>
            <View style={styles.searchIconWrap}><SearchSvg size={18} /></View>
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="ابحث"
              placeholderTextColor={colors.textMuted}
              style={styles.mapSearchInput}
              textAlign="right"
            />
          </View>
        </View>
      </View>

      {/* "تعديل البين" chip */}
      <View style={styles.editPinFloat}>
        <TouchableOpacity style={styles.editPinChip} onPress={() => setViewMode('map')}>
          <Text style={styles.editPinTxt}>تعديل البين</Text>
          <PinFilledSvg size={16} />
        </TouchableOpacity>
      </View>

      {/* Bottom type panel */}
      <View style={[styles.typePanel, { paddingBottom: Math.max(insets.bottom, spacing.lg) }]}>
        <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
          <View style={styles.addrCard}>
            <View style={{ flex: 1 }}>
              <Text style={styles.addrCity}>الرياض</Text>
              <Text style={styles.addrFull} numberOfLines={2}>
                {selectedResult ?? 'الرياض , شارع عبد الله , السعودية , لوريم ايبسوم دولوروم'}
              </Text>
            </View>
            <View style={styles.addrIconWrap}><PinOutlineSvg color={colors.textMuted} /></View>
          </View>

          <Text style={styles.sectionLabel}>نوع المكان</Text>

          {PLACE_TYPES.map((pt) => (
            <TouchableOpacity
              key={pt.id}
              style={styles.typeRow}
              onPress={() => setSelectedType(selectedType === pt.id ? null : pt.id)}
            >
              {/* RTL: label right, icon left, checkmark far-left */}
              <Text style={[styles.typeLabel, selectedType === pt.id && { color: colors.primary, fontFamily: 'Tajawal_700Bold' }]}>
                {pt.label}
              </Text>
              <View style={styles.typeIconWrap}>
                <PlaceTypeIcon id={pt.id} active={selectedType === pt.id} />
              </View>
              {selectedType === pt.id && <View style={styles.checkWrap}><CheckSvg /></View>}
            </TouchableOpacity>
          ))}

          {selectedType && (
            <View style={styles.notesWrap}>
              <TextInput
                value={notes}
                onChangeText={setNotes}
                placeholder="أذكر ملاحظة للتوصيل مثلا رقم الطابق"
                placeholderTextColor={colors.textMuted}
                style={styles.notesInput}
                multiline
                textAlign="right"
                textAlignVertical="top"
              />
              <View style={styles.pencilWrap}><PencilSvg /></View>
            </View>
          )}
        </ScrollView>

        <TouchableOpacity style={styles.cta} onPress={() => navigation.goBack()}>
          <Text style={styles.ctaTxt}>{selectedType ? 'تأكيد و حفظ العنوان' : 'حفظ العنوان'}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

// ── Styles ─────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#CFC9C1' },

  card: {
    flex: 1,
    backgroundColor: colors.white,
    borderTopLeftRadius: radii.xxl,
    borderTopRightRadius: radii.xxl,
    marginTop: SH * 0.2,
    overflow: 'hidden',
    ...shadow.card,
  },
  handle: {
    width: 40, height: 4, borderRadius: 2,
    backgroundColor: '#D1D1D6',
    alignSelf: 'center',
    marginTop: spacing.sm,
    marginBottom: spacing.sm,
  },
  sheetContent: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.lg,
  },

  // Title
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: spacing.sm,
    marginBottom: spacing.xs,
    marginTop: spacing.sm,
  },
  titleIcon: {},
  title: { fontSize: fontSizes.xxl, fontFamily: 'Tajawal_800ExtraBold', color: colors.textPrimary, textAlign: 'right' },
  subtitle: { fontSize: fontSizes.sm, color: colors.textSecondary, textAlign: 'right', marginBottom: spacing.md },

  // Search bar
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.md,
    backgroundColor: colors.white,
    height: 50,
    marginBottom: spacing.md,
    marginTop: spacing.sm,
    paddingHorizontal: spacing.sm,
  },
  searchIconWrap: { paddingHorizontal: spacing.xs, flexShrink: 0 },
  searchInput: { flex: 1, fontSize: fontSizes.md, color: colors.textPrimary, paddingVertical: 0, paddingHorizontal: spacing.xs, textAlign: 'right' },
  clearBtn: { width: 28, height: 28, alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  searchDivider: { width: 1, height: 28, backgroundColor: colors.border, marginHorizontal: spacing.xs, flexShrink: 0 },
  mapIconBtn: { width: 44, height: '100%' as any, alignItems: 'center', justifyContent: 'center', flexShrink: 0 },

  // Result rows
  resultRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  resultTxt: { flex: 1, fontSize: fontSizes.sm, color: colors.textPrimary, textAlign: 'right' },
  pinCircle: { width: 36, height: 36, borderRadius: 18, backgroundColor: colors.surface, alignItems: 'center', justifyContent: 'center', flexShrink: 0 },

  // Current address / delivery
  currentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
    marginBottom: spacing.md,
  },
  deleteCircle: { width: 32, height: 32, borderRadius: 16, borderWidth: 1.5, borderColor: colors.border, alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  rowTitle: { fontSize: fontSizes.md, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary, textAlign: 'right' },
  rowSub: { fontSize: fontSizes.sm, color: colors.textSecondary, textAlign: 'right', marginTop: 2 },

  // Saved addresses
  savedHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: spacing.sm },
  sectionLabel: { fontSize: fontSizes.lg, fontFamily: 'Tajawal_800ExtraBold', color: colors.textPrimary, textAlign: 'right', marginBottom: spacing.md, marginTop: spacing.sm },
  addNew: { color: colors.primary, fontFamily: 'Tajawal_700Bold', fontSize: fontSizes.sm },
  savedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  savedIconWrap: { width: 44, height: 44, borderRadius: radii.md, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center', flexShrink: 0 },

  // Footer
  sheetFooter: { paddingHorizontal: spacing.lg, paddingTop: spacing.md, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.border },
  locBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.sm, backgroundColor: colors.surface, borderRadius: radii.pill, paddingVertical: spacing.md, marginBottom: spacing.md },
  locBtnTxt: { color: colors.textPrimary, fontFamily: 'Tajawal_700Bold', fontSize: fontSizes.md, textAlign: 'center' },
  cta: { backgroundColor: colors.primary, borderRadius: radii.pill, paddingVertical: 14, alignItems: 'center', marginTop: spacing.sm },
  ctaTxt: { color: colors.white, fontFamily: 'Tajawal_800ExtraBold', fontSize: fontSizes.lg },

  // Detail view
  backLink: { alignSelf: 'flex-start', paddingHorizontal: spacing.lg, paddingVertical: spacing.sm },
  backLinkTxt: { fontSize: fontSizes.md, fontFamily: 'Tajawal_700Bold', color: colors.primary },
  detailContent: { padding: spacing.lg },
  addrCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.md,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  addrIconWrap: { width: 40, height: 40, borderRadius: 10, backgroundColor: colors.surface, alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  addrCity: { fontSize: fontSizes.md, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary, textAlign: 'right' },
  addrFull: { fontSize: fontSizes.sm, color: colors.textSecondary, textAlign: 'right', marginTop: 2 },
  notesWrap: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.sm, borderWidth: 1, borderColor: colors.border, borderRadius: radii.md, padding: spacing.md, marginBottom: spacing.md, minHeight: 80 },
  pencilWrap: { paddingTop: 2, flexShrink: 0 },
  notesInput: { flex: 1, fontSize: fontSizes.sm, color: colors.textPrimary, paddingVertical: 0, minHeight: 60, textAlign: 'right' },
  detailFooter: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: spacing.lg, paddingTop: spacing.md, gap: spacing.md, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.border },
  editBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.sm, backgroundColor: colors.primary, borderRadius: radii.pill, paddingVertical: 14 },
  editBtnTxt: { color: colors.white, fontFamily: 'Tajawal_800ExtraBold', fontSize: fontSizes.lg },
  trashBtn: { width: 52, height: 52, borderRadius: 26, borderWidth: 1.5, borderColor: colors.destructive, alignItems: 'center', justifyContent: 'center', flexShrink: 0 },

  // Map overlay
  mapOverlay: { position: 'absolute', left: 0, right: 0, zIndex: 10 },
  mapSearchRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, paddingHorizontal: spacing.md },
  backCircle: { width: 44, height: 44, borderRadius: 22, backgroundColor: colors.white, alignItems: 'center', justifyContent: 'center', flexShrink: 0, ...shadow.card },
  mapSearchBox: { flex: 1, flexDirection: 'row', alignItems: 'center', backgroundColor: colors.white, borderRadius: radii.md, paddingHorizontal: spacing.sm, height: 48, ...shadow.card },
  mapSearchInput: { flex: 1, fontSize: fontSizes.md, color: colors.textPrimary, paddingVertical: 0, paddingHorizontal: spacing.xs, textAlign: 'right' },
  mapDropdown: { marginHorizontal: spacing.md, marginTop: spacing.xs, backgroundColor: colors.white, borderRadius: radii.md, overflow: 'hidden', ...shadow.card },
  mapResultRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingHorizontal: spacing.md, paddingVertical: spacing.md },
  mapResultBorder: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.border },

  // Edit pin chip
  editPinFloat: { position: 'absolute', right: spacing.lg, bottom: 200, zIndex: 5 },
  editPinChip: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs, backgroundColor: colors.white, borderRadius: radii.pill, paddingHorizontal: spacing.md, paddingVertical: spacing.sm, ...shadow.card },
  editPinTxt: { fontSize: fontSizes.sm, fontFamily: 'Tajawal_700Bold', color: colors.primary, textAlign: 'center' },

  // Map bottom card
  mapBottomCard: { position: 'absolute', left: 0, right: 0, bottom: 0, backgroundColor: colors.white, borderTopLeftRadius: radii.xl, borderTopRightRadius: radii.xl, paddingHorizontal: spacing.lg, paddingTop: spacing.lg, ...shadow.card },

  // Type panel
  typePanel: { position: 'absolute', left: 0, right: 0, bottom: 0, backgroundColor: colors.white, borderTopLeftRadius: radii.xl, borderTopRightRadius: radii.xl, paddingHorizontal: spacing.lg, paddingTop: spacing.lg, maxHeight: SH * 0.75, ...shadow.card },
  typeRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: spacing.md, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.border, gap: spacing.md },
  typeLabel: { flex: 1, fontSize: fontSizes.md, color: colors.textPrimary, textAlign: 'right' },
  typeIconWrap: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  checkWrap: { flexShrink: 0 },
});
