import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal, StatusBar } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, spacing, fontSizes, radii } from '../theme';
import { Button } from '../components/Button';
import type { RootStackScreenProps } from '../navigation/types';

export const LocationPermissionScreen: React.FC<RootStackScreenProps<'LocationPermission'>> = ({
  navigation,
}) => {
  const insets = useSafeAreaInsets();
  const [modalVisible, setModalVisible] = useState(false);

  const proceed = () => {
    setModalVisible(false);
    navigation.navigate('CitySelect');
  };

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <StatusBar barStyle="dark-content" />

      {/* Brand */}
      <View style={styles.brandWrap}>
        <Text style={styles.brand}>أعـزم</Text>
      </View>

      {/* Content card area */}
      <View style={styles.card}>
        {/* drag handle */}
        <View style={styles.handle} />

        <View style={styles.content}>
          <Text style={styles.title}>السماح بالوصول إلى موقعك</Text>
          <Text style={styles.subtitle}>
            نحتاج معرفة موقعك لعرض أماكن الضيافة القريبة منك.
          </Text>

          {/* Map illustration */}
          <View style={styles.mapBox}>
            <View style={styles.mapInner}>
              <View style={styles.mapRow} />
              <View style={styles.mapRow} />
              <View style={styles.mapRow} />
            </View>
            <View style={styles.pinCircle}>
              <View style={styles.pinHead} />
              <View style={styles.pinTail} />
            </View>
          </View>

          <View style={{ flex: 1 }} />

          <Text style={styles.legal}>
            بالمتابعة، فإنك توافق على{' '}
            <Text style={styles.legalLink}>شروط الخدمة وسياسة الخصوصية</Text>
            {' '}الخاصة بنا.
          </Text>
          <View style={{ height: spacing.md }} />
          <Button title="تأكيد و متابعة" onPress={() => setModalVisible(true)} />
          <TouchableOpacity onPress={proceed} style={styles.skipBtn}>
            <Text style={styles.skipTxt}>تخطي</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* iOS-style location permission modal */}
      <Modal transparent visible={modalVisible} animationType="fade" statusBarTranslucent>
        <View style={modal.backdrop}>
          <View style={modal.card}>
            <Text style={modal.title}>Allow "أعزم" to use your location?</Text>
            <Text style={modal.body}>
              يستخدم التطبيق موقعك لعرض أفضل مزودي الخدمات القريبين منك.
            </Text>
            <View style={modal.divider} />
            <TouchableOpacity style={modal.btn} onPress={proceed}>
              <Text style={modal.btnTxt}>Allow While Using App</Text>
            </TouchableOpacity>
            <View style={modal.divider} />
            <TouchableOpacity style={modal.btn} onPress={proceed}>
              <Text style={modal.btnTxt}>Allow Once</Text>
            </TouchableOpacity>
            <View style={modal.divider} />
            <TouchableOpacity style={modal.btn} onPress={() => setModalVisible(false)}>
              <Text style={[modal.btnTxt, { color: '#FF3B30' }]}>Don't Allow</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  brandWrap: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
  },
  brand: {
    color: colors.primary,
    fontSize: 34,
    fontFamily: 'Tajawal_700Bold',
    letterSpacing: 1,
  },
  card: {
    flex: 1,
    backgroundColor: colors.white,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
  },
  handle: {
    alignSelf: 'center',
    width: 48,
    height: 4,
    borderRadius: 999,
    backgroundColor: colors.border,
    marginTop: spacing.sm,
    marginBottom: 2,
  },
  content: {
    flex: 1,
    padding: spacing.xl,
    paddingBottom: spacing.xxl,
  },
  title: {
    fontSize: 28,
    fontFamily: 'Tajawal_800ExtraBold',
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: spacing.sm,
    marginTop: spacing.lg,
  },
  subtitle: {
    fontSize: fontSizes.md,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.xl,
    lineHeight: 22,
  },
  mapBox: {
    marginHorizontal: spacing.lg,
    height: 180,
    borderRadius: radii.xl,
    backgroundColor: '#E4EDD9',
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mapInner: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'space-around',
    paddingVertical: 16,
  },
  mapRow: {
    height: 1,
    backgroundColor: 'rgba(160,180,130,0.5)',
    marginHorizontal: 12,
  },
  pinCircle: { alignItems: 'center' },
  pinHead: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.primary,
    borderWidth: 4,
    borderColor: colors.white,
  },
  pinTail: {
    width: 0,
    height: 0,
    borderLeftWidth: 7,
    borderRightWidth: 7,
    borderTopWidth: 12,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: colors.primary,
    marginTop: -2,
  },
  legal: {
    fontSize: fontSizes.sm,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: spacing.sm,
  },
  legalLink: {
    color: colors.primary,
    fontFamily: 'Tajawal_700Bold',
  },
  skipBtn: {
    alignItems: 'center',
    paddingVertical: spacing.md,
  },
  skipTxt: {
    color: colors.primary,
    fontFamily: 'Tajawal_700Bold',
    fontSize: fontSizes.md,
  },
});

const modal = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
  },
  card: {
    width: '100%',
    maxWidth: 320,
    backgroundColor: 'rgba(245,245,250,0.98)',
    borderRadius: 14,
    overflow: 'hidden',
    paddingTop: spacing.xl,
    paddingBottom: spacing.sm,
  },
  title: {
    fontSize: fontSizes.md,
    fontFamily: 'Tajawal_700Bold',
    color: '#000',
    textAlign: 'center',
    paddingHorizontal: spacing.xl,
  },
  body: {
    fontSize: fontSizes.sm,
    color: '#555',
    textAlign: 'center',
    marginTop: 6,
    paddingHorizontal: spacing.xl,
    lineHeight: 18,
    marginBottom: spacing.lg,
  },
  divider: { height: 0.5, backgroundColor: '#C7C7CC' },
  btn: { paddingVertical: 14, alignItems: 'center' },
  btnTxt: { color: '#007AFF', fontSize: fontSizes.md, fontFamily: 'Tajawal_500Medium' },
});