import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Image, Modal, Pressable, } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path, Circle, Rect, Line } from 'react-native-svg';
import { colors, radii, spacing, fontSizes, shadow } from '../theme';
import { MOCK_USER } from '../data/mock';
import type { TabScreenProps } from '../navigation/types';

// ─── SVG Icons ─────────────────────────────────────────────────────────────

const XSvg = ({ size = 20, color = colors.white }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M18 6L6 18M6 6l12 12" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
  </Svg>
);

const HeadphonesSvg = ({ size = 16, color = colors.textPrimary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M3 18v-6a9 9 0 0 1 18 0v6" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"
      stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const UserSvg = ({ size = 40, color = colors.textMuted }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Circle cx="12" cy="8" r="4" stroke={color} strokeWidth="1.8" />
    <Path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
  </Svg>
);

const CameraSvg = ({ size = 16, color = colors.white }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"
      stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <Circle cx="12" cy="13" r="4" stroke={color} strokeWidth="1.8" />
  </Svg>
);

const InfoSvg = ({ size = 18, color = colors.primary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Circle cx="12" cy="12" r="10" stroke={color} strokeWidth="1.8" />
    <Path d="M12 16v-4M12 8h.01" stroke={color} strokeWidth="2" strokeLinecap="round" />
  </Svg>
);

const QuestionSvg = ({ size = 18, color = colors.primary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Circle cx="12" cy="12" r="10" stroke={color} strokeWidth="1.8" />
    <Path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
    <Path d="M12 17h.01" stroke={color} strokeWidth="2" strokeLinecap="round" />
  </Svg>
);

const FileSvg = ({ size = 18, color = colors.primary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"
      stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"
      stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const GlobeSvg = ({ size = 18, color = colors.primary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Circle cx="12" cy="12" r="10" stroke={color} strokeWidth="1.8" />
    <Path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"
      stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const LogOutSvg = ({ size = 18, color = colors.destructive }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M16 17l5-5-5-5M21 12H9" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const ChevLeftSvg = ({ size = 18, color = colors.textMuted }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M15 18l-6-6 6-6" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const WaMessageSvg = ({ size = 18, color = colors.white }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"
      stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const ChevRightSvg = ({ size = 18, color = colors.textMuted }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M9 18l6-6-6-6" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

// ─── MenuItem definition ──────────────────────────────────────────────────

interface MenuItem {
  label: string;
  IconComp: React.FC<{ size?: number; color?: string }>;
  to?: string;
  value?: string;
}

// ─── Component ───────────────────────────────────────────────────────────

export const ProfileScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [supportOpen, setSupportOpen] = useState(false);
  const [logoutOpen, setLogoutOpen] = useState(false);

  const items: MenuItem[] = [
    { label: 'عن أعزم', IconComp: InfoSvg, to: 'About' },
    { label: 'الأسئلة الشائعة', IconComp: QuestionSvg, to: 'Faq' },
    { label: 'سياسة الاستخدام', IconComp: FileSvg, to: 'Policy' },
    { label: 'اللغة', IconComp: GlobeSvg, to: 'Language', value: 'العربية' },
  ];

  return (
    <View style={[styles.safe, { paddingTop: insets.top }]}>
      {/* ── Header ── */}
      <View style={styles.head}>
        <TouchableOpacity
          onPress={() => navigation.canGoBack() && navigation.goBack()}
          hitSlop={12}
          style={styles.closeBtn}
        >
          <XSvg size={20} color={colors.white} />
        </TouchableOpacity>
        <View style={{ flex: 1 }} />
        <TouchableOpacity style={styles.supportPill} activeOpacity={0.8} onPress={() => setSupportOpen(true)}>
          <HeadphonesSvg size={15} color={colors.textPrimary} />
          <Text style={styles.supportText}>الدعم</Text>
        </TouchableOpacity>
      </View>

      {/* ── Avatar ── outside ScrollView so Android doesn't clip the negative-margin overlap */}
      <View style={styles.avatarWrap}>
        <View style={styles.avatar}>
          <UserSvg size={48} color={colors.textSecondary} />
        </View>
        <TouchableOpacity style={styles.cam}>
          <CameraSvg size={16} color={colors.white} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.name}>مرحبا , {MOCK_USER.firstName}</Text>

        <View style={styles.phoneRow}>
          <Text style={styles.flag}>🇸🇦</Text>
          <Text style={styles.phone}>{MOCK_USER.phone}</Text>
        </View>

        {/* ── Menu ── */}
        <View style={styles.menu}>
          {items.map((it, idx) => (
            <TouchableOpacity
              key={it.label}
              style={[styles.row, idx === items.length - 1 && { borderBottomWidth: 0 }]}
              onPress={() => it.to && navigation.navigate(it.to)}
            >
              <it.IconComp size={18} color={colors.primary} />
              <Text style={styles.label}>{it.label}</Text>
              <View style={{ flex: 1 }} />
              {it.value && <Text style={styles.value}>{`" ${it.value} "`}</Text>}
              <ChevLeftSvg size={18} color={colors.textMuted} />
            </TouchableOpacity>
          ))}
        </View>

        {/* ── Logout ── */}
        <TouchableOpacity style={styles.logoutRow} onPress={() => setLogoutOpen(true)}>
          <LogOutSvg size={18} color={colors.destructive} />
          <Text style={styles.logout}>تسجيل الخروج</Text>
        </TouchableOpacity>

        <Text style={styles.version}>الإصدار 1.0.8</Text>
      </ScrollView>

      {/* ── Support Modal ── */}
      <Modal visible={supportOpen} transparent animationType="slide" onRequestClose={() => setSupportOpen(false)}>
        <View style={styles.modalBack}>
          <Pressable style={StyleSheet.absoluteFillObject} onPress={() => setSupportOpen(false)} />
          <View style={styles.supportSheet}>
            <View style={styles.sheetHandle} />
            <View style={styles.sheetHeader}>
            <Text style={styles.sheetTitle}>الدعم في العرض التجريبي</Text>
            <ChevRightSvg size={20} color={colors.textMuted} />
            </View>
          <View style={styles.supportLogoWrap}>
            <View style={styles.supportLogo}>
              <Text style={styles.supportLogoTxt}>أعزم</Text>
            </View>
            <View style={styles.waBadge}>
              <WaMessageSvg size={17} color={colors.white} />
            </View>
          </View>
          <Text style={styles.supportTitle}>عرض أعزم</Text>
          <Text style={styles.supportBody}>توضح هذه الشاشة واجهة الدعم في التطبيق.</Text>
          <TouchableOpacity
            style={styles.waCta}
            onPress={() => setSupportOpen(false)}
          >
            <Text style={styles.waCtaTxt}>إغلاق</Text>
          </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* ── Logout Confirmation ── */}
      <Modal visible={logoutOpen} transparent animationType="fade" onRequestClose={() => setLogoutOpen(false)}>
        <View style={styles.dialogBack}>
          <View style={styles.dialog}>
            <Text style={styles.dialogTitle}>تسجيل الخروج ؟</Text>
            <Text style={styles.dialogBody}>سيتم تسجيل خروجك من حسابك الحالي.</Text>
            <View style={styles.dialogBtns}>
              <TouchableOpacity
                style={styles.dialogConfirm}
                onPress={() => { setLogoutOpen(false); navigation.navigate('Phone'); }}
              >
                <Text style={styles.dialogConfirmTxt}>تسجيل الخروج</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.dialogCancel} onPress={() => setLogoutOpen(false)}>
                <Text style={styles.dialogCancelTxt}>إلغاء</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.surface },
  head: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.xxl + spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    borderBottomLeftRadius: radii.xl,
    borderBottomRightRadius: radii.xl,
  },
  closeBtn: {
    width: 36, height: 36, borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center', justifyContent: 'center',
  },
  supportPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.white,
    paddingHorizontal: spacing.md,
    paddingVertical: 8,
    borderRadius: radii.pill,
  },
  supportText: { color: colors.textPrimary, fontFamily: 'Tajawal_700Bold', fontSize: fontSizes.sm },
  avatarWrap: { alignSelf: 'center', marginTop: -50, zIndex: 1, marginBottom: spacing.xs },
  avatar: {
    width: 100, height: 100, borderRadius: 50,
    backgroundColor: colors.surface,
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 3, borderColor: colors.white,
    ...shadow.card,
  },
  cam: {
    position: 'absolute', bottom: 0, right: 0,
    width: 32, height: 32, borderRadius: 16,
    backgroundColor: colors.primary,
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 2, borderColor: colors.white,
  },
  name: { textAlign: 'center', fontSize: fontSizes.xxl, fontFamily: 'Tajawal_800ExtraBold', color: colors.textPrimary, marginTop: spacing.sm },
  phoneRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, marginTop: 4 },
  flag: { fontSize: 18 },
  phone: { textAlign: 'center', fontSize: fontSizes.md, color: colors.textSecondary },
  menu: {
    marginTop: spacing.xl, marginHorizontal: spacing.lg,
    backgroundColor: colors.white, borderRadius: radii.lg,
    ...shadow.card, overflow: 'hidden',
  },
  row: {
    flexDirection: 'row', alignItems: 'center',
    paddingVertical: spacing.md, paddingHorizontal: spacing.md,
    borderBottomWidth: 1, borderBottomColor: colors.border, gap: spacing.md,
  },
  label: { fontSize: fontSizes.md, color: colors.textPrimary, fontFamily: 'Tajawal_700Bold', textAlign: 'right' },
  value: { fontSize: fontSizes.sm, color: colors.textSecondary, textAlign: 'right' },
  logoutRow: {
    alignSelf: 'center', marginTop: spacing.xl,
    flexDirection: 'row', alignItems: 'center', gap: 8,
  },
  logout: { color: colors.destructive, fontFamily: 'Tajawal_700Bold', fontSize: fontSizes.md, textAlign: 'center' },
  version: { textAlign: 'center', color: colors.textMuted, marginTop: spacing.lg, marginBottom: spacing.xl, fontSize: fontSizes.sm },
  modalBack: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  supportSheet: {
    backgroundColor: colors.white,
    borderTopLeftRadius: radii.xxl,
    borderTopRightRadius: radii.xxl,
    padding: spacing.xl,
    paddingBottom: spacing.xxxl,
    alignItems: 'center',
  },
  sheetHandle: { width: 44, height: 4, borderRadius: 2, backgroundColor: colors.border, marginBottom: spacing.md },
  sheetHeader: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    width: '100%', paddingBottom: spacing.md, marginBottom: spacing.md,
    borderBottomWidth: 1, borderBottomColor: colors.border,
  },
  sheetTitle: { fontSize: fontSizes.lg, fontFamily: 'Tajawal_800ExtraBold', color: colors.textPrimary, textAlign: 'center' },
  supportLogoWrap: { width: 96, height: 96, marginTop: spacing.sm },
  supportLogo: {
    width: 96, height: 96, borderRadius: 48,
    backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center',
  },
  supportLogoTxt: { color: colors.white, fontFamily: 'Tajawal_800ExtraBold', fontSize: fontSizes.xl },
  waBadge: {
    position: 'absolute', right: -4, bottom: -4,
    width: 36, height: 36, borderRadius: 18,
    backgroundColor: '#25D366', alignItems: 'center', justifyContent: 'center',
    borderWidth: 3, borderColor: colors.white,
  },
  supportTitle: { fontSize: fontSizes.xl, fontFamily: 'Tajawal_800ExtraBold', color: colors.textPrimary, marginTop: spacing.lg, textAlign: 'center' },
  supportBody: { fontSize: fontSizes.md, color: colors.textSecondary, textAlign: 'center', marginTop: spacing.sm, lineHeight: 22 },
  waCta: {
    backgroundColor: colors.primary, paddingHorizontal: spacing.xl, paddingVertical: spacing.md,
    borderRadius: radii.pill, marginTop: spacing.lg, alignSelf: 'stretch', alignItems: 'center',
  },
  waCtaTxt: { color: colors.white, fontFamily: 'Tajawal_800ExtraBold', fontSize: fontSizes.md },
  dialogBack: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', alignItems: 'center', justifyContent: 'center', paddingHorizontal: spacing.xl },
  dialog: { backgroundColor: colors.white, borderRadius: radii.xl, padding: spacing.xl, width: '100%', alignItems: 'center' },
  dialogTitle: { fontSize: fontSizes.xl, fontFamily: 'Tajawal_800ExtraBold', color: colors.textPrimary, textAlign: 'center', marginBottom: spacing.sm },
  dialogBody: { fontSize: fontSizes.md, color: colors.textSecondary, textAlign: 'center', lineHeight: 22, marginBottom: spacing.xl },
  dialogBtns: { flexDirection: 'row', gap: spacing.md, width: '100%' },
  dialogConfirm: { flex: 1, backgroundColor: colors.primary, paddingVertical: spacing.md, borderRadius: radii.lg, alignItems: 'center' },
  dialogConfirmTxt: { color: colors.white, fontFamily: 'Tajawal_800ExtraBold', fontSize: fontSizes.md },
  dialogCancel: { flex: 1, backgroundColor: '#F0F0F0', paddingVertical: spacing.md, borderRadius: radii.lg, alignItems: 'center' },
  dialogCancelTxt: { color: colors.textPrimary, fontFamily: 'Tajawal_700Bold', fontSize: fontSizes.md },
});
