import React from 'react';
import {
  Modal, View, Text, TouchableOpacity, StyleSheet,
  Image, Clipboard,
} from 'react-native';
import Svg, { Path, Circle, G } from 'react-native-svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, radii, spacing, fontSizes } from '../theme';

// ── Social icon SVGs ───────────────────────────────────────────────────────

const XSvg = () => (
  <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
    <Path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.747l7.73-8.835L1.254 2.25H8.08l4.253 5.622L18.244 2.25z" fill="#000" />
  </Svg>
);

const InstagramSvg = () => (
  <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
    <Path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069z" fill="url(#ig_grad)" />
    <Circle cx="12" cy="12" r="3.5" stroke="#fff" strokeWidth={1.5} />
    <Circle cx="18.406" cy="5.595" r="1.2" fill="#fff" />
    <G>
      <Path d="M0 0" />
    </G>
  </Svg>
);

const WhatsAppSvg = () => (
  <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
    <Path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" fill="#25D366" />
    <Path d="M12 0C5.373 0 0 5.373 0 12c0 2.136.562 4.14 1.546 5.876L0 24l6.302-1.516A11.951 11.951 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.923 0-3.73-.497-5.31-1.367l-.38-.214-3.74.9.956-3.63-.248-.396A9.985 9.985 0 012 12c0-5.514 4.486-10 10-10s10 4.486 10 10-4.486 10-10 10z" fill="#25D366" />
  </Svg>
);

const TelegramSvg = () => (
  <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
    <Circle cx="12" cy="12" r="12" fill="#2AABEE" />
    <Path d="M5.5 11.8l12.1-4.7c.6-.2 1.1.1.9.8l-2.1 9.7c-.1.7-.6.8-1.1.5l-3-2.2-1.4 1.4c-.2.2-.4.2-.6.1l.4-3.3 5.5-5c.2-.2 0-.3-.3-.1L7.3 13.5l-1.8-.6c-.7-.2-.7-.7.5-1.1z" fill="#fff" />
  </Svg>
);

const CopySvg = () => (
  <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
    <Path d="M8 4v12a2 2 0 002 2h8a2 2 0 002-2V7.5L15.5 4H8z" stroke={colors.primary} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M16 4v4h4M4 8v12a2 2 0 002 2h9" stroke={colors.primary} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const CloseSvg = () => (
  <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
    <Path d="M18 6L6 18M6 6l12 12" stroke={colors.textPrimary} strokeWidth={2} strokeLinecap="round" />
  </Svg>
);

// ── Props ──────────────────────────────────────────────────────────────────

interface Props {
  visible: boolean;
  onClose: () => void;
  designId?: string;
  thumbnails?: any[];
}

// ── Component ──────────────────────────────────────────────────────────────

export const ShareModal: React.FC<Props> = ({
  visible, onClose, designId = 'azeem-1289f41', thumbnails = [],
}) => {
  const insets = useSafeAreaInsets();
  const shareUrl = 'example.invalid/share/demo';

  const handleCopy = () => {
    Clipboard.setString('https://' + shareUrl);
  };

  const socials = [
    { key: 'x', icon: <XSvg />, bg: '#000', label: 'X' },
    { key: 'ig', icon: <InstagramSvg />, bg: '#E1306C', label: 'Instagram' },
    { key: 'wa', icon: <WhatsAppSvg />, bg: '#25D366', label: 'WhatsApp' },
    { key: 'tg', icon: <TelegramSvg />, bg: '#2AABEE', label: 'Telegram' },
  ];

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={s.overlay}>
        <View style={[s.sheet, { paddingBottom: Math.max(insets.bottom, spacing.lg) }]}>
          <View style={s.handle} />

          {/* Header */}
          <View style={s.headerRow}>
            <TouchableOpacity onPress={onClose} style={s.closeBtn}><CloseSvg /></TouchableOpacity>
            <Text style={s.title}>ركن ضيافة - #{designId}</Text>
            <View style={{ width: 36 }} />
          </View>

          {/* Product thumbnails */}
          {thumbnails.length > 0 && (
            <View style={s.thumbRow}>
              {thumbnails.slice(0, 3).map((src, i) => (
                <Image key={i} source={src} style={s.thumb} resizeMode="cover" />
              ))}
            </View>
          )}

          <View style={s.divider} />

          {/* Share link */}
          <View style={s.section}>
            <Text style={s.sectionLabel}>رابط المشاركة</Text>
            <View style={s.linkRow}>
              <TouchableOpacity onPress={handleCopy} style={s.copyBtn}>
                <CopySvg />
              </TouchableOpacity>
              <Text style={s.linkTxt}>{shareUrl}</Text>
            </View>
          </View>

          <View style={s.orRow}>
            <View style={s.orLine} />
            <Text style={s.orTxt}>أو</Text>
            <View style={s.orLine} />
          </View>

          {/* Social icons */}
          <View style={s.socialsRow}>
            {socials.map(sc => (
              <TouchableOpacity key={sc.key} style={[s.socialBtn, { backgroundColor: sc.bg }]} activeOpacity={0.85}>
                {sc.icon}
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </View>
    </Modal>
  );
};

const s = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', justifyContent: 'flex-end' },
  sheet: {
    backgroundColor: colors.white,
    borderTopLeftRadius: radii.xxl,
    borderTopRightRadius: radii.xxl,
    paddingBottom: spacing.xxl,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 20,
  },
  handle: { width: 36, height: 4, borderRadius: 2, backgroundColor: colors.border, alignSelf: 'center', marginTop: spacing.md, marginBottom: spacing.sm },
  headerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: spacing.lg, paddingVertical: spacing.md },
  closeBtn: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: fontSizes.md, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary, textAlign: 'center', flex: 1 },
  thumbRow: { flexDirection: 'row', paddingHorizontal: spacing.lg, gap: spacing.sm, marginBottom: spacing.md },
  thumb: { width: 72, height: 72, borderRadius: radii.md, backgroundColor: colors.surface },
  divider: { height: 1, backgroundColor: colors.borderSoft, marginHorizontal: spacing.lg },
  section: { paddingHorizontal: spacing.lg, paddingVertical: spacing.md },
  sectionLabel: { fontSize: fontSizes.sm, fontFamily: 'Tajawal_700Bold', color: colors.textSecondary, textAlign: 'right', marginBottom: spacing.sm },
  linkRow: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    backgroundColor: colors.surface, borderRadius: radii.md,
    borderWidth: 1, borderColor: colors.border,
    paddingHorizontal: spacing.md, paddingVertical: spacing.sm,
  },
  linkTxt: { fontSize: fontSizes.sm, color: colors.textSecondary, fontFamily: 'Tajawal_400Regular', flex: 1, textAlign: 'right' },
  copyBtn: { padding: spacing.xs },
  orRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: spacing.lg, marginVertical: spacing.sm },
  orLine: { flex: 1, height: 1, backgroundColor: colors.border },
  orTxt: { fontSize: fontSizes.sm, color: colors.textMuted, fontFamily: 'Tajawal_400Regular', marginHorizontal: spacing.md },
  socialsRow: { flexDirection: 'row', justifyContent: 'center', gap: spacing.lg, paddingHorizontal: spacing.lg, paddingVertical: spacing.md },
  socialBtn: { width: 52, height: 52, borderRadius: 26, alignItems: 'center', justifyContent: 'center' },
});
