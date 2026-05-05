import React from 'react';
import { StyleSheet, Text, View, Pressable } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { colors, spacing, typography } from '../theme';

interface Props {
  icon: keyof typeof Feather.glyphMap;
  label: string;
  badge?: string | number;
  onPress?: () => void;
  accent?: boolean;
}

export const ProfileMenuItem: React.FC<Props> = ({ icon, label, badge, onPress, accent }) => (
  <Pressable
    onPress={onPress}
    style={({ pressed }) => [styles.row, pressed && { opacity: 0.6 }]}
  >
    <View style={styles.left}>
      <Feather name={icon} size={18} color={accent ? colors.red : colors.black} />
      <Text style={[styles.label, accent && { color: colors.red }]}>{label}</Text>
    </View>
    <View style={styles.right}>
      {badge !== undefined ? (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{String(badge)}</Text>
        </View>
      ) : null}
      <Feather name="chevron-right" size={18} color={colors.textSecondary} />
    </View>
  </Pressable>
);

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.base,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  left: { flexDirection: 'row', alignItems: 'center', gap: spacing.base },
  label: { ...typography.body, fontSize: 15 },
  right: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  badge: {
    backgroundColor: colors.red,
    paddingHorizontal: 6,
    height: 18,
    minWidth: 18,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: { color: colors.white, fontSize: 10, fontWeight: '700' },
});
