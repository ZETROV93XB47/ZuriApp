import React from 'react';
import { StyleSheet, Text, Pressable, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { colors, radius, spacing, typography } from '../theme';

interface Props {
  label: string;
  active?: boolean;
  onPress?: () => void;
  icon?: keyof typeof Feather.glyphMap;
  variant?: 'default' | 'tag';
}

export const Chip: React.FC<Props> = ({ label, active, onPress, icon, variant = 'default' }) => (
  <Pressable
    onPress={onPress}
    style={[styles.chip, active && styles.active, variant === 'tag' && styles.tag]}
  >
    {icon ? <Feather name={icon} size={14} color={active ? colors.white : colors.black} /> : null}
    <Text style={[styles.label, active && styles.activeLabel]}>{label}</Text>
  </Pressable>
);

interface RowProps {
  children: React.ReactNode;
}

export const ChipRow: React.FC<RowProps> = ({ children }) => (
  <View style={styles.row}>{children}</View>
);

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.base,
    height: 36,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.white,
  },
  tag: {
    backgroundColor: colors.cardBackground,
    borderColor: colors.cardBackground,
  },
  active: {
    backgroundColor: colors.black,
    borderColor: colors.black,
  },
  label: { ...typography.body, fontSize: 13, fontWeight: '500', color: colors.black },
  activeLabel: { color: colors.white },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
});
