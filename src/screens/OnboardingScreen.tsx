import React, { useEffect } from 'react';
import { View, Image, StyleSheet, StatusBar } from 'react-native';
import { colors } from '../theme';
import type { RootStackScreenProps } from '../navigation/types';

const LOGO = require('../../assets/showcase-icon.png');

export const OnboardingScreen: React.FC<RootStackScreenProps<'Onboarding'>> = ({ navigation }) => {
  useEffect(() => {
    const t = setTimeout(() => {
      // Navigate to welcome / onboarding slides
    }, 1500);
    return () => clearTimeout(t);
  }, [navigation]);

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor={colors.primaryDark} />
      <Image source={LOGO} style={styles.logo} resizeMode="contain" />
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: { width: 160, height: 80 },
});
