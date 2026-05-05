import React from 'react';
import { StyleSheet, Text, View, Pressable } from 'react-native';
import { ProductSize } from '../types';
import { colors, radius, spacing, typography } from '../theme';

interface Props {
  sizes: ProductSize[];
  selected?: ProductSize;
  onChange: (size: ProductSize) => void;
  recommended?: ProductSize;
}

export const SizeSelector: React.FC<Props> = ({ sizes, selected, onChange, recommended }) => (
  <View style={styles.row}>
    {sizes.map((s) => {
      const isActive = selected === s;
      const isRecommended = recommended === s && !isActive;
      return (
        <Pressable
          key={String(s)}
          onPress={() => onChange(s)}
          style={[
            styles.cell,
            isActive && styles.activeCell,
            isRecommended && styles.recommendedCell,
          ]}
        >
          <Text style={[styles.label, isActive && styles.activeLabel]}>{String(s)}</Text>
        </Pressable>
      );
    })}
  </View>
);

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  cell: {
    minWidth: 48,
    height: 44,
    paddingHorizontal: spacing.base,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white,
  },
  activeCell: {
    backgroundColor: colors.black,
    borderColor: colors.black,
  },
  recommendedCell: {
    borderColor: colors.red,
  },
  label: {
    ...typography.body,
    fontSize: 13,
    fontWeight: '600',
    color: colors.black,
  },
  activeLabel: { color: colors.white },
});
