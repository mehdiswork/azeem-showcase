import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput,
} from 'react-native';
import Svg, { Path, Circle, Line } from 'react-native-svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, radii, spacing, fontSizes, shadow } from '../theme';
import type { RootStackScreenProps } from '../navigation/types';

const XSvg = ({ size = 18, color = colors.textPrimary }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Line x1="18" y1="6" x2="6" y2="18" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
    <Line x1="6" y1="6" x2="18" y2="18" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
  </Svg>
);
const ChevRightSvg = ({ size = 16, color = colors.textMuted }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M9 18l6-6-6-6" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);
const ChevDownSvg = ({ size = 16, color = colors.textMuted }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M6 9l6 6 6-6" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);
const ChevUpSvg = ({ size = 16, color = colors.textMuted }: { size?: number; color?: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M18 15l-6-6-6 6" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const REASONS = [
  { id: 'r1', label: '\u0627\u0644\u0636\u064a\u0627\u0641\u0629 \u0623\u0644\u063a\u064a\u062a \u0648\u0645\u0627 \u0639\u0627\u062f \u0641\u064a \u062d\u0627\u062c\u0629 \u0644\u0644\u0645\u0643\u0627\u0646' },
  { id: 'r2', label: '\u062a\u0645 \u0627\u0644\u062d\u062c\u0632 \u0639\u0646 \u0637\u0631\u064a\u0642 \u0627\u0644\u062e\u0637\u0623' },
  { id: 'r3', label: '\u0645\u0648\u0639\u062f \u0623\u0648 \u0648\u0642\u062a \u0627\u0644\u0636\u064a\u0627\u0641\u0629 \u062a\u063a\u064a\u0651\u0631' },
  { id: 'r4', label: '\u0639\u062f\u062f \u0627\u0644\u0636\u064a\u0648\u0641 \u062a\u063a\u064a\u0651\u0631 \u0648\u0627\u0644\u0645\u0643\u0627\u0646 \u0645\u0627 \u0639\u0627\u062f \u0645\u0646\u0627\u0633\u0628' },
];

export const CancelBookingScreen: React.FC<RootStackScreenProps<'CancelBooking'>> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [selected, setSelected] = useState<string | null>(null);
  const [otherExpanded, setOtherExpanded] = useState(false);
  const [otherText, setOtherText] = useState('');

  const canSubmit = selected !== null && (selected !== 'other' || otherText.trim().length > 0);

  const handleSubmit = () => {
    navigation.navigate('CancelConfirm');
  };

  return (
    <View style={[s.root, { paddingBottom: insets.bottom }]}>
      <View style={s.handle} />

      {/* HEADER */}
      <View style={s.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={s.closeBtn}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
          <XSvg size={18} color={colors.destructive} />
        </TouchableOpacity>
        <Text style={s.headerTitle}>{String.fromCharCode(1573,1604,1594,1575,1569,32,1575,1604,1581,1580,1586)}</Text>
        <View style={{ width: 36 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: spacing.lg, paddingBottom: 120 }}>
        <Text style={s.subtitle}>
          {String.fromCharCode(1610,1585,1580,1609,32,1578,1581,1583,1610,1583,32,1587,1576,1576,32,1575,1604,1594,1575,1569,32,1575,1604,1581,1580,1586,32,1567)}
        </Text>

        {/* Reasons */}
        <View style={s.card}>
          {REASONS.map((r, idx) => (
            <View key={r.id}>
              {idx > 0 && <View style={s.divider} />}
              <TouchableOpacity
                style={s.reasonRow}
                onPress={() => setSelected(r.id)}
                activeOpacity={0.7}>
                <ChevRightSvg size={16} color={selected === r.id ? colors.primary : colors.textMuted} />
                <Text style={[s.reasonTxt, selected === r.id && s.reasonTxtSelected]}>
                  {r.label}
                </Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>

        {/* Other reason expandable */}
        <View style={[s.card, { marginTop: spacing.sm }]}>
          <TouchableOpacity
            style={s.reasonRow}
            onPress={() => { setSelected('other'); setOtherExpanded(v => !v); }}
            activeOpacity={0.7}>
            {otherExpanded
              ? <ChevUpSvg size={16} color={selected === 'other' ? colors.primary : colors.textMuted} />
              : <ChevDownSvg size={16} color={selected === 'other' ? colors.primary : colors.textMuted} />}
            <Text style={[s.reasonTxt, selected === 'other' && s.reasonTxtSelected]}>
              {String.fromCharCode(1587,1576,1576,32,1570,1582,1585)}
            </Text>
          </TouchableOpacity>
          {otherExpanded && (
            <TextInput
              style={s.textInput}
              multiline
              numberOfLines={3}
              placeholder={String.fromCharCode(1575,1603,1578,1576,32,1587,1576,1576,32,1575,1604,1573,1604,1594,1575,1569,32,1576,1575,1582,1578,1589,1575,1585,46,46,46)}
              placeholderTextColor={colors.textMuted}
              textAlign="right"
              value={otherText}
              onChangeText={setOtherText}
            />
          )}
        </View>
      </ScrollView>

      {/* CTA */}
      <View style={[s.footer, { paddingBottom: Math.max(insets.bottom, spacing.lg) }]}>
        <TouchableOpacity
          style={[s.cta, !canSubmit && s.ctaDisabled]}
          activeOpacity={canSubmit ? 0.8 : 1}
          onPress={canSubmit ? handleSubmit : undefined}>
          <Text style={s.ctaTxt}>
            {String.fromCharCode(1578,1575,1604,1610,32,1587,1576,1576,32,1575,1604,1573,1604,1594,1575,1569)}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.white },
  handle: {
    width: 40, height: 4, backgroundColor: colors.border,
    borderRadius: 2, alignSelf: 'center', marginTop: 8, marginBottom: 4,
  },
  header: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: spacing.lg, paddingVertical: spacing.md,
    borderBottomWidth: 1, borderBottomColor: colors.border,
  },
  closeBtn: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center',
    backgroundColor: '#FEE2E2', borderRadius: 18 },
  headerTitle: {
    flex: 1, textAlign: 'center',
    fontSize: fontSizes.lg, fontFamily: 'Tajawal_700Bold', color: colors.textPrimary,
  },
  subtitle: {
    fontSize: fontSizes.md, color: colors.textSecondary,
    textAlign: 'right', marginTop: spacing.xl, marginBottom: spacing.md,
    fontFamily: 'Tajawal_500Medium',
  },
  card: {
    backgroundColor: colors.white, borderRadius: radii.lg,
    paddingHorizontal: spacing.md, ...shadow.card,
  },
  divider: { height: 1, backgroundColor: colors.border },
  reasonRow: {
    flexDirection: 'row', alignItems: 'center', gap: spacing.sm,
    paddingVertical: spacing.md + 2, paddingHorizontal: spacing.xs,
  },
  reasonTxt: {
    flex: 1, textAlign: 'right',
    fontSize: fontSizes.md, color: colors.textPrimary,
  },
  reasonTxtSelected: { color: colors.primary, fontFamily: 'Tajawal_700Bold' },
  textInput: {
    borderWidth: 1, borderColor: colors.border, borderRadius: radii.md,
    padding: spacing.md, marginBottom: spacing.md,
    fontSize: fontSizes.md, color: colors.textPrimary,
    minHeight: 80, textAlignVertical: 'top', textAlign: 'right',
  },
  footer: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    backgroundColor: colors.white,
    paddingHorizontal: spacing.lg, paddingTop: spacing.md,
    borderTopWidth: 1, borderTopColor: colors.border,
  },
  cta: {
    backgroundColor: colors.destructive,
    paddingVertical: spacing.md + 2,
    borderRadius: radii.lg, alignItems: 'center',
  },
  ctaDisabled: { opacity: 0.45 },
  ctaTxt: { fontSize: fontSizes.md, fontFamily: 'Tajawal_700Bold', color: colors.white },
});
