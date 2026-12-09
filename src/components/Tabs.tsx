import React from 'react';
import { ScrollView, TouchableOpacity, Text, View, StyleSheet } from 'react-native';
import { colors, spacing, fontSizes } from '../theme';

interface Props {
  tabs: string[];
  activeIndex: number;
  onChange: (i: number) => void;
}

export const Tabs: React.FC<Props> = ({ tabs, activeIndex, onChange }) => (
  <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
    {tabs.map((t, i) => {
      const active = i === activeIndex;
      return (
        <TouchableOpacity key={t} onPress={() => onChange(i)} style={styles.tab}>
          <Text style={[styles.label, active && { color: colors.primary, fontFamily: 'Tajawal_700Bold' }]}>{t}</Text>
          {active && <View style={styles.underline} />}
        </TouchableOpacity>
      );
    })}
  </ScrollView>
);

const styles = StyleSheet.create({
  row: { paddingHorizontal: spacing.lg, gap: spacing.lg },
  tab: { paddingVertical: spacing.md, alignItems: 'center' },
  label: { fontSize: fontSizes.md, color: colors.textSecondary },
  underline: {
    height: 3, width: '100%', backgroundColor: colors.primary,
    marginTop: spacing.xs, borderRadius: 3,
  },
});
