import { DEMO_IMAGE_URI } from '../data/demoImage';
import React, { useState } from 'react';
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity, TextInput, Image,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path, Circle, Rect } from 'react-native-svg';
import { colors, radii, spacing, fontSizes, shadow } from '../theme';
import { PROVIDERS } from '../data/mock';
import type { RootStackScreenProps } from '../navigation/types';

// ─── SVG ICONS ─────────────────────────────────────────────

const BackChevSvg = ({ size = 22, color = colors.textPrimary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M9 18l6-6-6-6" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const HeadphonesSvg = ({ size = 20, color = colors.textSecondary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M3 18v-6a9 9 0 0 1 18 0v6" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
    <Path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"
      stroke={color} strokeWidth="1.8" strokeLinecap="round" />
  </Svg>
);

const GoldBadgeSvg = ({ size = 16 }: { size?: number }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M12 2l2.4 5.4L20 8.9l-4 4.2.94 5.9L12 16.4l-4.94 2.6.94-5.9-4-4.2 5.6-1.5z"
      fill="#E0A800" stroke="#E0A800" strokeWidth="0.5" />
    <Path d="M9 12l2 2 4-4" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const CookingPotSvg = ({ size = 20, color = colors.accent }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M4 9h16M5 9v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9M2 9h20M9 5v4M12 3v6M15 5v4"
      stroke={color} strokeWidth="1.6" strokeLinecap="round" />
  </Svg>
);

const ScooterSvg = ({ size = 20, color = colors.primary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M19 17H5a3 3 0 0 1 0-6h1l2-5h6l2 5h1a3 3 0 0 1 2 5.2"
      stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    <Circle cx="7" cy="17" r="2" stroke={color} strokeWidth="1.6" />
    <Circle cx="17" cy="17" r="2" stroke={color} strokeWidth="1.6" />
  </Svg>
);

const CheckCircleSvg = ({ size = 20, color = colors.white }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M20 6L9 17l-5-5" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const CalendarSvg = ({ size = 14, color = colors.textSecondary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M8 2v4M16 2v4M3 8h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"
      stroke={color} strokeWidth="1.6" strokeLinecap="round" />
  </Svg>
);

const PinSvg = ({ size = 14, color = colors.textSecondary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" stroke={color} strokeWidth="1.6" />
    <Circle cx="12" cy="10" r="3" stroke={color} strokeWidth="1.6" />
  </Svg>
);

const PhoneSvg = ({ size = 18, color = colors.primary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.27h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.71 2.81a2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 6 6l.96-1a2 2 0 0 1 2.11-.45c.91.35 1.85.58 2.81.71a2 2 0 0 1 1.72 2.03z"
      stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const ExpandSvg = ({ size = 16, color = colors.textSecondary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const ClockSvg = ({ size = 14, color = colors.textSecondary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Circle cx="12" cy="12" r="10" stroke={color} strokeWidth="1.6" />
    <Path d="M12 6v6l4 2" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
  </Svg>
);

const EditSvg = ({ size = 14, color = colors.textSecondary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"
      stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const PencilSvg = ({ size = 14, color = colors.textMuted }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"
      stroke={color} strokeWidth="1.6" strokeLinecap="round" />
    <Path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"
      stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const CartSvg = ({ size = 18, color = colors.destructive }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M3 6h18M16 10a4 4 0 0 1-8 0" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const ChevRightSvg = ({ size = 16, color = colors.textMuted }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M9 18l6-6-6-6" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const MinusSvg = ({ size = 14, color = colors.textPrimary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M5 12h14" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
  </Svg>
);

const PlusSvg = ({ size = 14, color = colors.white }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M12 5v14M5 12h14" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
  </Svg>
);

// ─── PROGRESS STEPS ────────────────────────────────────────

const STEPS = [
  { id: 0, label: 'تم الطلب', icon: 'check' },
  { id: 1, label: 'يتم التحضير', icon: 'check' },
  { id: 2, label: 'توصيل', icon: 'scooter', active: true },
  { id: 3, label: 'تم الاستلام', icon: 'circle' },
];

const StepIcon: React.FC<{ step: typeof STEPS[0]; isActive: boolean; isPassed: boolean }> = ({ step, isActive, isPassed }) => {
  const bg = isPassed || isActive ? colors.primary : colors.border;
  return (
    <View style={[prog.stepCircle, { backgroundColor: bg }]}>
      {isPassed && <CheckCircleSvg size={16} color={colors.white} />}
      {isActive && <ScooterSvg size={15} color={colors.white} />}
      {!isPassed && !isActive && <View style={prog.stepDot} />}
    </View>
  );
};

const prog = StyleSheet.create({
  stepCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.white,
    opacity: 0.6,
  },
});

// ─── SECTION CARD ──────────────────────────────────────────

const SectionCard: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <View style={sc.card}>{children}</View>
);

const sc = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: radii.xl,
    padding: spacing.lg,
    marginBottom: spacing.md,
    ...shadow.card,
  },
});

// ─── MAIN SCREEN ───────────────────────────────────────────

export const ServiceOrderDetailScreen: React.FC<RootStackScreenProps<'ServiceOrderDetail'>> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [qty, setQty] = useState(2);
  const [deliveryNotes, setDeliveryNotes] = useState('خطها عند الباب');
  const [statusExpanded, setStatusExpanded] = useState(true);
  const provider = PROVIDERS[0];

  const ACTIVE_STEP = 2; // توصيل is active (index 2)
  const ITEM_PRICE = 1000;
  const TAXES = 20;
  const DELIVERY = 20;
  const total = ITEM_PRICE * qty + TAXES + DELIVERY;

  return (
    <View style={s.root}>
      {/* HEADER */}
      <View style={[s.header, { paddingTop: insets.top + 8 }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={s.backBtn} activeOpacity={0.7}>
          <BackChevSvg size={22} color={colors.textPrimary} />
        </TouchableOpacity>
        <Text style={s.headerTitle}>تفاصيل الطلب</Text>
        <TouchableOpacity style={s.headphones} activeOpacity={0.7}>
          <HeadphonesSvg size={20} color={colors.textSecondary} />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[s.scroll, { paddingBottom: 40 + insets.bottom }]}
      >
        {/* Ticket info */}
        <View style={s.ticketRow}>
          <Text style={s.dateStr}>تاريخ الطلب 2 جانفي 2025</Text>
          <Text style={s.ticketNum}>#TICK-1259</Text>
        </View>

        {/* Progress bar */}
        <SectionCard>
          <View style={s.progressRow}>
            {STEPS.map((step, idx) => (
              <React.Fragment key={step.id}>
                <View style={s.stepWrap}>
                  <StepIcon
                    step={step}
                    isActive={idx === ACTIVE_STEP}
                    isPassed={idx < ACTIVE_STEP}
                  />
                  <Text style={[
                    s.stepLabel,
                    idx === ACTIVE_STEP && s.stepLabelActive,
                  ]}>{step.label}</Text>
                </View>
                {idx < STEPS.length - 1 && (
                  <View style={[s.progressLine, idx < ACTIVE_STEP && s.progressLineFilled]} />
                )}
              </React.Fragment>
            ))}
          </View>
        </SectionCard>

        {/* Delivery status section */}
        <SectionCard>
          <TouchableOpacity style={s.statusHeader} onPress={() => setStatusExpanded(v => !v)} activeOpacity={0.8}>
            <ChevRightSvg size={16} color={statusExpanded ? colors.primary : colors.textMuted} />
            <Text style={s.statusTitle}>يتم حاليا التوصيل ...</Text>
          </TouchableOpacity>

          {statusExpanded && (
            <View style={s.statusBody}>
              {/* Date */}
              <View style={s.statusRow}>
                <CalendarSvg size={14} />
                <Text style={s.statusRowTxt}>2 جانفي 2025</Text>
              </View>

              {/* Map placeholder */}
              <View style={s.mapPlaceholder}>
                <PinSvg size={28} color={colors.primary} />
                <TouchableOpacity style={s.expandMapBtn} activeOpacity={0.7}>
                  <ExpandSvg size={14} color={colors.textSecondary} />
                </TouchableOpacity>
              </View>

              {/* ETA */}
              <View style={s.statusRow}>
                <ClockSvg size={14} />
                <Text style={s.statusRowTxt}>متوقع التوقيت 10:20 - 10:30 صباحاً</Text>
              </View>

              {/* Address */}
              <View style={s.statusRow}>
                <PinSvg size={14} />
                <Text style={s.statusRowTxt}>توصيل الى المنزل , الرياض / شارع عبد الله</Text>
              </View>

              {/* Driver */}
              <View style={s.driverRow}>
                <TouchableOpacity style={s.phoneBtn} activeOpacity={0.7}>
                  <PhoneSvg size={16} color={colors.white} />
                </TouchableOpacity>
                <View style={s.driverAvatar}>
                  <Text style={s.driverAvatarTxt}>م</Text>
                </View>
                <Text style={s.driverName}>سائق التوصيل - محمد</Text>
              </View>
            </View>
          )}
        </SectionCard>

        {/* Provider + Package */}
        <SectionCard>
          <View style={s.providerRow}>
            <View style={s.providerIconCircle}>
              <CookingPotSvg size={16} color={colors.accent} />
            </View>
            <GoldBadgeSvg size={14} />
            <Text style={s.providerName}>{provider.name}</Text>
          </View>
          <View style={s.dashedSep} />

          {/* Package */}
          <View style={s.pkgRow}>
            <View style={s.qtyWrap}>
              <TouchableOpacity style={s.qtyBtn} onPress={() => setQty(q => Math.max(1, q - 1))} activeOpacity={0.7}>
                <MinusSvg size={12} color={colors.textPrimary} />
              </TouchableOpacity>
              <Text style={s.qtyTxt}>{qty}</Text>
              <TouchableOpacity style={[s.qtyBtn, s.qtyPlus]} onPress={() => setQty(q => q + 1)} activeOpacity={0.7}>
                <PlusSvg size={12} color={colors.white} />
              </TouchableOpacity>
            </View>
            <View style={s.pkgInfo}>
              <Text style={s.pkgTitle}>باقة بوفيه ايطالي من النوع المتميز</Text>
              <Text style={s.pkgPrice}>﷼ {ITEM_PRICE}</Text>
              <Text style={s.addonsCount}>+4 اضافات</Text>
            </View>
            <Image
              source={{ uri: DEMO_IMAGE_URI }}
              style={s.thumb} resizeMode="cover"
            />
          </View>

          {/* Notes */}
          <View style={s.noteRow}>
            <PencilSvg size={14} color={colors.textMuted} />
            <Text style={s.noteTxt}>أريد هذا و ذاك باضاف كذا</Text>
          </View>
        </SectionCard>

        {/* Payment details */}
        <SectionCard>
          <Text style={s.sectionTitle}>تفاصيل الدفع</Text>
          <View style={s.payRow}><Text style={s.payAmt}>﷼ {ITEM_PRICE * qty}</Text><Text style={s.payLabel}>مجموع السلة</Text></View>
          <View style={s.payRow}><Text style={s.payAmt}>﷼ {TAXES}</Text><Text style={s.payLabel}>الضرائب والرسوم</Text></View>
          <View style={s.payRow}><Text style={s.payAmt}>﷼ {DELIVERY}</Text><Text style={s.payLabel}>التوصيل</Text></View>
          <View style={s.payDivider} />
          <View style={s.payRow}><Text style={s.totalAmt}>﷼ {total}</Text><Text style={s.totalLabel}>المجموع</Text></View>
        </SectionCard>

        {/* Delivery time */}
        <SectionCard>
          <View style={s.timingRow}>
            <EditSvg size={14} color={colors.textSecondary} />
            <Text style={s.timingTxt}>2 جانفي 2025 , 00:10 صباحاً</Text>
            <Text style={s.sectionTitle}>توقيت التوصيل</Text>
          </View>
        </SectionCard>

        {/* Delivery address */}
        <SectionCard>
          <View style={s.deliveryRow}>
            <View style={s.scooterCircle}>
              <ScooterSvg size={18} color={colors.textSecondary} />
            </View>
            <View style={s.deliveryInfo}>
              <Text style={s.deliveryTitle}>توصيل الى المنزل , الرياض</Text>
              <Text style={s.deliverySub}>شارع عبد الله</Text>
            </View>
          </View>
        </SectionCard>

        {/* Delivery notes field */}
        <SectionCard>
          <View style={s.notesWrap}>
            <PencilSvg size={14} color={colors.textMuted} />
            <TextInput
              style={s.notesInput}
              value={deliveryNotes}
              onChangeText={setDeliveryNotes}
              textAlign="right"
              multiline
              numberOfLines={2}
            />
          </View>
        </SectionCard>

        {/* Cancel policy */}
        <SectionCard>
          <Text style={s.cancelTxt}>
            يمكنك إلغاء الطلب مجاناً خلال 48 ساعة من وقت الطلب.{' '}
            <Text style={s.cancelLink}>تفاصيل</Text>
          </Text>
        </SectionCard>

        {/* Booking management */}
        <SectionCard>
          <Text style={s.sectionTitle}>إدارة الحجز</Text>
          <TouchableOpacity style={s.mgmtRow} activeOpacity={0.8}>
            <ChevRightSvg size={16} color={colors.textMuted} />
            <View style={{ flex: 1 }} />
            <Text style={s.mgmtLabel}>الحصول على الدعم</Text>
            <View style={s.mgmtIcon}>
              <HeadphonesSvg size={18} color={colors.primary} />
            </View>
          </TouchableOpacity>
          <View style={s.mgmtDivider} />
          <TouchableOpacity style={s.mgmtRow} activeOpacity={0.8}>
            <ChevRightSvg size={16} color={colors.textMuted} />
            <View style={{ flex: 1 }} />
            <Text style={[s.mgmtLabel, { color: colors.destructive }]}>إلغاء الطلب</Text>
            <View style={s.mgmtIcon}>
              <CartSvg size={18} color={colors.destructive} />
            </View>
          </TouchableOpacity>
        </SectionCard>
      </ScrollView>
    </View>
  );
};

// ─── STYLES ────────────────────────────────────────────────

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    flex: 1,
    fontSize: fontSizes.xl,
    fontFamily: 'Tajawal_700Bold',
    color: colors.textPrimary,
    textAlign: 'right',
    marginRight: spacing.sm,
  },
  headphones: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scroll: { padding: spacing.lg },
  ticketRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  ticketNum: { fontSize: fontSizes.md, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary, textAlign: 'right' },
  dateStr: { fontSize: fontSizes.sm, color: colors.textSecondary, textAlign: 'right' },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  stepWrap: {
    alignItems: 'center',
    gap: 6,
    zIndex: 1,
  },
  stepLabel: { fontSize: 10, color: colors.textMuted, textAlign: 'center', maxWidth: 60 },
  stepLabelActive: { color: colors.primary, fontFamily: 'Tajawal_700Bold' },
  progressLine: {
    flex: 1,
    height: 3,
    backgroundColor: colors.border,
    marginBottom: 20,
    marginHorizontal: -2,
  },
  progressLineFilled: { backgroundColor: colors.primary },
  statusHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  statusTitle: {
    flex: 1,
    fontSize: fontSizes.md,
    fontFamily: 'Tajawal_700Bold',
    color: colors.textPrimary,
    textAlign: 'right',
  },
  statusBody: { gap: spacing.sm },
  statusRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, justifyContent: 'flex-start' },
  statusRowTxt: { fontSize: fontSizes.sm, color: colors.textSecondary, flex: 1, textAlign: 'right' },
  mapPlaceholder: {
    height: 200,
    backgroundColor: '#E8EDF2',
    borderRadius: radii.lg,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  expandMapBtn: {
    position: 'absolute',
    top: 10,
    left: 10,
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadow.card,
  },
  driverRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingTop: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    justifyContent: 'flex-start',
  },
  phoneBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  driverAvatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  driverAvatarTxt: { fontSize: fontSizes.md, fontFamily: 'Tajawal_700Bold', color: colors.primary },
  driverName: { fontSize: fontSizes.sm, color: colors.textPrimary, fontFamily: 'Tajawal_700Bold', flex: 1, textAlign: 'right' },
  providerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: 6,
    marginBottom: spacing.md,
  },
  providerIconCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  providerName: {
    fontSize: fontSizes.md,
    fontFamily: 'Tajawal_700Bold',
    color: colors.textPrimary,
    textDecorationLine: 'underline',
  },
  dashedSep: {
    height: 1,
    borderStyle: 'dashed',
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.md,
  },
  pkgRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  qtyWrap: {
    flexDirection: 'column',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 4,
  },
  qtyBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  qtyPlus: { backgroundColor: colors.primary, borderColor: colors.primary },
  qtyTxt: { fontSize: fontSizes.md, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary, width: 20, textAlign: 'center' },
  pkgInfo: { flex: 1, alignItems: 'flex-start' },
  pkgTitle: { fontSize: fontSizes.sm, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary, textAlign: 'right', lineHeight: 20 },
  pkgPrice: { fontSize: fontSizes.lg, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary, marginTop: 4, textAlign: 'right' },
  addonsCount: { fontSize: fontSizes.xs, color: colors.textMuted, marginTop: 2 },
  thumb: { width: 70, height: 70, borderRadius: radii.md },
  noteRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  noteTxt: { flex: 1, fontSize: fontSizes.sm, color: colors.textSecondary, textAlign: 'right' },
  sectionTitle: { fontSize: fontSizes.md, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary, textAlign: 'right', marginBottom: spacing.sm },
  payRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 4 },
  payLabel: { fontSize: fontSizes.sm, color: colors.textSecondary, textAlign: 'right' },
  payAmt: { fontSize: fontSizes.sm, color: colors.textPrimary, fontFamily: 'Tajawal_500Medium', textAlign: 'right' },
  payDivider: { height: 1, backgroundColor: colors.border, marginVertical: spacing.sm },
  totalLabel: { fontSize: fontSizes.lg, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary, textAlign: 'right' },
  totalAmt: { fontSize: fontSizes.lg, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary, textAlign: 'right' },
  timingRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  timingTxt: { flex: 1, fontSize: fontSizes.sm, color: colors.textSecondary, textAlign: 'right' },
  deliveryRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  scooterCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  deliveryInfo: { flex: 1, alignItems: 'flex-start' },
  deliveryTitle: { fontSize: fontSizes.md, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary, textAlign: 'right' },
  deliverySub: { fontSize: fontSizes.xs, color: colors.textSecondary, textAlign: 'right', marginTop: 2 },
  notesWrap: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    padding: spacing.sm,
    gap: 6,
    borderWidth: 1,
    borderColor: colors.border,
  },
  notesInput: { flex: 1, fontSize: fontSizes.sm, color: colors.textPrimary, minHeight: 40 },
  cancelTxt: { fontSize: fontSizes.sm, color: colors.textSecondary, textAlign: 'right', lineHeight: 22 },
  cancelLink: { fontFamily: 'Tajawal_700Bold', color: colors.primary, textDecorationLine: 'underline' },
  mgmtRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: spacing.sm, gap: spacing.sm },
  mgmtLabel: { fontSize: fontSizes.md, color: colors.textPrimary, textAlign: 'right' },
  mgmtIcon: { width: 36, height: 36, borderRadius: 18, backgroundColor: colors.surface, alignItems: 'center', justifyContent: 'center' },
  mgmtDivider: { height: 1, backgroundColor: colors.border, marginVertical: 4 },
});

export default ServiceOrderDetailScreen;
