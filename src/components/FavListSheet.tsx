import React, { useState } from 'react';
import {
  Modal, View, Text, TouchableOpacity, FlatList, Image,
  StyleSheet, TextInput, KeyboardAvoidingView, Platform,
} from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { colors, radii, spacing, fontSizes, shadow } from '../theme';
import { FAVORITES } from '../data/mock';

const XSvg = ({ size = 18, color = colors.textPrimary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M18 6L6 18M6 6l12 12" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
  </Svg>
);
const HeartOutlineSvg = ({ size = 18, color = colors.textMuted }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

interface Props {
  visible: boolean;
  onClose: () => void;
  onSave?: (albumId: string) => void;
}

export const FavListSheet: React.FC<Props> = ({ visible, onClose, onSave }) => {
  const [albums, setAlbums] = useState(FAVORITES);
  const [showAdd, setShowAdd] = useState(false);
  const [newName, setNewName] = useState('');

  const handleAdd = () => {
    if (!newName.trim()) return;
    const newAlbum = {
      id: `fav-${Date.now()}`,
      title: newName.trim(),
      savedCount: 1,
      coverImages: [],
    };
    setAlbums((prev) => [newAlbum, ...prev]);
    setNewName('');
    setShowAdd(false);
  };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <TouchableOpacity style={styles.overlay} onPress={onClose} activeOpacity={1} />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.sheetWrap}
      >
        <View style={styles.sheet}>
          {/* Handle */}
          <View style={styles.handle} />

          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <Text style={styles.closeTxt}>✕</Text>
            </TouchableOpacity>
            <Text style={styles.sheetTitle}>قوائم المفضلة</Text>
            <TouchableOpacity onPress={() => setShowAdd(true)} style={styles.addBtn}>
              <Text style={styles.addTxt}>+</Text>
            </TouchableOpacity>
          </View>

          {/* Add new album inline */}
          {showAdd && (
            <View style={styles.addRow}>
              <TextInput
                style={styles.input}
                value={newName}
                onChangeText={setNewName}
                placeholder="اسم القائمة"
                placeholderTextColor={colors.textMuted}
                textAlign="right"
                autoFocus
              />
              <TouchableOpacity onPress={handleAdd} style={styles.saveBtn}>
                <Text style={styles.saveTxt}>حفظ</Text>
              </TouchableOpacity>
            </View>
          )}

          {/* Albums list */}
          <FlatList
            data={albums}
            keyExtractor={(a) => a.id}
            style={{ maxHeight: 340 }}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.albumRow}
                onPress={() => { onSave?.(item.id); onClose(); }}
                activeOpacity={0.75}
              >
                {/* Thumbnail */}
                {item.coverImages?.[0] ? (
                  <Image source={{ uri: item.coverImages[0] }} style={styles.thumb} />
                ) : (
                  <View style={[styles.thumb, styles.thumbEmpty]}>
                    <HeartOutlineSvg size={18} color={colors.textMuted} />
                  </View>
                )}
                <View style={styles.albumInfo}>
                  <Text style={styles.albumName}>{item.title}</Text>
                  <Text style={styles.albumCount}>{item.savedCount} حفظ</Text>
                </View>
                <Text style={styles.chevron}>›</Text>
              </TouchableOpacity>
            )}
            ItemSeparatorComponent={() => <View style={styles.sep} />}
          />
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
  },
  sheetWrap: {
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: colors.white,
    borderTopLeftRadius: radii.xxl,
    borderTopRightRadius: radii.xxl,
    paddingBottom: 32,
    ...shadow.card,
  },
  handle: {
    width: 40, height: 4, borderRadius: 2,
    backgroundColor: colors.border,
    alignSelf: 'center', marginTop: spacing.md, marginBottom: spacing.sm,
  },
  header: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: spacing.lg, paddingVertical: spacing.md,
    borderBottomWidth: 1, borderBottomColor: colors.border,
  },
  sheetTitle: {
    flex: 1, fontSize: fontSizes.lg, fontFamily: 'Tajawal_800ExtraBold',
    color: colors.textPrimary, textAlign: 'center',
  },
  closeBtn: { width: 32, height: 32, alignItems: 'center', justifyContent: 'center' },
  closeTxt: { fontSize: 16, color: colors.textSecondary },
  addBtn: {
    width: 32, height: 32, borderRadius: 16,
    backgroundColor: colors.primarySoft,
    alignItems: 'center', justifyContent: 'center',
  },
  addTxt: { fontSize: 22, color: colors.primary, lineHeight: 26 },
  addRow: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: spacing.lg, paddingVertical: spacing.sm, gap: spacing.sm,
    borderBottomWidth: 1, borderBottomColor: colors.border,
  },
  input: {
    flex: 1, borderWidth: 1, borderColor: colors.border,
    borderRadius: radii.md, paddingHorizontal: spacing.md, paddingVertical: spacing.sm,
    fontSize: fontSizes.md, color: colors.textPrimary, textAlign: 'right',
  },
  saveBtn: {
    paddingHorizontal: spacing.lg, paddingVertical: spacing.sm,
    backgroundColor: colors.primary, borderRadius: radii.md,
  },
  saveTxt: { color: colors.white, fontFamily: 'Tajawal_700Bold', fontSize: fontSizes.sm },
  albumRow: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: spacing.lg, paddingVertical: spacing.md, gap: spacing.md,
  },
  thumb: { width: 52, height: 52, borderRadius: radii.md, overflow: 'hidden' },
  thumbEmpty: {
    backgroundColor: colors.surface,
    alignItems: 'center', justifyContent: 'center',
  },
  albumInfo: { flex: 1 },
  albumName: { fontSize: fontSizes.md, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary, textAlign: 'right' },
  albumCount: { fontSize: fontSizes.sm, color: colors.textSecondary, textAlign: 'right', marginTop: 2 },
  chevron: { fontSize: 20, color: colors.textMuted },
  sep: { height: 1, backgroundColor: colors.border, marginHorizontal: spacing.lg },
});
