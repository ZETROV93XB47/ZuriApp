import React from 'react';
import { StyleSheet, Text, View, Pressable } from 'react-native';
import { colors, spacing, typography } from '../theme';

interface Props {
  title: string;
  actionLabel?: string;
  onAction?: () => void;
  paddingHorizontal?: number;
}

export const SectionHeader: React.FC<Props> = ({
  title,
  actionLabel,
  onAction,
  paddingHorizontal = spacing.lg,
}) => (
  <View style={[styles.row, { paddingHorizontal }]}>
    <Text style={typography.sectionTitle}>{title}</Text>
    {actionLabel ? (
      <Pressable onPress={onAction} hitSlop={6}>
        <Text style={styles.action}>{actionLabel}</Text>
      </Pressable>
    ) : null}
  </View>
);

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: spacing.base,
  },
  action: {
    fontSize: 12,
    fontWeight: '500',
    color: colors.textSecondary,
    letterSpacing: 0.4,
  },
});
