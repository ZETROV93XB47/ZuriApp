import React from 'react';
import { StyleSheet, Text, View, Pressable } from 'react-native';
import { ProductColor } from '../types';
import { colors, spacing, typography } from '../theme';

interface Props {
  colors: ProductColor[];
  selected?: string;
  onChange: (color: string) => void;
}

export const ColorSelector: React.FC<Props> = ({ colors: items, selected, onChange }) => (
  <View>
    <View style={styles.row}>
      {items.map((c) => {
        const isActive = selected === c.name;
        return (
          <Pressable
            key={c.name}
            onPress={() => onChange(c.name)}
            style={[styles.swatchWrap, isActive && styles.activeSwatchWrap]}
          >
            <View style={[styles.swatch, { backgroundColor: c.hex }]} />
          </Pressable>
        );
      })}
    </View>
    {selected ? <Text style={styles.label}>{selected}</Text> : null}
  </View>
);

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  swatchWrap: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'transparent',
  },
  activeSwatchWrap: {
    borderColor: colors.black,
  },
  swatch: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
  },
  label: {
    ...typography.bodySmall,
    marginTop: spacing.sm,
    color: colors.textSecondary,
  },
});
