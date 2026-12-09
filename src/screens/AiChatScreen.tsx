import React, { useState, useRef, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  FlatList,
  StyleSheet,
  Dimensions,
  Animated,
  KeyboardAvoidingView,
  Platform,
  Image,
  StatusBar,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path, Line, Circle } from 'react-native-svg';
import { colors, spacing, fontSizes, radii, shadow } from '../theme';
import { AI_SUGGESTIONS } from '../data/mock';
import type { RootStackScreenProps } from '../navigation/types';

const { width: SW } = Dimensions.get('window');
const PANEL_WIDTH = SW * 0.85;

// ─── SVG Icons ────────────────────────────────────────────────────────────

const ChatHistoryIcon = ({ size = 24, color = colors.primary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path
      d="M4 4h13a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H7l-4 4V6a2 2 0 0 1 2-2z"
      stroke={color}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Line x1="8" y1="9.5" x2="15" y2="9.5" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    <Line x1="8" y1="13" x2="12.5" y2="13" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
  </Svg>
);

const SendIcon = ({ size = 18, color = '#fff' }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <Path
      d="M22 2L11 13M22 2L15 22L11 13L2 9L22 2z"
      stroke={color}
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

const FilterIcon = ({ size = 22, color = '#1A1A1A' }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Line x1="3" y1="6" x2="21" y2="6" stroke={color} strokeWidth="2" strokeLinecap="round" />
    <Line x1="3" y1="12" x2="21" y2="12" stroke={color} strokeWidth="2" strokeLinecap="round" />
    <Line x1="3" y1="18" x2="21" y2="18" stroke={color} strokeWidth="2" strokeLinecap="round" />
    <Circle cx="16" cy="12" r="3" fill="white" />
    <Circle cx="16" cy="12" r="2" fill={color} />
  </Svg>
);

// ─── Static Data ──────────────────────────────────────────────────────────

const HISTORY_ITEMS = [
  'حديث لخدمة ضيوفنا',
  'تواصل لخدمة أفضل',
  'حديث ضمن تجربة الضيافة',
  'محادثة لخدمة الضيف',
  'حديث ضمن رحلة الضيافة',
  'جلسة دعم وتجربة ضيف',
];

const VENUE_CARDS = [
  {
    id: '1',
    name: 'مكان متعدد الاستخدامات للأعر...',
    capacity: '10-20',
    rating: '4.5',
    image: require('../../assets/showcase-illustration.png') as number,
  },
  {
    id: '2',
    name: 'قاعة أنيقة للمناسبات الخاصة وسط...',
    capacity: '10-20',
    rating: '4.5',
    image: require('../../assets/showcase-illustration.png') as number,
  },
];

type Message = { id: string; role: 'user' | 'ai'; text: string; hasResults?: boolean };

// ─── Screen ───────────────────────────────────────────────────────────────

export const AiChatScreen: React.FC<RootStackScreenProps<'AiChat'>> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [historyOpen, setHistoryOpen] = useState(false);
  const [activeHistIdx, setActiveHistIdx] = useState(0);
  const panelAnim = useRef(new Animated.Value(0)).current;
  const listRef = useRef<FlatList<Message>>(null);

  const panelTranslateX = panelAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [PANEL_WIDTH, 0],
  });

  const overlayOpacity = panelAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 0.4],
  });

  const openHistory = useCallback(() => {
    setHistoryOpen(true);
    Animated.timing(panelAnim, { toValue: 1, duration: 280, useNativeDriver: true }).start();
  }, [panelAnim]);

  const closeHistory = useCallback(() => {
    Animated.timing(panelAnim, { toValue: 0, duration: 240, useNativeDriver: true }).start(() =>
      setHistoryOpen(false),
    );
  }, [panelAnim]);

  const handleSend = useCallback(() => {
    const trimmed = input.trim();
    if (!trimmed) return;
    const userMsg: Message = { id: Date.now().toString(), role: 'user', text: trimmed };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setTimeout(() => {
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'ai',
        text: 'تمام. هذه أماكن متوفرة في هذا التاريخ وتناسب عدد الضيوف:',
        hasResults: true,
      };
      setMessages(prev => [...prev, aiMsg]);
      setTimeout(() => listRef.current?.scrollToEnd({ animated: true }), 100);
    }, 800);
  }, [input]);

  const handleChip = useCallback((chip: string) => setInput(chip), []);

  const isEmpty = messages.length === 0;
  const hasInput = input.trim().length > 0;

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.white} />

      {/* ── Drag handle ── */}
      <View style={styles.dragHandle} />

      {/* ── Header ──
          RTL row: first child → visual RIGHT, last child → visual LEFT */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.headerBtn} hitSlop={10}>
          <FilterIcon size={22} />
        </TouchableOpacity>

        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>{'المساعد الالي ✦'}</Text>
        </View>

        <TouchableOpacity style={styles.headerBtn} onPress={openHistory} hitSlop={10}>
          <ChatHistoryIcon size={24} color={colors.primary} />
        </TouchableOpacity>
      </View>

      {/* ── Body + Input ── */}
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={insets.top + 56}
      >
        {/* Messages or Empty greeting */}
        {isEmpty ? (
          <View style={styles.flex}>
            <View style={styles.emptyBody}>
              <Text style={styles.greetName}>مرحبا, محمد</Text>
              <Text style={styles.greetSub}>كيف يمكنني مساعدتك اليوم ؟</Text>
            </View>
          </View>
        ) : (
          <FlatList
            ref={listRef}
            data={messages}
            keyExtractor={m => m.id}
            contentContainerStyle={styles.msgList}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) =>
              item.role === 'user' ? (
                /* User bubble — aligned to RTL start (visual RIGHT) */
                <View style={styles.userBubbleWrap}>
                  <View style={styles.userBubble}>
                    <Text style={styles.userBubbleText}>{item.text}</Text>
                  </View>
                </View>
              ) : (
                /* AI bubble — text only, aligned to RTL end (visual LEFT) */
                <View>
                  <View style={styles.aiBubbleWrap}>
                    <View style={styles.aiBubble}>
                      <Text style={styles.aiBubbleText}>{item.text}</Text>
                    </View>
                  </View>
                  {item.hasResults && (
                    <View style={styles.resultsCard}>
                      <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.venueScroll}
                      >
                        {VENUE_CARDS.map(card => (
                          <TouchableOpacity
                            key={card.id}
                            style={styles.venueCard}
                            onPress={() => navigation.navigate('ProductDetail', { id: card.id })}
                            activeOpacity={0.85}
                          >
                            <Image source={card.image} style={styles.venueImg} resizeMode="cover" />
                            <Text style={styles.venueName} numberOfLines={2}>{card.name}</Text>
                            <View style={styles.venueMeta}>
                              <Text style={styles.venueMetaTxt}>{card.capacity + ' ضيف'}</Text>
                              <Text style={styles.venueMetaDot}> · </Text>
                              <Text style={styles.venueMetaTxt}>{card.rating + ' ★'}</Text>
                            </View>
                          </TouchableOpacity>
                        ))}
                      </ScrollView>
                      <TouchableOpacity style={styles.browseAllBtn}>
                        <Text style={styles.browseAllTxt}>تصفح الكل ( 100 نتيجة )</Text>
                      </TouchableOpacity>
                    </View>
                  )}
                </View>
              )
            }
          />
        )}

        {/* Suggestion chips — visible only in empty state */}
        {isEmpty && (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.chips}
            style={styles.chipsRow}
          >
            {AI_SUGGESTIONS.map((chip, i) => (
              <TouchableOpacity
                key={i}
                style={styles.chip}
                onPress={() => handleChip(chip)}
                activeOpacity={0.8}
              >
                <Text style={styles.chipText}>{chip}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        )}

        {/* Input bar
            RTL row: TextInput (first → visual RIGHT), SendBtn (last → visual LEFT) */}
        <View style={[styles.inputArea, { paddingBottom: Math.max(insets.bottom, 8) + 4 }]}>
          <View style={[styles.inputContainer, hasInput && styles.inputContainerActive]}>
            <TextInput
              style={styles.textInput}
              value={input}
              onChangeText={setInput}
              placeholder="أكتب طلب"
              placeholderTextColor={colors.textMuted}
              multiline
              textAlign="right"
              returnKeyType="send"
              onSubmitEditing={handleSend}
            />
            <TouchableOpacity style={styles.sendBtn} onPress={handleSend} activeOpacity={0.85}>
              <SendIcon size={18} color={colors.white} />
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>

      {/* ── History Panel ── */}
      {historyOpen && (
        <View style={StyleSheet.absoluteFill}>
          {/* Dim overlay */}
          <Animated.View
            style={[StyleSheet.absoluteFill, styles.overlay, { opacity: overlayOpacity }]}
          />
          <TouchableOpacity
            style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: SW - PANEL_WIDTH }}
            onPress={closeHistory}
            activeOpacity={1}
          />

          {/* Slide-in panel (from visual RIGHT) */}
          <Animated.View
            style={[styles.panel, { transform: [{ translateX: panelTranslateX }] }]}
          >
            {/* Panel header
                RTL row: close "›" (first → visual RIGHT), title (center), spacer (last → visual LEFT) */}
            <View style={[styles.panelHeader, { paddingTop: insets.top + 18 }]}>
              <TouchableOpacity onPress={closeHistory} hitSlop={12} style={styles.panelCloseBtn}>
                <Text style={styles.panelCloseText}>›</Text>
              </TouchableOpacity>

              <View style={styles.panelTitleRow}>
                {/* RTL row: icon (first → RIGHT), text (last → LEFT) */}
                <ChatHistoryIcon size={20} color={colors.primary} />
                <Text style={styles.panelTitle}>المحادثات السابقة</Text>
              </View>

              <View style={styles.panelSpacer} />
            </View>

            {/* History list */}
            <ScrollView
              contentContainerStyle={styles.histList}
              showsVerticalScrollIndicator={false}
            >
              {HISTORY_ITEMS.map((item, i) => (
                <TouchableOpacity
                  key={i}
                  style={[styles.histItem, i === activeHistIdx && styles.histItemActive]}
                  onPress={() => {
                    setActiveHistIdx(i);
                    closeHistory();
                  }}
                  activeOpacity={0.7}
                >
                  <Text
                    style={[styles.histItemText, i === activeHistIdx && styles.histItemTextActive]}
                  >
                    {item}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </Animated.View>
        </View>
      )}
    </View>
  );
};

// ─── Styles ───────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.white },
  flex: { flex: 1 },

  dragHandle: {
    width: 40,
    height: 4,
    backgroundColor: '#D1C9C4',
    borderRadius: 2,
    alignSelf: 'center',
    marginTop: 8,
    marginBottom: 2,
  },

  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm + 2,
    backgroundColor: colors.white,
  },
  headerBtn: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  headerCenter: { flex: 1, alignItems: 'center' },
  headerTitle: {
    fontSize: fontSizes.lg,
    fontFamily: 'Tajawal_700Bold',
    color: colors.textPrimary,
    textAlign: 'center',
  },

  // Empty state
  emptyBody: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: spacing.xxl * 2,
  },
  greetName: {
    fontSize: 32,
    fontFamily: 'Tajawal_800ExtraBold',
    color: colors.primary,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  greetSub: {
    fontSize: fontSizes.md,
    color: colors.textSecondary,
    textAlign: 'center',
  },

  // Suggestion chips
  chipsRow: { maxHeight: 52, marginBottom: spacing.sm },
  chips: {
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
    alignItems: 'center',
  },
  chip: {
    backgroundColor: colors.white,
    paddingVertical: spacing.sm + 2,
    paddingHorizontal: spacing.md + 2,
    borderRadius: radii.pill,
    ...shadow.card,
  },
  chipText: { fontSize: fontSizes.sm, color: colors.textPrimary, textAlign: 'right' },

  // Messages list
  msgList: { padding: spacing.md, paddingBottom: spacing.sm },

  userBubbleWrap: { alignItems: 'flex-start', marginBottom: spacing.md },
  userBubble: {
    backgroundColor: colors.bubbleUser,
    borderRadius: radii.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 2,
    maxWidth: '80%',
  },
  userBubbleText: { fontSize: fontSizes.md, color: colors.textPrimary, textAlign: 'right' },

  aiBubbleWrap: { alignItems: 'flex-end', marginBottom: spacing.md },
  aiBubble: {
    backgroundColor: colors.white,
    borderRadius: radii.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 2,
    maxWidth: '88%',
    alignSelf: 'flex-start',
    ...shadow.card,
  },
  aiBubbleText: {
    fontSize: fontSizes.md,
    color: colors.textPrimary,
    textAlign: 'right',
    marginBottom: spacing.sm,
  },

  // Venue results card — separate full-width block below AI bubble
  resultsCard: {
    backgroundColor: colors.white,
    borderRadius: radii.lg,
    marginBottom: spacing.md,
    paddingTop: spacing.sm,
    overflow: 'hidden',
    ...shadow.card,
  },
  venueScroll: { gap: spacing.sm, paddingBottom: spacing.xs },
  venueCard: {
    width: 130,
    backgroundColor: colors.white,
    borderRadius: radii.md,
    overflow: 'hidden',
    ...shadow.card,
  },
  venueImg: { width: '100%', height: 90 },
  venueName: {
    fontSize: fontSizes.sm,
    fontFamily: 'Tajawal_700Bold',
    color: colors.textPrimary,
    textAlign: 'right',
    paddingHorizontal: spacing.sm,
    paddingTop: spacing.xs + 2,
    paddingBottom: spacing.xs,
  },
  venueMeta: {
    flexDirection: 'row',
    paddingHorizontal: spacing.sm,
    paddingBottom: spacing.sm,
    alignItems: 'center',
  },
  venueMetaTxt: { fontSize: fontSizes.xs, color: colors.textSecondary, textAlign: 'right' },
  venueMetaDot: { fontSize: fontSizes.xs, color: colors.textSecondary, marginHorizontal: 1 },
  browseAllBtn: { alignItems: 'center', paddingVertical: spacing.sm },
  browseAllTxt: {
    fontSize: fontSizes.md,
    fontFamily: 'Tajawal_700Bold',
    color: colors.primary,
    textAlign: 'center',
  },

  // Input area
  inputArea: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
    backgroundColor: colors.white,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.pill,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.sm,
    minHeight: 52,
  },
  inputContainerActive: {
    borderWidth: 0,
    borderRadius: radii.lg,
    paddingVertical: spacing.md,
    ...shadow.card,
  },
  textInput: {
    flex: 1,
    fontSize: fontSizes.md,
    color: colors.textPrimary,
    textAlign: 'right',
    maxHeight: 110,
    paddingHorizontal: spacing.sm,
  },
  sendBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Overlay
  overlay: { backgroundColor: 'rgba(0,0,0,1)' },

  // History panel
  panel: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    width: PANEL_WIDTH,
    backgroundColor: colors.white,
    borderTopLeftRadius: radii.xl,
    borderBottomLeftRadius: radii.xl,
    shadowColor: '#000',
    shadowOffset: { width: -3, height: 0 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 8,
  },
  panelHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
  },
  panelCloseBtn: { width: 32, height: 36, alignItems: 'center', justifyContent: 'center' },
  panelCloseText: {
    fontSize: 28,
    fontFamily: 'Tajawal_700Bold',
    color: colors.primary,
    lineHeight: 30,
  },
  panelTitleRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  panelTitle: {
    fontSize: fontSizes.lg,
    fontFamily: 'Tajawal_800ExtraBold',
    color: colors.textPrimary,
    textAlign: 'center',
  },
  panelSpacer: { width: 32 },

  // History list
  histList: { paddingHorizontal: spacing.lg, paddingTop: spacing.sm },
  histItem: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
    borderRadius: radii.sm,
    marginBottom: spacing.xs,
  },
  histItemActive: { backgroundColor: colors.primarySoft },
  histItemText: {
    fontSize: fontSizes.md,
    fontFamily: 'Tajawal_500Medium',
    color: colors.textPrimary,
    textAlign: 'right',
  },
  histItemTextActive: { color: colors.primary, fontFamily: 'Tajawal_700Bold' },
});
