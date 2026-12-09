import React, { useState } from 'react';
import {
  View,
  Text,
  SectionList,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path, Circle, Rect } from 'react-native-svg';
import { colors, radii, spacing, fontSizes, shadow } from '../theme';

// ─── SVG Icons ────────────────────────────────────────────────────────────

const BellIcon = ({ size = 22, color = colors.primary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path
      d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"
      stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
    />
    <Path d="M13.73 21a2 2 0 0 1-3.46 0" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const BoxIcon = ({ size = 22, color = colors.primary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"
      stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M3.27 6.96L12 12.01l8.73-5.05M12 22.08V12" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const CheckCircleIcon = ({ size = 22, color = colors.success }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Circle cx="12" cy="12" r="10" stroke={color} strokeWidth="1.8" />
    <Path d="M9 12l2 2 4-4" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const ScooterIcon = ({ size = 22, color = colors.primary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Circle cx="5.5" cy="17.5" r="2.5" stroke={color} strokeWidth="1.8" />
    <Circle cx="18.5" cy="17.5" r="2.5" stroke={color} strokeWidth="1.8" />
    <Path d="M15 17.5H9.5M15 17.5l-2-5H8M15 17.5l1-3.5h2.5M8 12.5l-2.5 5M8 12.5H6L5 10h5l1 2" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const StarIcon = ({ size = 22, color = colors.star }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <Path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </Svg>
);

const ICON_MAP: Record<string, React.ReactNode> = {
  bell: <BellIcon />,
  box: <BoxIcon />,
  check: <CheckCircleIcon />,
  scooter: <ScooterIcon />,
  star: <StarIcon />,
};

// ─── Data ─────────────────────────────────────────────────────────────────

type NotifItem = {
  id: string;
  title: string;
  body: string;
  time: string;
  icon: 'bell' | 'box' | 'check' | 'scooter' | 'star';
  unread: boolean;
};

const ALL_SECTIONS: { title: string; data: NotifItem[] }[] = [
  {
    title: 'اليوم',
    data: [
      {
        id: 'n1',
        title: 'تم تأكيد حجزك بنجاح',
        body: 'تم تأكيد حجز قاعة الضيافة ليوم الخميس القادم، يمكنك مراجعة التفاصيل',
        time: '10:00 ص',
        icon: 'check',
        unread: true,
      },
      {
        id: 'n2',
        title: 'طلبك في الطريق إليك',
        body: 'طلبك رقم #1023 في الطريق، سيصل خلال 30 دقيقة',
        time: '9:30 ص',
        icon: 'scooter',
        unread: true,
      },
    ],
  },
  {
    title: 'أمس',
    data: [
      {
        id: 'n3',
        title: 'تم استلام طلبك',
        body: 'تم استلام طلبك رقم #1022 وجاري التجهيز',
        time: '10:00 ص',
        icon: 'box',
        unread: false,
      },
      {
        id: 'n4',
        title: 'قيّم تجربتك',
        body: 'كيف كانت تجربتك مع خدمة الضيافة؟ شاركنا رأيك',
        time: '10:00 ص',
        icon: 'star',
        unread: false,
      },
    ],
  },
  {
    title: '25 يوم',
    data: [
      {
        id: 'n5',
        title: 'تم شحن طلبك',
        body: 'طلبك رقم #1020 في الطريق إليك',
        time: '10:00 ص',
        icon: 'box',
        unread: false,
      },
      {
        id: 'n6',
        title: 'تذكير بموعد المناسبة',
        body: 'مناسبتك القادمة بعد 3 أيام، تأكد من جميع الترتيبات',
        time: '10:00 ص',
        icon: 'bell',
        unread: false,
      },
    ],
  },
  {
    title: '12 يناير 2025',
    data: [
      {
        id: 'n7',
        title: 'عرض خاص لك',
        body: 'استفد من عرض الضيافة الخاص، خصم 20% على باقات المجالس',
        time: '10:00 ص',
        icon: 'bell',
        unread: false,
      },
    ],
  },
];

// ─── Screen ───────────────────────────────────────────────────────────────

export const NotificationsScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const [unreadOnly, setUnreadOnly] = useState(false);

  const sections = unreadOnly
    ? ALL_SECTIONS.map(s => ({ ...s, data: s.data.filter(d => d.unread) })).filter(s => s.data.length > 0)
    : ALL_SECTIONS;

  const unreadCount = ALL_SECTIONS.reduce((acc, s) => acc + s.data.filter(d => d.unread).length, 0);

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      {/* ── Header ── */}
      <View style={styles.header}>
        {/* RTL row: Title RIGHT, pill LEFT */}
        <View style={styles.headerLeft}>
          <TouchableOpacity
            style={[styles.filterPill, unreadOnly && styles.filterPillActive]}
            onPress={() => setUnreadOnly(v => !v)}
            activeOpacity={0.8}
          >
            {unreadOnly && (
              <View style={styles.pillDot} />
            )}
            <Text style={[styles.filterPillTxt, unreadOnly && styles.filterPillTxtActive]}>
              غير المقروءة
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.headerRight}>
          <Text style={styles.headerTitle}>الاشعارات</Text>
          {unreadCount > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeTxt}>{unreadCount}</Text>
            </View>
          )}
        </View>
      </View>

      <SectionList
        sections={sections}
        keyExtractor={it => it.id}
        contentContainerStyle={styles.listContent}
        stickySectionHeadersEnabled={false}
        showsVerticalScrollIndicator={false}
        renderSectionHeader={({ section }) => (
          <Text style={styles.sectionLabel}>{section.title}</Text>
        )}
        renderItem={({ item }) => (
          <TouchableOpacity style={[styles.row, item.unread && styles.rowUnread]} activeOpacity={0.75}>
            {/* RTL: unread dot (visual right), content (center), icon (visual left) */}
            {/* Unread dot — rightmost */}
            <View style={styles.dotCol}>
              {item.unread && <View style={styles.unreadDot} />}
            </View>

            {/* Text content */}
            <View style={styles.content}>
              <View style={styles.titleRow}>
                <Text style={styles.time}>{item.time}</Text>
                <Text style={styles.itemTitle} numberOfLines={1}>{item.title}</Text>
              </View>
              <Text style={styles.body} numberOfLines={2}>{item.body}</Text>
            </View>

            {/* Icon circle — leftmost */}
            <View style={[styles.iconWrap, item.unread && styles.iconWrapUnread]}>
              {ICON_MAP[item.icon]}
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

// ─── Styles ───────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.surface },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md + 2,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  headerLeft: {},
  headerTitle: {
    fontSize: fontSizes.xl,
    fontFamily: 'Tajawal_800ExtraBold',
    color: colors.textPrimary,
    textAlign: 'right',
  },
  badge: {
    backgroundColor: colors.primary,
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 5,
  },
  badgeTxt: { color: colors.white, fontSize: 11, fontFamily: 'Tajawal_700Bold' },

  filterPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.pill,
    paddingVertical: 6,
    paddingHorizontal: spacing.md,
  },
  filterPillActive: {
    backgroundColor: colors.primarySoft,
    borderColor: colors.primary,
  },
  pillDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: colors.primary,
  },
  filterPillTxt: {
    fontSize: fontSizes.sm,
    color: colors.textSecondary,
    fontFamily: 'Tajawal_700Bold',
  },
  filterPillTxtActive: { color: colors.primary, fontFamily: 'Tajawal_700Bold' },

  listContent: {
    paddingHorizontal: spacing.lg,
    paddingBottom: 100,
    paddingTop: spacing.xs,
  },

  sectionLabel: {
    textAlign: 'right',
    fontSize: fontSizes.sm,
    fontFamily: 'Tajawal_700Bold',
    color: colors.textMuted,
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: colors.white,
    borderRadius: radii.lg,
    padding: spacing.md,
    marginBottom: spacing.sm,
    gap: spacing.sm,
    ...shadow.card,
  },
  rowUnread: {
    backgroundColor: colors.white,
    borderLeftWidth: 0,
  },

  dotCol: { width: 10, alignItems: 'center', paddingTop: 6 },
  unreadDot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: colors.primary,
  },

  iconWrap: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  iconWrapUnread: { backgroundColor: colors.primarySoft },

  content: { flex: 1 },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 3,
  },
  itemTitle: {
    fontSize: fontSizes.md,
    fontFamily: 'Tajawal_700Bold',
    color: colors.textPrimary,
    textAlign: 'right',
    flex: 1,
  },
  time: {
    fontSize: fontSizes.xs,
    color: colors.textMuted,
    marginLeft: spacing.xs,
    flexShrink: 0,
  },
  body: {
    fontSize: fontSizes.sm,
    color: colors.textSecondary,
    textAlign: 'right',
    lineHeight: 19,
  },
});
