import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { colors, spacing, typography } from '../theme';

interface Props {
  icon?: keyof typeof Feather.glyphMap;
  title: string;
  message?: string;
  cta?: React.ReactNode;
}

export const EmptyState: React.FC<Props> = ({ icon = 'inbox', title, message, cta }) => (
  <View style={styles.container}>
    <View style={styles.iconWrap}>
      <Feather name={icon} size={28} color={colors.textSecondary} />
    </View>
    <Text style={styles.title}>{title}</Text>
    {message ? <Text style={styles.message}>{message}</Text> : null}
    {cta ? <View style={{ marginTop: spacing.lg }}>{cta}</View> : null}
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
  },
  iconWrap: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.cardBackground,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.base,
  },
  title: { ...typography.h3, textAlign: 'center' },
  message: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: spacing.sm,
  },
});
