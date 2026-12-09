import React, { useState } from 'react';
import {
  Modal, View, Text, TouchableOpacity, StyleSheet,
  TextInput, Image,
} from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, radii, spacing, fontSizes } from '../theme';

const CloseSvg = () => (
  <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
    <Path d="M18 6L6 18M6 6l12 12" stroke={colors.textPrimary} strokeWidth={2} strokeLinecap="round" />
  </Svg>
);

interface Props {
  visible: boolean;
  onClose: () => void;
  onSave: (name: string) => void;
  designId?: string;
  thumbnails?: any[];
}

export const SaveDesignModal: React.FC<Props> = ({
  visible, onClose, onSave, designId = 'azeem-1289f41', thumbnails = [],
}) => {
  const insets = useSafeAreaInsets();
  const [name, setName] = useState('');

  const handleSave = () => {
    onSave(name || 'ركن أنيق');
    setName('');
    onClose();
  };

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

          {/* Thumbnail grid */}
          {thumbnails.length > 0 && (
            <View style={s.thumbRow}>
              {thumbnails.slice(0, 3).map((src, i) => (
                <Image key={i} source={src} style={s.thumb} resizeMode="cover" />
              ))}
              {thumbnails.length > 3 && (
                <View style={s.moreThumb}>
                  <Text style={s.moreTxt}>+{thumbnails.length - 3}</Text>
                </View>
              )}
            </View>
          )}

          {/* Description input */}
          <View style={s.inputSection}>
            <Text style={s.inputLabel}>وصف الركن</Text>
            <TextInput
              style={s.input}
              value={name}
              onChangeText={setName}
              placeholder="مثال: ركن مناسب عشاء"
              placeholderTextColor={colors.textMuted}
              textAlign="right"
            />
          </View>

          {/* Save button */}
          <TouchableOpacity
            style={s.saveBtn}
            onPress={handleSave}
            activeOpacity={0.85}
          >
            <Text style={s.saveTxt}>حفظ</Text>
          </TouchableOpacity>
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
  moreThumb: { width: 72, height: 72, borderRadius: radii.md, backgroundColor: colors.surface, alignItems: 'center', justifyContent: 'center' },
  moreTxt: { fontSize: fontSizes.lg, fontFamily: 'Tajawal_700Bold', color: colors.textSecondary },
  inputSection: { paddingHorizontal: spacing.lg, paddingBottom: spacing.md },
  inputLabel: { fontSize: fontSizes.sm, fontFamily: 'Tajawal_700Bold', color: colors.textSecondary, textAlign: 'right', marginBottom: spacing.xs },
  input: {
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    fontSize: fontSizes.md,
    fontFamily: 'Tajawal_400Regular',
    color: colors.textPrimary,
    textAlign: 'right',
  },
  saveBtn: {
    backgroundColor: colors.primary,
    borderRadius: radii.pill,
    paddingVertical: spacing.md + 2,
    marginHorizontal: spacing.lg,
    marginTop: spacing.sm,
    alignItems: 'center',
  },
  saveTxt: { color: colors.white, fontSize: fontSizes.md, fontFamily: 'Tajawal_700Bold' },
});
