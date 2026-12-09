import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ImageBackground,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Keyboard,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, radii, spacing, fontSizes } from '../theme';

interface Props {
  onBack?: () => void;
  children: React.ReactNode;
  /** Optional right-side button content (defaults to a forward chevron). */
  forwardDisabled?: boolean;
  hideTopForward?: boolean;
  onForward?: () => void;
}

/**
 * Hero image + brand backdrop with a white rounded-top bottom sheet
 * used by all auth flow screens (Phone, Otp, ProfileSetup, LocationPermission).
 */
export const AuthLayout: React.FC<Props> = ({
  children,
  onForward,
  forwardDisabled,
  hideTopForward,
}) => {
  const insets = useSafeAreaInsets();
  const [kbVisible, setKbVisible] = useState(false);

  useEffect(() => {
    const showEvt = Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow';
    const hideEvt = Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide';
    const s = Keyboard.addListener(showEvt, () => setKbVisible(true));
    const h = Keyboard.addListener(hideEvt, () => setKbVisible(false));
    return () => { s.remove(); h.remove(); };
  }, []);

  return (
    <ImageBackground
      source={require('../../assets/showcase-illustration.png')}
      style={styles.bg}
      resizeMode="cover"
    >
      <LinearGradient
        colors={['rgba(80,10,30,0.30)', 'rgba(60,5,20,0.55)', 'rgba(30,0,10,0.80)']}
        locations={[0, 0.45, 1]}
        style={StyleSheet.absoluteFill}
      />

      {/* Brand — collapses when keyboard is open */}
      {!kbVisible && (
        <View style={[styles.safe, { paddingTop: insets.top }]}>
          <View style={styles.brandWrap}>
            <Text style={styles.brand}>أعـزم</Text>
          </View>
        </View>
      )}

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.sheetWrap}
      >
        <View style={[styles.sheet, kbVisible && { flex: 1, paddingTop: insets.top }]}>
          {/* Drag handle */}
          <View style={styles.handle} />
          {!hideTopForward && (
            <TouchableOpacity
              onPress={onForward}
              disabled={forwardDisabled}
              hitSlop={10}
              style={[styles.fwd, forwardDisabled && { opacity: 0.4 }]}
            >
              <Text style={styles.fwdTxt}>›</Text>
            </TouchableOpacity>
          )}
          <ScrollView
            style={{ flex: 1 }}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={[
              styles.content,
              { paddingTop: kbVisible ? spacing.xxl : 120 },
            ]}
            showsVerticalScrollIndicator={false}
          >
            {children}
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  bg: { flex: 1, backgroundColor: '#3A0F1C' },
  safe: { alignItems: 'center' },
  brandWrap: { marginTop: spacing.xl, alignItems: 'center' },
  brand: { color: colors.white, fontSize: 34, fontFamily: 'Tajawal_700Bold', letterSpacing: 1 },

  sheetWrap: { flex: 1, justifyContent: 'flex-end' },
  sheet: {
    backgroundColor: colors.white,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    height: '72%',
    paddingTop: spacing.sm,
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
  fwd: {
    position: 'absolute',
    top: spacing.md,
    right: spacing.md,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fwdTxt: { color: colors.primary, fontSize: 22, fontFamily: 'Tajawal_700Bold', marginTop: -2 },
  content: { flexGrow: 1, padding: spacing.xl, paddingBottom: spacing.xxl },
});
