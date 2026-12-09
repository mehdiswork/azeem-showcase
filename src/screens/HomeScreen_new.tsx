import React, { useState, useRef, useEffect } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, FlatList,
  Image, Dimensions, ImageSourcePropType, StatusBar,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path, Circle, Rect } from 'react-native-svg';
import { colors, radii, spacing, fontSizes, shadow } from '../theme';
import { PLACES, MOCK_USER } from '../data/mock';
import type { TabScreenProps } from '../navigation/types';

const { width: SW } = Dimensions.get('window');
const HERO_H = Math.round(SW * 0.68);