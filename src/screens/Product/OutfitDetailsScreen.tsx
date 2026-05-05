import React, { useMemo, useState } from 'react';
import {
  Dimensions,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Feather } from '@expo/vector-icons';

import { ScreenContainer } from '../../components/ScreenContainer';
import { AppHeader } from '../../components/AppHeader';
import { PrimaryButton } from '../../components/PrimaryButton';
import { MiniProductCard } from '../../components/MiniProductCard';
import { FloatingProductTag } from '../../components/FloatingProductTag';
import { SectionHeader } from '../../components/SectionHeader';

import { outfits } from '../../data/outfits';
import { productById } from '../../data/products';
import { useCart } from '../../context/CartContext';
import { useFavorites } from '../../context/FavoritesContext';
import { formatPrice, formatCount } from '../../utils/format';

import { colors, radius, spacing, typography } from '../../theme';
import { Product } from '../../types';
import { RootStackScreenProps } from '../../navigation/types';

type Props = RootStackScreenProps<'OutfitDetails'>;

const SCREEN_WIDTH = Dimensions.get('window').width;
const IMAGE_HEIGHT = SCREEN_WIDTH * 1.3;
const BUNDLE_DISCOUNT_RATE = 0.1;

export default function OutfitDetailsScreen({ navigation, route }: Props) {
  const outfit =
    outfits.find((o) => o.id === route.params.outfitId) ?? outfits[0];

  const { addItems } = useCart();
  const { isOutfitFavorite, toggleOutfit } = useFavorites();

  const [expandedTagId, setExpandedTagId] = useState<string | null>(null);
  const [following, setFollowing] = useState<boolean>(!!outfit.user.isFollowed);

  const products = useMemo<Product[]>(
    () =>
      outfit.productIds
        .map((id) => productById(id))
        .filter((p): p is Product => Boolean(p)),
    [outfit.productIds],
  );

  const totalPrice = useMemo(
    () => products.reduce((acc, p) => acc + p.price, 0),
    [products],
  );

  const bundlePrice = useMemo(
    () => Math.round(totalPrice * (1 - BUNDLE_DISCOUNT_RATE)),
    [totalPrice],
  );

  const savings = totalPrice - bundlePrice;

  const isSaved = isOutfitFavorite(outfit.id);

  const handleAddAll = () => {
    if (products.length === 0) return;
    addItems(
      products.map((p) => ({
        product: p,
        size: p.recommendedSize ?? p.sizes[0],
        color: p.colors[0]?.name ?? 'Default',
      })),
    );
    navigation.navigate('Cart');
  };

  const goToProduct = (productId: string) =>
    navigation.navigate('ProductDetail', { productId });

  const toggleTag = (productId: string) => {
    setExpandedTagId((prev) => (prev === productId ? null : productId));
  };

  return (
    <View style={styles.root}>
      <ScreenContainer scroll background="white" edges={['top']}>
        <AppHeader variant="detail" />

        <Pressable
          onPress={() => setExpandedTagId(null)}
          style={styles.imageWrap}
        >
          <Image source={{ uri: outfit.image }} style={styles.image} />
          {outfit.productTags.map((tag) => {
            const product = productById(tag.productId);
            if (!product) return null;
            const expanded = expandedTagId === tag.productId;
            return (
              <FloatingProductTag
                key={tag.productId}
                product={product}
                x={tag.x}
                y={tag.y}
                expanded={expanded}
                onPress={() => {
                  if (expanded) {
                    goToProduct(product.id);
                  } else {
                    toggleTag(tag.productId);
                  }
                }}
              />
            );
          })}
        </Pressable>

        <View style={styles.content}>
          <View style={styles.userRow}>
            <Image
              source={{ uri: outfit.user.avatar }}
              style={styles.avatar}
            />
            <View style={styles.userInfo}>
              <Text style={styles.userName}>{outfit.user.fullName}</Text>
              <Text style={styles.userMeta}>
                {outfit.user.city} · {outfit.user.height} · size{' '}
                {outfit.user.size}
              </Text>
            </View>
            <PrimaryButton
              label={following ? 'FOLLOWING' : 'FOLLOW'}
              variant={following ? 'secondary' : 'red'}
              size="sm"
              fullWidth={false}
              onPress={() => setFollowing((prev) => !prev)}
            />
          </View>

          {outfit.caption ? (
            <Text style={styles.caption}>{outfit.caption}</Text>
          ) : null}

          <View style={styles.actionRow}>
            <View style={styles.actionItem}>
              <Feather name="heart" size={20} color={colors.black} />
              <Text style={styles.actionText}>{formatCount(outfit.likes)}</Text>
            </View>
            <View style={styles.actionItem}>
              <Feather
                name="message-circle"
                size={20}
                color={colors.black}
              />
              <Text style={styles.actionText}>
                {formatCount(Math.round(outfit.likes / 12))}
              </Text>
            </View>
            <Pressable style={styles.actionItem} hitSlop={6}>
              <Feather name="share-2" size={20} color={colors.black} />
            </Pressable>
            <View style={{ flex: 1 }} />
            <Pressable
              onPress={() => toggleOutfit(outfit.id)}
              hitSlop={6}
              style={styles.actionItem}
            >
              <Feather
                name="bookmark"
                size={20}
                color={isSaved ? colors.red : colors.black}
              />
            </Pressable>
          </View>

          <SectionHeader title="TOTAL LOOK" paddingHorizontal={0} />

          <View style={styles.productsList}>
            {products.map((product) => (
              <MiniProductCard
                key={product.id}
                product={product}
                onPress={() => goToProduct(product.id)}
                trailing={
                  <Feather
                    name="chevron-right"
                    size={18}
                    color={colors.textSecondary}
                  />
                }
              />
            ))}
          </View>

          <View style={styles.totalCard}>
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>TOTAL</Text>
              <Text style={styles.totalPrice}>
                {formatPrice(totalPrice, products[0]?.currency ?? '€')}
              </Text>
            </View>
            <Text style={styles.savingsText}>
              Save {formatPrice(savings, products[0]?.currency ?? '€')} by
              adding all
            </Text>
          </View>
        </View>

        <View style={styles.bottomSpacer} />
      </ScreenContainer>

      <View style={styles.stickyBottom}>
        <View style={styles.stickyRow}>
          <View style={{ flex: 1 }}>
            <PrimaryButton
              label="ADD ALL TO BAG"
              variant="red"
              size="lg"
              onPress={handleAddAll}
            />
          </View>
          <Pressable
            onPress={() => toggleOutfit(outfit.id)}
            style={styles.squareBtn}
          >
            <Feather
              name="heart"
              size={22}
              color={isSaved ? colors.red : colors.black}
            />
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.white },

  imageWrap: {
    width: SCREEN_WIDTH,
    height: IMAGE_HEIGHT,
    backgroundColor: colors.cardBackground,
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },

  content: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
  },

  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.base,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: radius.pill,
    backgroundColor: colors.cardBackground,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    ...typography.h3,
  },
  userMeta: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginTop: 2,
  },

  caption: {
    ...typography.body,
    lineHeight: 22,
    marginBottom: spacing.base,
  },

  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.base,
    paddingVertical: spacing.sm,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
  },
  actionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  actionText: {
    ...typography.body,
    fontSize: 13,
    fontWeight: '600',
  },

  productsList: {
    gap: spacing.xs,
    marginBottom: spacing.lg,
  },

  totalCard: {
    backgroundColor: colors.cardBackground,
    borderRadius: radius.lg,
    padding: spacing.base,
    gap: spacing.xs,
  },
  totalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  totalLabel: {
    ...typography.overline,
    color: colors.black,
  },
  totalPrice: {
    ...typography.priceLarge,
  },
  savingsText: {
    ...typography.caption,
    color: colors.gold,
    fontWeight: '600',
  },

  bottomSpacer: {
    height: spacing.huge + spacing.xl,
  },

  stickyBottom: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.base,
    paddingBottom: spacing.lg,
    backgroundColor: colors.white,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
  },
  stickyRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    alignItems: 'center',
  },
  squareBtn: {
    width: 58,
    height: 58,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.black,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
