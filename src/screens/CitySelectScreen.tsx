import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, TextInput } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, radii, spacing, fontSizes } from '../theme';
import { Button } from '../components/Button';
import { Header } from '../components/Header';
import { SAUDI_CITIES } from '../data/mock';
import type { RootStackScreenProps } from '../navigation/types';

export const CitySelectScreen: React.FC<RootStackScreenProps<'CitySelect'>> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [selected, setSelected] = useState<string | null>('الرياض');
  const [query, setQuery] = useState('');
  const filtered = SAUDI_CITIES.filter((c) => c.includes(query));

  return (
    <View style={[styles.safe, { paddingTop: insets.top }]}>
      <Header title="اختر المدينة" onBack={() => navigation.goBack()} />
      <View style={styles.content}>
        <TextInput
          placeholder="ابحث عن مدينة"
          placeholderTextColor={colors.textMuted}
          value={query}
          onChangeText={setQuery}
          textAlign="right"
          style={styles.search}
        />
        <FlatList
          data={filtered}
          keyExtractor={(it) => it}
          renderItem={({ item }) => {
            const isSel = item === selected;
            return (
              <TouchableOpacity onPress={() => setSelected(item)} style={styles.row}>
                <Text style={styles.label}>{item}</Text>
                <View style={[styles.radio, isSel && styles.radioOn]}>
                  {isSel && <View style={styles.radioDot} />}
                </View>
              </TouchableOpacity>
            );
          }}
        />
        <Button title="تأكيد" disabled={!selected} onPress={() => navigation.replace('Main')} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.surface },
  content: { flex: 1, padding: spacing.lg },
  search: {
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    paddingHorizontal: spacing.md,
    height: 48,
    fontSize: fontSizes.md, color: colors.textPrimary,
    marginBottom: spacing.md,
    textAlign: 'right',
  },
  row: {
    flexDirection: 'row', alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: 1, borderBottomColor: colors.border,
  },
  label: { flex: 1, textAlign: 'right', fontSize: fontSizes.lg, color: colors.textPrimary },
  radio: {
    width: 22, height: 22, borderRadius: 11,
    borderWidth: 2, borderColor: colors.border,
    marginLeft: spacing.md,
    marginRight: spacing.md,
    alignItems: 'center', justifyContent: 'center',
  },
  radioOn: { borderColor: colors.primary },
  radioDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: colors.primary },
});
