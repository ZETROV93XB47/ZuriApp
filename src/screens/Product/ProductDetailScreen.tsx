import React, { useState } from 'react';
import {
  Dimensions,
  Image,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Feather, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

import { ScreenContainer } from '../../components/ScreenContainer';
import { PrimaryButton } from '../../components/PrimaryButton';
import { ColorSelector } from '../../components/ColorSelector';
import { SizeSelector } from '../../components/SizeSelector';
import { Accordion } from '../../components/Accordion';
import { EmptyState } from '../../components/EmptyState';

import { productById } from '../../data/products';
import { useCart } from '../../context/CartContext';
import { useFavorites } from '../../context/FavoritesContext';
import { formatPrice } from '../../utils/format';
import { colors, radius, spacing, typography } from '../../theme';
import { ProductSize } from '../../types';
import { RootStackScreenProps } from '../../navigation/types';

const SCREEN_WIDTH = Dimensions.get('window').width;
const IMAGE_HEIGHT = SCREEN_WIDTH * 1.2;

type Props = RootStackScreenProps<'ProductDetail'>;

const renderStars = (rating: number): React.ReactNode => {
  const stars: React.ReactNode[] = [];
  for (let i = 1; i <= 5; i++) {
    if (rating >= i) {
      stars.push(
        <Feather key={i} name="star" size={14} color={colors.red} style={styles.starFilled} />,
      );
    } else if (rating >= i - 0.5) {
      stars.push(
        <Feather key={i} name="star" size={14} color={colors.red} style={styles.starHalf} />,
      );
    } else {
      stars.push(
        <Feather key={i} name="star" size={14} color={colors.borderStrong} />,
      );
    }
  }
  return stars;
};

export default function ProductDetailScreen({ navigation, route }: Props) {
  const { productId } = route.params;
  const product = productById(productId);

  const { addItem } = useCart();
  const { isProductFavorite, toggleProduct } = useFavorites();

  const [selectedColor, setSelectedColor] = useState<string | undefined>(
    product?.colors[0]?.name,
  );
  const [selectedSize, setSelectedSize] = useState<ProductSize | undefined>(
    product?.recommendedSize ?? product?.sizes[0],
  );
  const [imageIndex, setImageIndex] = useState(0);

  if (!product) {
    return (
      <ScreenContainer background="white">
        <EmptyState
          icon="alert-circle"
          title="Produit introuvable"
          message="Ce produit n'est plus disponible."
          cta={
            <PrimaryButton
              label="RETOUR"
              variant="primary"
              size="md"
              onPress={() => navigation.goBack()}
              fullWidth={false}
            />
          }
        />
      </ScreenContainer>
    );
  }

  const onScrollImage = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const idx = Math.round(e.nativeEvent.contentOffset.x / SCREEN_WIDTH);
    if (idx !== imageIndex) setImageIndex(idx);
  };

  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) return;
    addItem(product, selectedSize, selectedColor);
    navigation.navigate('Cart');
  };

  const handleBuyNow = () => {
    if (!selectedSize || !selectedColor) return;
    addItem(product, selectedSize, selectedColor);
    navigation.navigate('Checkout');
  };

  const goToSizeFit = () => navigation.navigate('SizeFit', { productId: product.id });
  const goToStyleWall = () =>
    navigation.navigate('StyleWall', { productId: product.id });

  const isFav = isProductFavorite(product.id);
  const tagLabel = product.isNew ? 'NEW' : product.isLimited ? 'LIMITED' : null;

  return (
    <ScreenContainer scroll background="white" edges={[]}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

      {/* Image carousel */}
      <View style={styles.imageWrap}>
        <ScrollView
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onScroll={onScrollImage}
          scrollEventThrottle={16}
        >
          {product.images.map((uri, idx) => (
            <Image
              key={`${product.id}-${idx}`}
              source={{ uri }}
              style={styles.image}
              resizeMode="cover"
            />
          ))}
        </ScrollView>

        {/* Top overlay header */}
        <View style={styles.headerOverlay}>
          <Pressable onPress={() => navigation.goBack()} hitSlop={10} style={styles.circleBtn}>
            <Ionicons name="chevron-back" size={22} color={colors.white} />
          </Pressable>
          <View style={styles.headerRight}>
            <Pressable hitSlop={10} style={styles.circleBtn}>
              <Feather name="share-2" size={18} color={colors.white} />
            </Pressable>
            <Pressable
              hitSlop={10}
              style={styles.circleBtn}
              onPress={() => toggleProduct(product.id)}
            >
              <Feather
                name="heart"
                size={18}
                color={isFav ? colors.red : colors.white}
              />
            </Pressable>
            <Pressable
              hitSlop={10}
              style={styles.circleBtn}
              onPress={() => navigation.navigate('Cart')}
            >
              <Feather name="shopping-bag" size={18} color={colors.white} />
            </Pressable>
          </View>
        </View>

        {/* Pagination pill */}
        {product.images.length > 1 ? (
          <View style={styles.pagePill}>
            <Text style={styles.pagePillText}>
              {imageIndex + 1}/{product.images.length}
            </Text>
          </View>
        ) : null}
      </View>

      {/* Content */}
      <View style={styles.content}>
        {tagLabel ? (
          <View style={styles.tag}>
            <Text style={styles.tagText}>{tagLabel}</Text>
          </View>
        ) : null}

        <Text style={styles.productName}>{product.name}</Text>

        <View style={styles.priceRow}>
          <Text style={styles.price}>{formatPrice(product.price, product.currency)}</Text>
          <Text style={styles.priceCaption}>TVA incluse</Text>
        </View>

        <View style={styles.ratingRow}>
          <View style={styles.starsRow}>{renderStars(product.rating)}</View>
          <Text style={styles.reviewsCount}>({product.reviewsCount})</Text>
        </View>

        {product.shortDescription ? (
          <Text style={styles.shortDescription}>{product.shortDescription}</Text>
        ) : null}

        {/* Colors */}
        <View style={styles.section}>
          <Text style={styles.overline}>COULEURS</Text>
          <ColorSelector
            colors={product.colors}
            selected={selectedColor}
            onChange={setSelectedColor}
          />
        </View>

        {/* Sizes */}
        <View style={styles.section}>
          <View style={styles.sizeHeader}>
            <Text style={styles.overline}>TAILLE</Text>
            <Pressable onPress={goToSizeFit} hitSlop={8}>
              <Text style={styles.sizeGuideLink}>Guide des tailles</Text>
            </Pressable>
          </View>
          <SizeSelector
            sizes={product.sizes}
            selected={selectedSize}
            onChange={setSelectedSize}
            recommended={product.recommendedSize}
          />
        </View>

        {/* CTAs */}
        <View style={styles.ctaStack}>
          <PrimaryButton
            label="AJOUTER AU PANIER"
            variant="red"
            size="lg"
            onPress={handleAddToCart}
          />
          <PrimaryButton
            label="ACHETER MAINTENANT"
            variant="primary"
            size="lg"
            onPress={handleBuyNow}
          />
        </View>

        {/* AI Fit Recommendation */}
        <Pressable onPress={goToSizeFit} style={styles.aiCard}>
          <MaterialCommunityIcons name="auto-fix" size={22} color={colors.red} />
          <Text style={styles.aiText}>
            Notre IA recommande la taille{' '}
            <Text style={styles.aiSizeHighlight}>
              {product.recommendedSize ?? product.sizes[0]}
            </Text>{' '}
            pour vous.
          </Text>
          <Feather name="chevron-right" size={18} color={colors.textSecondary} />
        </Pressable>

        {/* Accordions */}
        <View style={styles.accordions}>
          <Accordion title="DESCRIPTION" defaultOpen>
            <Text style={styles.accordionBody}>{product.description}</Text>
          </Accordion>
          <Accordion title="TAILLE & COUPE">
            <Text style={styles.accordionBody}>
              Notre coupe est ajustée. Le mannequin mesure 1m85 et porte la taille M.
            </Text>
          </Accordion>
          <Accordion title="LIVRAISON & RETOURS">
            <Text style={styles.accordionBody}>
              Livraison standard offerte dès 200€. Retour gratuit sous 30 jours.
            </Text>
          </Accordion>
          <Accordion
            title={`STYLE WALL (${product.styleWallCount ?? 0})`}
            onPress={goToStyleWall}
          />
        </View>

        <View style={styles.bottomSpacer} />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  imageWrap: {
    width: SCREEN_WIDTH,
    height: IMAGE_HEIGHT,
    backgroundColor: colors.cardBackground,
  },
  image: {
    width: SCREEN_WIDTH,
    height: IMAGE_HEIGHT,
  },
  headerOverlay: {
    position: 'absolute',
    top: spacing.huge,
    left: spacing.lg,
    right: spacing.lg,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    zIndex: 5,
  },
  headerRight: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  circleBtn: {
    width: 38,
    height: 38,
    borderRadius: radius.pill,
    backgroundColor: colors.overlayLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pagePill: {
    position: 'absolute',
    bottom: spacing.base,
    right: spacing.base,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: 4,
    borderRadius: radius.pill,
    backgroundColor: colors.overlayDeep,
  },
  pagePillText: {
    ...typography.caption,
    color: colors.white,
    fontWeight: '600',
  },

  content: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
  },

  tag: {
    alignSelf: 'flex-start',
    backgroundColor: colors.black,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: 4,
    borderRadius: radius.sm,
    marginBottom: spacing.sm,
  },
  tagText: {
    ...typography.tag,
  },

  productName: {
    ...typography.h2,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: spacing.sm,
  },

  priceRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  price: {
    ...typography.priceLarge,
  },
  priceCaption: {
    ...typography.caption,
    color: colors.textSecondary,
    marginBottom: 4,
  },

  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.base,
  },
  starsRow: {
    flexDirection: 'row',
    gap: 2,
  },
  starFilled: {
    opacity: 1,
  },
  starHalf: {
    opacity: 0.55,
  },
  reviewsCount: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },

  shortDescription: {
    ...typography.body,
    color: colors.textSecondary,
    marginBottom: spacing.xl,
  },

  section: {
    marginBottom: spacing.xl,
  },
  overline: {
    ...typography.overline,
    marginBottom: spacing.sm,
  },
  sizeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  sizeGuideLink: {
    ...typography.bodySmall,
    color: colors.red,
    fontWeight: '600',
  },

  ctaStack: {
    gap: spacing.sm,
    marginBottom: spacing.xl,
  },

  aiCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.cardBackground,
    borderRadius: radius.md,
    padding: spacing.base,
    marginBottom: spacing.xl,
  },
  aiText: {
    ...typography.body,
    flex: 1,
    color: colors.textPrimary,
  },
  aiSizeHighlight: {
    fontWeight: '700',
    color: colors.black,
  },

  accordions: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
  },
  accordionBody: {
    ...typography.body,
    color: colors.textSecondary,
    lineHeight: 22,
  },

  bottomSpacer: {
    height: spacing.huge,
  },
});
