import React from 'react';
import { StyleSheet, Text, View, Pressable, Image, ViewStyle } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Product } from '../types';
import { colors, radius, spacing, typography } from '../theme';
import { useFavorites } from '../context/FavoritesContext';
import { formatPrice } from '../utils/format';
import { RootStackParamList } from '../navigation/types';

interface Props {
  product: Product;
  width?: number;
  variant?: 'grid' | 'horizontal' | 'compact';
  style?: ViewStyle;
  onPress?: () => void;
  showFavorite?: boolean;
}

export const ProductCard: React.FC<Props> = ({
  product,
  width,
  variant = 'grid',
  style,
  onPress,
  showFavorite = true,
}) => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { isProductFavorite, toggleProduct } = useFavorites();
  const fav = isProductFavorite(product.id);

  const handlePress = () => {
    if (onPress) onPress();
    else navigation.navigate('ProductDetail', { productId: product.id });
  };

  const isHorizontal = variant === 'horizontal';
  const isCompact = variant === 'compact';

  const imageHeight = isCompact ? 160 : isHorizontal ? 180 : 220;

  return (
    <Pressable onPress={handlePress} style={[styles.container, width ? { width } : undefined, style]}>
      <View style={[styles.imageWrap, { height: imageHeight }]}>
        <Image source={{ uri: product.images[0] }} style={styles.image} />
        {showFavorite && (
          <Pressable
            onPress={(e) => {
              e.stopPropagation();
              toggleProduct(product.id);
            }}
            style={styles.heart}
            hitSlop={8}
          >
            <Feather name="heart" size={16} color={fav ? colors.red : colors.black} />
            {fav && <View style={styles.heartFill} />}
          </Pressable>
        )}
        {product.isNew && (
          <View style={[styles.tag, { backgroundColor: colors.black }]}>
            <Text style={styles.tagText}>NEW</Text>
          </View>
        )}
        {product.isLimited && (
          <View style={[styles.tag, { backgroundColor: colors.red }]}>
            <Text style={styles.tagText}>LIMITED</Text>
          </View>
        )}
      </View>
      <View style={styles.body}>
        <Text style={styles.name} numberOfLines={1}>
          {product.name}
        </Text>
        <Text style={styles.price}>{formatPrice(product.price, product.currency)}</Text>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.white,
  },
  imageWrap: {
    position: 'relative',
    backgroundColor: colors.cardBackground,
    borderRadius: radius.md,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  body: {
    paddingTop: spacing.sm,
    paddingHorizontal: spacing.xs,
  },
  name: {
    ...typography.body,
    fontSize: 13,
    fontWeight: '500',
    color: colors.black,
  },
  price: {
    ...typography.price,
    fontSize: 13,
    marginTop: 2,
  },
  heart: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heartFill: {
    position: 'absolute',
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.red,
    right: 6,
    top: 6,
  },
  tag: {
    position: 'absolute',
    left: spacing.sm,
    top: spacing.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: radius.sm,
  },
  tagText: {
    ...typography.tag,
    fontSize: 9,
    color: colors.white,
  },
});
