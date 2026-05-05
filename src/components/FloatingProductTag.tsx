import React from 'react';
import { StyleSheet, Text, View, Pressable, Image } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Product } from '../types';
import { colors, radius, spacing, typography } from '../theme';
import { formatPrice } from '../utils/format';

interface Props {
  product: Product;
  x: number;
  y: number;
  onPress?: () => void;
  expanded?: boolean;
}

export const FloatingProductTag: React.FC<Props> = ({ product, x, y, onPress, expanded }) => (
  <View style={[styles.wrap, { left: `${x * 100}%`, top: `${y * 100}%` }]}>
    {expanded ? (
      <Pressable onPress={onPress} style={styles.expanded}>
        <Image source={{ uri: product.images[0] }} style={styles.thumb} />
        <View style={{ flex: 1 }}>
          <Text style={styles.name} numberOfLines={1}>
            {product.name}
          </Text>
          <Text style={styles.price}>{formatPrice(product.price, product.currency)}</Text>
        </View>
        <View style={styles.cta}>
          <Feather name="arrow-right" size={14} color={colors.white} />
        </View>
      </Pressable>
    ) : (
      <Pressable onPress={onPress} style={styles.dot}>
        <View style={styles.innerDot} />
      </Pressable>
    )}
  </View>
);

const styles = StyleSheet.create({
  wrap: { position: 'absolute' },
  dot: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.85)',
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ translateX: -14 }, { translateY: -14 }],
  },
  innerDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.black,
  },
  expanded: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: radius.sm,
    padding: 6,
    paddingRight: spacing.sm,
    gap: spacing.sm,
    minWidth: 200,
    transform: [{ translateX: -100 }, { translateY: -28 }],
  },
  thumb: {
    width: 40,
    height: 40,
    borderRadius: radius.xs,
    backgroundColor: colors.cardBackground,
  },
  name: { ...typography.body, fontSize: 12, fontWeight: '600' },
  price: { ...typography.bodySmall, fontSize: 11, color: colors.textSecondary },
  cta: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.black,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
