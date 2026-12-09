import React, { useEffect } from 'react';
import { View, Image, StyleSheet, StatusBar } from 'react-native';
import type { RootStackScreenProps } from '../navigation/types';

export const SplashScreen: React.FC<RootStackScreenProps<'Splash'>> = ({ navigation }) => {
  useEffect(() => {
    const t = setTimeout(() => navigation.replace('Onboarding'), 2000);
    return () => clearTimeout(t);
  }, [navigation]);
  return (
    <View style={styles.wrap}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      <Image
        source={require('../../assets/showcase-icon.png')}
        style={styles.img}
        resizeMode="cover"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: '#7A0032' },
  img: { width: '100%', height: '100%' },
});
