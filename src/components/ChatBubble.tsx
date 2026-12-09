import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, radii, spacing, fontSizes, shadow } from '../theme';

interface Props {
  text: string;
  isUser?: boolean;
}

export const ChatBubble: React.FC<Props> = ({ text, isUser }) => (
  <View
    style={[
      styles.bubble,
      isUser
        ? { backgroundColor: colors.bubbleUser, alignSelf: 'flex-start', borderBottomLeftRadius: 4 }
        : { backgroundColor: colors.white, alignSelf: 'flex-end', borderBottomRightRadius: 4 },
    ]}
  >
    <Text style={styles.text}>{text}</Text>
  </View>
);

const styles = StyleSheet.create({
  bubble: {
    maxWidth: '80%',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radii.lg,
    marginVertical: 4,
    ...shadow.soft,
  },
  text: { fontSize: fontSizes.md, color: colors.textPrimary, textAlign: 'right' },
});
