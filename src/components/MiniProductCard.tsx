import React from 'react';
import { StyleSheet, Text, View, Image, Pressable } from 'react-native';
import { Product } from '../types';
import { colors, radius, spacing, typography } from '../theme';
import { formatPrice } from '../utils/format';

interface Props {
  product: Product;
  onPress?: () => void;
  trailing?: React.ReactNode;
}

export const MiniProductCard: React.FC<Props> = ({ product, onPress, trailing }) => (
  <Pressable onPress={onPress} style={styles.row}>
    <Image source={{ uri: product.images[0] }} style={styles.image} />
    <View style={styles.body}>
      <Text style={styles.name} numberOfLines={1}>
        {product.name}
      </Text>
      <Text style={styles.price}>{formatPrice(product.price, product.currency)}</Text>
    </View>
    {trailing}
  </Pressable>
);

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.base,
    paddingVertical: spacing.sm,
  },
  image: {
    width: 56,
    height: 56,
    borderRadius: radius.sm,
    backgroundColor: colors.cardBackground,
  },
  body: { flex: 1 },
  name: { ...typography.body, fontSize: 14, fontWeight: '500' },
  price: { ...typography.bodySmall, color: colors.textSecondary, marginTop: 2 },
});
