import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path, Circle } from 'react-native-svg';
import { colors, radii, spacing, fontSizes, shadow } from '../theme';
import { PROVIDERS } from '../data/mock';
import type { RootStackScreenProps } from '../navigation/types';

const BellSvg = ({ size = 18, color = colors.textPrimary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);
const ChevRightSvg = ({ size = 22, color = colors.textPrimary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M9 6l6 6-6 6" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);
const ChevLeftSvg = ({ size = 18, color = colors.textMuted }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M15 18l-6-6 6-6" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);
const CalendarSvg = ({ size = 14, color = colors.textPrimary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M8 2v3M16 2v3M3 8h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
  </Svg>
);
const ClockSvg = ({ size = 14, color = colors.textPrimary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Circle cx="12" cy="12" r="9" stroke={color} strokeWidth="1.8" />
    <Path d="M12 7v5l3 3" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);
const PinSvg = ({ size = 14, color = colors.textPrimary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M12 2C8.69 2 6 4.69 6 8c0 5.25 6 14 6 14s6-8.75 6-14c0-3.31-2.69-6-6-6z" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
    <Circle cx="12" cy="8" r="2" stroke={color} strokeWidth="1.8" />
  </Svg>
);
const PhoneSvg = ({ size = 18, color = colors.primary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.8 19.8 0 0 1 3.08 4.18 2 2 0 0 1 5.08 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L9.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);
const UserSvg = ({ size = 22, color = colors.textMuted }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <Circle cx="12" cy="7" r="4" stroke={color} strokeWidth="1.8" />
  </Svg>
);
const ForkSvg = ({ size = 18, color = colors.primary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <Path d="M3 2v7c0 1.1.9 2 2 2h2v11h2V11h2a2 2 0 0 0 2-2V2h-2v5H7V2H5v5H3V2zM19 2c-1.7 0-3 1.3-3 3v6h2v11h2V2z" />
  </Svg>
);
const CheckSvg = ({ size = 10, color = colors.white }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M20 6L9 17l-5-5" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);
const PencilSvg = ({ size = 13, color = colors.textMuted }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
  </Svg>
);
const ScooterSvg = ({ size = 18, color = colors.primary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M15 5h-4l-1 5H7l-3 3h3m12 0h-6" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <Circle cx="6" cy="16" r="2.5" stroke={color} strokeWidth="1.8" />
    <Circle cx="17" cy="16" r="2.5" stroke={color} strokeWidth="1.8" />
  </Svg>
);
const HeadphonesSvg = ({ size = 18, color = colors.textPrimary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M3 18v-6a9 9 0 0 1 18 0v6" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);
const TrashSvg = ({ size = 18, color = colors.destructive }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);
const ClipboardSvg = ({ size = 16, color = colors.textMuted }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
    <Path d="M9 2h6a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1z" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
  </Svg>
);
const BoxSvg = ({ size = 16, color = colors.textMuted }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M3.27 6.96L12 12.01l8.73-5.05M12 22.08V12" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);
const MapSvg = ({ size = 32, color = colors.textMuted }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M1 6v16l7-4 8 4 7-4V2l-7 4-8-4-7 4z" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M8 2v16M16 6v16" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
  </Svg>
);

const StepIcon: React.FC<{id: string; done: boolean; active: boolean}> = ({id, done, active}) => {
  const c = active ? colors.white : done ? colors.primary : colors.textMuted;
  if (id === 'ordered') return <ClipboardSvg size={16} color={c} />;
  if (id === 'preparing') return <BoxSvg size={16} color={c} />;
  if (id === 'delivery') return <ScooterSvg size={16} color={c} />;
  return <CheckSvg size={16} color={c} />;
};

// 4 delivery steps matching Figma
const STEPS = [
  { id: 'ordered', label: 'تم الطلب' },
  { id: 'preparing', label: 'يتم التحضير' },
  { id: 'delivery', label: 'توصيل' },
  { id: 'received', label: 'تم الاستلام' },
] as const;

type StepId = typeof STEPS[number]['id'];

export const OrderDetailScreen: React.FC<RootStackScreenProps<'OrderDetail'>> = ({navigation }) => {
  const insets = useSafeAreaInsets();
  const provider = PROVIDERS[0];
  const [activeStep] = useState<StepId>('delivery');
  const [statusExpanded, setStatusExpanded] = useState(true);
  const [timelineOpen, setTimelineOpen] = useState(false);

  // Set to true to preview cancelled state (Figma -52)
  const isCancelled = false;

  const activeIdx = STEPS.findIndex((s) => s.id === activeStep);

  const statusMap: Record<StepId, { title: string; sub: string }> = {
    ordered: { title: 'تم الطلب', sub: 'طلبك قيد المعالجة' },
    delivery: { title: 'يتم حاليا التوصيل ...', sub: '2 جانفي 2025' },
    preparing: { title: 'يتم حاليا التحضير ...', sub: 'متابعة التوصيل هنا لاحقا' },
    received: { title: 'تم استلام الطلب', sub: '2 جانفي 2025  10:30 صباحا' },
  };

  const status = statusMap[activeStep];

  return (
    <View style={[styles.safe, { paddingTop: insets.top }]}>
      <View style={styles.head}>
        <TouchableOpacity style={styles.supportBtn}><BellSvg size={18} color={colors.textPrimary} /></TouchableOpacity>
        <View style={{ flex: 1, alignItems: 'center' }}>
          <Text style={styles.title}>تفاصيل الطلب</Text>
          <Text style={styles.ticketNum}>#TICK-1259</Text>
        </View>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <ChevRightSvg size={22} color={colors.textPrimary} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={{ padding: spacing.lg, paddingBottom: 40 }}>
        <Text style={styles.orderDate}>تاريخ الطلب  <Text style={{ fontFamily: 'Tajawal_800ExtraBold' }}>1 جانفي 2025</Text></Text>

        {isCancelled ? (
          <>
            {/* Cancelled status card */}
            <View style={styles.cancelStatusCard}>
              <Text style={styles.cancelStatusTitle}>تم الغاء الطلب</Text>
              <Text style={styles.cancelStatusSub}>تم إلغاء طلبك. سيتم استرجاع المبلغ خلال 8-10 أيام عمل.</Text>
              <TouchableOpacity
                style={styles.toggleRow}
                onPress={() => setTimelineOpen(v => !v)}
                activeOpacity={0.7}
              >
                <Text style={styles.toggleChev}>{timelineOpen ? '∧' : '∨'}</Text>
                <Text style={styles.toggleTxt}>{timelineOpen ? 'عرض أقل' : 'تفاصيل'}</Text>
              </TouchableOpacity>
              {timelineOpen && (
                <View style={styles.timeline}>
                  <View style={styles.tlRow}>
                    <View style={styles.tlDotFilled} />
                    <View style={styles.tlLine} />
                    <View style={{ flex: 1, alignItems: 'flex-start' }}>
                      <Text style={styles.tlLabel}>تم الالغاء</Text>
                      <Text style={styles.tlDate}>2 جانفي 2025 , 10:00 م</Text>
                    </View>
                  </View>
                  <View style={styles.tlRow}>
                    <View style={styles.tlDotEmpty} />
                    <View style={styles.tlLine} />
                    <View style={{ flex: 1, alignItems: 'flex-start' }}>
                      <Text style={styles.tlLabel}>تم إرسال مبلغ الاسترداد</Text>
                      <Text style={styles.tlDate}>بانتظار المعالجة</Text>
                    </View>
                  </View>
                  <View style={[styles.tlRow, { marginBottom: 0 }]}>
                    <View style={styles.tlDotEmpty} />
                    <View style={{ flex: 1, alignItems: 'flex-start' }}>
                      <Text style={styles.tlLabel}>موعد الوصول المتوقع</Text>
                      <Text style={styles.tlDate}>خلال 8-10 أيام عمل</Text>
                    </View>
                  </View>
                </View>
              )}
              <View style={styles.divider} />
              <View style={styles.kvRow}>
                <Text style={styles.kvKey}>سبب الالغاء</Text>
                <Text style={styles.kvValue}>الضيافة ألغيت وما عاد في حاجة للمكان</Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.kvRow}>
                <Text style={styles.kvKey}>مبلغ الاسترجاع</Text>
                <Text style={styles.kvValue}>160 ﷼</Text>
              </View>
              <View style={styles.kvRow}>
                <Text style={styles.kvKey}>طريقة الدفع</Text>
                <View style={styles.payVal}>
                  <Text style={styles.kvValue}>( @محمد **** )</Text>
                  <Text style={styles.kvValue}> Pay</Text>
                </View>
              </View>
            </View>

            {/* Food item card */}
            <View style={styles.itemCard}>
              <View style={styles.providerRow}>
                {provider.isVerified && (
                  <View style={styles.verified}><CheckSvg size={10} color={colors.white} /></View>
                )}
                <Text style={styles.providerName}>{provider.name}</Text>
                <ForkSvg size={18} color={colors.primary} />
              </View>
              <View style={styles.dashed} />
              <View style={styles.itemRow}>
                <Image source={{ uri: provider.heroImages[0] }} style={styles.itemImg} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.itemTitle}>باقة بوفيه ايطالي من النوع المتميز</Text>
                  <Text style={styles.itemPrice}>1000 ﷼</Text>
                  <Text style={styles.addons}>(+4 اضافات)</Text>
                  <Text style={styles.itemQty}>× 2</Text>
                </View>
              </View>
            </View>

            {/* Price breakdown with refund lines */}
            <View style={styles.priceCard}>
              <Text style={styles.sectionTitle}>تفاصيل الدفع</Text>
              <PriceRow label="مجموع السلة" value="1000" />
              <PriceRowRefund label="استرداد 100%" value="160" />
              <PriceRow label="الضرائب والرسوم" value="40" />
              <PriceRowRefund label="استرداد 100%" value="40" />
              <PriceRow label="التوصيل" value="20" />
              <PriceRowRefund label="استرداد 100%" value="20" />
              <View style={styles.divider} />
              <PriceRow label="إجمالي مبلغ الاسترجاع" value="200" bold />
            </View>

            {/* Policy */}
            <View style={styles.policyCard}>
              <Text style={styles.sectionTitle}>سياسة الالغاء</Text>
              <Text style={styles.policyText}>
                يمكنك إلغاء الطلب مجاناً خلال 48 ساعة من وقت الطلب.{' '}
                <Text style={styles.policyLink}>تفاصيل</Text>
              </Text>
            </View>

            {/* Management */}
            <View style={styles.mgmtCard}>
              <Text style={styles.sectionTitle}>إدارة الحجز</Text>
              <TouchableOpacity style={styles.mgmtRow}>
                <HeadphonesSvg size={18} color={colors.textPrimary} />
                <Text style={styles.mgmtLabel}>الحصول على الدعم</Text>
                <ChevLeftSvg size={18} color={colors.textMuted} />
              </TouchableOpacity>
              <View style={styles.divider} />
              <View style={[styles.mgmtRow, { opacity: 0.4 }]}>
                <TrashSvg size={18} color={colors.destructive} />
                <Text style={[styles.mgmtLabel, { color: colors.destructive }]}>الغاء الطلب</Text>
                <ChevLeftSvg size={18} color={colors.textMuted} />
              </View>
            </View>
          </>
        ) : (
          <>
            {/* 4-step tracker */}
            <View style={styles.trackerWrap}>
              {STEPS.map((step, idx) => {
                const done = idx <= activeIdx;
                const isActive = idx === activeIdx;
                return (
                  <React.Fragment key={step.id}>
                    <View style={styles.stepCol}>
                      <View style={[styles.stepCircle, done && styles.stepCircleDone, isActive && styles.stepCircleActive]}>
                        <StepIcon id={step.id} done={done} active={isActive} />
                      </View>
                      <Text style={[styles.stepLabel, isActive && styles.stepLabelActive]} numberOfLines={1}>{step.label}</Text>
                    </View>
                    {idx < STEPS.length - 1 && (
                      <View style={[styles.stepLine, idx < activeIdx && styles.stepLineDone]} />
                    )}
                  </React.Fragment>
                );
              })}
            </View>

            {/* Status collapsible */}
            <TouchableOpacity style={styles.statusCard} onPress={() => setStatusExpanded(!statusExpanded)} activeOpacity={0.8}>
              <Text style={styles.statusChev}>{statusExpanded ? '∧' : '∨'}</Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.statusTitle}>{status.title}</Text>
                {!statusExpanded && <Text style={styles.statusSub}>{status.sub}</Text>}
              </View>
            </TouchableOpacity>

            {/* Expanded delivery info */}
            {statusExpanded && activeStep === 'delivery' && (
              <View style={styles.deliveryCard}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}><CalendarSvg size={13} color={colors.textSecondary} /><Text style={styles.deliveryDate}>2 جانفي 2025</Text></View>
                <View style={styles.mapPlaceholder}>
                  <MapSvg size={32} color={colors.textMuted} />
                  <Text style={styles.mapLabel}>خريطة التتبع</Text>
                </View>
                <View style={styles.deliveryInfoRow}>
                  <Text style={styles.deliveryInfoVal}>10:20 - 10:30 صباحا</Text>
                  <View style={styles.infoLeft}><ClockSvg size={13} color={colors.textPrimary} /><Text style={styles.deliveryInfoLabel}>متوقع التوقيت</Text></View>
                </View>
                <View style={styles.deliveryInfoRow}>
                  <Text style={styles.deliveryInfoVal} numberOfLines={1}>عنوان كمئال الرياض شارع عبد الله</Text>
                  <View style={styles.infoLeft}><PinSvg size={13} color={colors.textPrimary} /><Text style={styles.deliveryInfoLabel}>توصيل الى المنزل, الرياض</Text></View>
                </View>
                <View style={styles.driverRow}>
                  <TouchableOpacity style={styles.phoneBtn}><PhoneSvg size={18} color={colors.primary} /></TouchableOpacity>
                  <View style={{ flex: 1, marginRight: spacing.sm }}>
                    <Text style={styles.driverLabel}>سائق التوصيل</Text>
                    <Text style={styles.driverName}>محمد</Text>
                  </View>
                  <View style={styles.driverAvatar}><UserSvg size={22} color={colors.textMuted} /></View>
                </View>
              </View>
            )}

            {/* Expanded received info (no map, shows completion time + address + driver) */}
            {statusExpanded && activeStep === 'received' && (
              <View style={styles.deliveryCard}>
                <View style={styles.deliveryInfoRow}>
                  <Text style={styles.deliveryInfoVal}>2 جانفي 2025  10:30 صباحا</Text>
                  <View style={styles.infoLeft}><CalendarSvg size={13} color={colors.textPrimary} /><Text style={styles.deliveryInfoLabel}>تم الاستلام</Text></View>
                </View>
                <View style={styles.deliveryInfoRow}>
                  <Text style={styles.deliveryInfoVal} numberOfLines={1}>عنوان كمئال الرياض شارع عبد الله</Text>
                  <View style={styles.infoLeft}><PinSvg size={13} color={colors.textPrimary} /><Text style={styles.deliveryInfoLabel}>توصيل الى المنزل, الرياض</Text></View>
                </View>
                <View style={styles.driverRow}>
                  <TouchableOpacity style={styles.phoneBtn}><PhoneSvg size={18} color={colors.primary} /></TouchableOpacity>
                  <View style={{ flex: 1, marginRight: spacing.sm }}>
                    <Text style={styles.driverLabel}>سائق التوصيل</Text>
                    <Text style={styles.driverName}>محمد علي</Text>
                  </View>
                  <View style={styles.driverAvatar}><UserSvg size={22} color={colors.textMuted} /></View>
                </View>
              </View>
            )}

            {/* Provider + item card */}
            <View style={styles.itemCard}>
              <View style={styles.providerRow}>
                {provider.isVerified && (
                  <View style={styles.verified}><CheckSvg size={10} color={colors.white} /></View>
                )}
                <Text style={styles.providerName}>{provider.name}</Text>
                <ForkSvg size={18} color={colors.primary} />
              </View>
              <View style={styles.dashed} />
              <View style={styles.itemRow}>
                <Image source={{ uri: provider.heroImages[0] }} style={styles.itemImg} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.itemTitle}>باقة بوفيه ايطالي من النوع المتميز</Text>
                  <Text style={styles.itemPrice}>1000 ﷼</Text>
                  <Text style={styles.addons}>(+4 اضافات)</Text>
                  <Text style={styles.itemQty}>× 2</Text>
                </View>
              </View>
              <View style={styles.noteRow}>
                <PencilSvg size={13} color={colors.textMuted} />
                <Text style={styles.noteTxt}>أريد هذا و ذاك باضاف كذا</Text>
              </View>
            </View>

            {/* Price breakdown */}
            <View style={styles.priceCard}>
              <Text style={styles.sectionTitle}>تفاصيل الدفع</Text>
              <PriceRow label="مجموع السلة" value="1000" />
              <PriceRow label="الضرائب والرسوم" value="20" />
              <PriceRow label="التوصيل" value="20" />
              <View style={styles.divider} />
              <PriceRow label="المجموع" value="200" bold />
            </View>

            {/* Delivery time */}
            <View style={styles.infoCard}>
              <View style={styles.infoRow}>
                <Text style={styles.infoVal}>2 جانفي 2025 , 00 : 10 صباحا</Text>
                <View style={styles.infoLeft}>
                  <CalendarSvg size={14} color={colors.textPrimary} />
                  <Text style={styles.infoLabel}>توقيت التوصيل</Text>
                </View>
              </View>
            </View>

            {/* Address */}
            <View style={styles.infoCard}>
              <View style={styles.infoRow}>
                <Text style={styles.infoVal} numberOfLines={1}>عنوان كمئال الرياض شارع عبد الله</Text>
                <View style={styles.infoLeft}>
                  <ScooterSvg size={14} color={colors.primary} />
                  <Text style={styles.infoLabel}>توصيل الى المنزل , الرياض</Text>
                </View>
              </View>
            </View>

            {/* Driver note */}
            <View style={styles.infoCard}>
              <View style={styles.infoRow}>
                <Text style={styles.infoVal}>حطها عند الباب</Text>
                <PencilSvg size={13} color={colors.textMuted} />
              </View>
            </View>

            {/* Cancellation policy */}
            <View style={styles.policyCard}>
              <Text style={styles.sectionTitle}>سياسة الالغاء</Text>
              <Text style={styles.policyText}>
                يمكنك إلغاء الطلب مجاناً خلال 48 ساعة من وقت الطلب.{' '}
                <Text style={styles.policyLink}>تفاصيل</Text>
              </Text>
            </View>

            {/* إدارة الحجز */}
            <View style={styles.mgmtCard}>
              <Text style={styles.sectionTitle}>إدارة الحجز</Text>
              <TouchableOpacity style={styles.mgmtRow}>
                <HeadphonesSvg size={18} color={colors.textPrimary} />
                <Text style={styles.mgmtLabel}>الحصول على الدعم</Text>
                <ChevLeftSvg size={18} color={colors.textMuted} />
              </TouchableOpacity>
              <View style={styles.divider} />
              <TouchableOpacity style={styles.mgmtRow} onPress={() => navigation.navigate('CancelBooking')}>
                <TrashSvg size={18} color={colors.destructive} />
                <Text style={[styles.mgmtLabel, { color: colors.destructive }]}>الغاء الطلب</Text>
                <ChevLeftSvg size={18} color={colors.textMuted} />
              </TouchableOpacity>
            </View>
          </>
        )}
      </ScrollView>
    </View>
  );
};

const PriceRow: React.FC<{ label: string; value: string; bold?: boolean }> = ({ label, value, bold }) => (
  <View style={styles.priceRow}>
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
      <Text style={[styles.priceVal, bold && { fontFamily: 'Tajawal_800ExtraBold' }]}>{value}</Text>
      <Text style={[styles.priceCur, bold && { fontFamily: 'Tajawal_800ExtraBold' }]}>﷼</Text>
    </View>
    <Text style={[styles.priceLabel, bold && { fontFamily: 'Tajawal_800ExtraBold', color: colors.textPrimary }]}>{label}</Text>
  </View>
);

const PriceRowRefund: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <View style={styles.priceRow}>
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
      <Text style={[styles.priceVal, { color: colors.success }]}>{value}</Text>
      <Text style={[styles.priceCur, { color: colors.success }]}>﷼</Text>
    </View>
    <Text style={[styles.priceLabel, { color: colors.success }]}>{label}</Text>
  </View>
);

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.surface },
  head: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: spacing.lg, paddingVertical: spacing.md },
  backBtn: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  backTxt: { fontSize: 22, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary },
  supportBtn: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  supportIcon: { fontSize: 18 },
  title: { fontSize: fontSizes.xl, fontFamily: 'Tajawal_800ExtraBold', color: colors.textPrimary, textAlign: 'right' },
  ticketNum: { fontSize: fontSizes.xs, color: colors.textMuted, marginTop: 2, textAlign: 'right' },
  orderDate: { fontSize: fontSizes.sm, color: colors.textSecondary, textAlign: 'right', marginBottom: spacing.md },

  cancelStatusCard: { backgroundColor: colors.white, borderRadius: radii.lg, padding: spacing.md, marginBottom: spacing.md, ...shadow.soft },
  cancelStatusTitle: { fontSize: fontSizes.lg, fontFamily: 'Tajawal_800ExtraBold', color: colors.destructive, textAlign: 'right' },
  cancelStatusSub: { fontSize: fontSizes.sm, color: colors.textSecondary, textAlign: 'right', marginTop: 6, lineHeight: 20 },
  toggleRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: spacing.sm, alignSelf: 'flex-start' },
  toggleTxt: { color: colors.textPrimary, fontFamily: 'Tajawal_700Bold', fontSize: fontSizes.sm, textDecorationLine: 'underline', textAlign: 'right' },
  toggleChev: { color: colors.textPrimary, fontSize: 14 },
  timeline: { marginTop: spacing.md, paddingRight: spacing.sm },
  tlRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: spacing.md, gap: spacing.sm },
  tlDotFilled: { width: 14, height: 14, borderRadius: 7, backgroundColor: colors.destructive, marginTop: 3 },
  tlDotEmpty: { width: 14, height: 14, borderRadius: 7, borderWidth: 2, borderColor: colors.border, marginTop: 3 },
  tlLine: { position: 'absolute', right: 6, top: 17, width: 2, height: 32, backgroundColor: colors.border },
  tlLabel: { fontSize: fontSizes.sm, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary, textAlign: 'right' },
  tlDate: { fontSize: fontSizes.xs, color: colors.textSecondary, marginTop: 2, textAlign: 'right' },
  kvRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 5 },
  kvKey: { fontSize: fontSizes.sm, color: colors.textSecondary, textAlign: 'right' },
  kvValue: { fontSize: fontSizes.sm, color: colors.textPrimary, fontFamily: 'Tajawal_700Bold', textAlign: 'right' },
  payVal: { flexDirection: 'row', alignItems: 'center', gap: 4 },

  trackerWrap: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: spacing.md },
  stepCol: { alignItems: 'center', flex: 0, width: 64 },
  stepCircle: { width: 40, height: 40, borderRadius: 20, borderWidth: 2, borderColor: colors.border, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.white },
  stepCircleDone: { borderColor: colors.primary, backgroundColor: colors.primarySoft },
  stepCircleActive: { borderColor: colors.primary, backgroundColor: colors.primary },
  stepIcon: { fontSize: 16 },
  stepLabel: { fontSize: fontSizes.xs, color: colors.textMuted, textAlign: 'center', marginTop: 4, width: 60 },
  stepLabelActive: { color: colors.primary, fontFamily: 'Tajawal_700Bold' },
  stepLine: { flex: 1, height: 2, backgroundColor: colors.border, marginTop: 18, marginHorizontal: -4 },
  stepLineDone: { backgroundColor: colors.primary },

  statusCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.white, borderRadius: radii.lg, padding: spacing.md, marginBottom: spacing.md, ...shadow.soft },
  statusTitle: { fontSize: fontSizes.md, fontFamily: 'Tajawal_800ExtraBold', color: colors.textPrimary, textAlign: 'right' },
  statusSub: { fontSize: fontSizes.sm, color: colors.textSecondary, textAlign: 'right', marginTop: 2 },
  statusChev: { fontSize: 16, color: colors.textMuted, marginLeft: spacing.sm },

  deliveryCard: { backgroundColor: colors.white, borderRadius: radii.lg, padding: spacing.md, marginBottom: spacing.md, ...shadow.soft, gap: spacing.sm },
  deliveryDate: { fontSize: fontSizes.sm, color: colors.textSecondary, textAlign: 'right' },
  mapPlaceholder: { height: 140, backgroundColor: colors.surface, borderRadius: radii.md, alignItems: 'center', justifyContent: 'center', gap: 6 },
  mapIcon: { fontSize: 32 },
  mapLabel: { fontSize: fontSizes.sm, color: colors.textMuted, textAlign: 'center' },
  deliveryInfoRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  deliveryInfoLabel: { fontSize: fontSizes.sm, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary, textAlign: 'right' },
  deliveryInfoVal: { fontSize: fontSizes.sm, color: colors.textSecondary, textAlign: 'right', flex: 1, marginLeft: spacing.sm },
  driverRow: { flexDirection: 'row', alignItems: 'center', borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.border, paddingTop: spacing.sm },
  driverAvatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: colors.surface, alignItems: 'center', justifyContent: 'center' },
  driverLabel: { fontSize: fontSizes.xs, color: colors.textMuted, textAlign: 'right' },
  driverName: { fontSize: fontSizes.md, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary, textAlign: 'right' },
  phoneBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: colors.surface, alignItems: 'center', justifyContent: 'center', marginLeft: spacing.sm },

  itemCard: { backgroundColor: colors.white, borderRadius: radii.lg, padding: spacing.md, marginBottom: spacing.md, ...shadow.soft },
  providerRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  providerName: { flex: 1, fontSize: fontSizes.md, fontFamily: 'Tajawal_700Bold', color: colors.primary, textDecorationLine: 'underline', textAlign: 'right' },
  verified: { width: 18, height: 18, borderRadius: 9, backgroundColor: colors.star, alignItems: 'center', justifyContent: 'center' },
  dashed: { borderTopWidth: 1, borderTopColor: colors.border, borderStyle: 'dashed', marginVertical: spacing.sm },
  itemRow: { flexDirection: 'row', gap: spacing.md },
  itemImg: { width: 80, height: 80, borderRadius: radii.md },
  itemTitle: { fontSize: fontSizes.md, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary, textAlign: 'right' },
  itemPrice: { fontSize: fontSizes.md, color: colors.textPrimary, fontFamily: 'Tajawal_700Bold', textAlign: 'right', marginTop: 4 },
  addons: { fontSize: fontSizes.xs, color: colors.textMuted, textAlign: 'right' },
  itemQty: { fontSize: fontSizes.sm, color: colors.textSecondary, textAlign: 'right', marginTop: 2 },
  noteRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.border, paddingTop: spacing.sm, marginTop: spacing.sm },
  noteIcon: { color: colors.textMuted, fontSize: 13 },
  noteTxt: { flex: 1, fontSize: fontSizes.sm, color: colors.textSecondary, textAlign: 'right' },

  priceCard: { backgroundColor: colors.white, borderRadius: radii.lg, padding: spacing.md, marginBottom: spacing.md, ...shadow.soft },
  sectionTitle: { fontSize: fontSizes.md, fontFamily: 'Tajawal_800ExtraBold', textAlign: 'right', color: colors.textPrimary, marginBottom: spacing.sm },
  priceRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 5 },
  priceLabel: { fontSize: fontSizes.md, color: colors.textSecondary, textAlign: 'right' },
  priceVal: { fontSize: fontSizes.md, color: colors.textPrimary, fontFamily: 'Tajawal_700Bold' },
  priceCur: { fontSize: fontSizes.sm, color: colors.textSecondary },
  divider: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.border, marginVertical: spacing.sm },

  infoCard: { backgroundColor: colors.white, borderRadius: radii.lg, padding: spacing.md, marginBottom: spacing.md, ...shadow.soft },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  infoLeft: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  infoLabel: { fontSize: fontSizes.sm, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary, textAlign: 'right' },
  infoIcon: { fontSize: 15 },
  infoVal: { fontSize: fontSizes.sm, color: colors.textSecondary, flex: 1, textAlign: 'right', marginLeft: spacing.sm },

  policyCard: { backgroundColor: colors.white, borderRadius: radii.lg, padding: spacing.md, marginBottom: spacing.md, ...shadow.soft },
  policyText: { fontSize: fontSizes.sm, color: colors.textSecondary, textAlign: 'right', lineHeight: 20 },
  policyLink: { color: colors.primary, fontFamily: 'Tajawal_700Bold' },

  mgmtCard: { backgroundColor: colors.white, borderRadius: radii.lg, padding: spacing.md, marginBottom: spacing.md, ...shadow.soft },
  mgmtRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: spacing.sm, gap: spacing.sm },
  mgmtLabel: { flex: 1, fontSize: fontSizes.md, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary, textAlign: 'right' },
  mgmtChev: { fontSize: 18, color: colors.textMuted },
  mgmtIcon: { fontSize: 18 },
});