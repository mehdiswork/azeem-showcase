import React from 'react';
import { ScrollView, TouchableOpacity, Text, View, StyleSheet } from 'react-native';
import { colors, radii, spacing, fontSizes } from '../theme';

interface Chip {
  label: string;
  icon?: string;
  active?: boolean;
  badge?: number;
}

interface Props {
  chips: Chip[];
  onPress?: (i: number) => void;
}

export const FilterChips: React.FC<Props> = ({ chips, onPress }) => {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.row}
    >
      {chips.map((c, i) => (
        <TouchableOpacity
          key={`${c.label}-${i}`}
          onPress={() => onPress?.(i)}
          activeOpacity={0.8}
          style={[
            styles.chip,
            c.active
              ? { backgroundColor: colors.primarySoft, borderColor: colors.primary }
              : { backgroundColor: colors.white, borderColor: colors.border },
          ]}
        >
          {c.icon && <Text style={styles.icon}>{c.icon}</Text>}
          <Text style={[styles.label, c.active && { color: colors.primary, fontFamily: 'Tajawal_700Bold' }]}>
            {c.label}
          </Text>
          {c.badge ? (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>({c.badge})</Text>
            </View>
          ) : null}
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  row: { paddingHorizontal: spacing.lg, gap: spacing.sm, paddingVertical: spacing.sm },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: 8,
    borderRadius: radii.pill,
    borderWidth: 1,
    gap: 6,
  },
  icon: { fontSize: 13 },
  label: { fontSize: fontSizes.sm, color: colors.textPrimary },
  badge: { marginLeft: 4 },
  badgeText: { fontSize: fontSizes.sm, color: colors.primary, fontFamily: 'Tajawal_700Bold' },
});
