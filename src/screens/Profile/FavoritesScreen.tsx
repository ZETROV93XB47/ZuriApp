import React, { useMemo, useState } from 'react';
import { Dimensions, StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { ScreenContainer } from '../../components/ScreenContainer';
import { AppHeader } from '../../components/AppHeader';
import { Chip, ChipRow } from '../../components/Chip';
import { ProductCard } from '../../components/ProductCard';
import { LookCard } from '../../components/LookCard';
import { EmptyState } from '../../components/EmptyState';
import { PrimaryButton } from '../../components/PrimaryButton';

import { productById } from '../../data/products';
import { outfits } from '../../data/outfits';
import { useFavorites } from '../../context/FavoritesContext';

import { Product, Outfit } from '../../types';
import { RootStackParamList } from '../../navigation/types';
import { colors, spacing } from '../../theme';

type FavoritesNavigation = NativeStackNavigationProp<RootStackParamList>;
type FavoritesTab = 'products' | 'looks';

const SCREEN_WIDTH = Dimensions.get('window').width;
const CARD_WIDTH = (SCREEN_WIDTH - spacing.lg * 2 - spacing.base) / 2;
const LOOK_HEIGHT = 240;

export default function FavoritesScreen() {
  const navigation = useNavigation<FavoritesNavigation>();
  const { productIds, outfitIds } = useFavorites();
  const [tab, setTab] = useState<FavoritesTab>('products');

  const favoriteProducts = useMemo<Product[]>(() => {
    const items: Product[] = [];
    productIds.forEach((id) => {
      const p = productById(id);
      if (p) items.push(p);
    });
    return items;
  }, [productIds]);

  const favoriteOutfits = useMemo<Outfit[]>(
    () => outfits.filter((o) => outfitIds.includes(o.id)),
    [outfitIds],
  );

  const goToDiscover = () => {
    navigation.navigate('NewArrivals');
  };

  const renderProducts = () => {
    if (favoriteProducts.length === 0) {
      return (
        <View style={styles.emptyWrap}>
          <EmptyState
            icon="heart"
            title="No favorites yet"
            message="Start saving styles you love."
            cta={
              <PrimaryButton
                label="DÉCOUVRIR"
                variant="primary"
                size="md"
                onPress={goToDiscover}
              />
            }
          />
        </View>
      );
    }
    return (
      <View style={styles.grid}>
        {favoriteProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            width={CARD_WIDTH}
            style={styles.card}
          />
        ))}
      </View>
    );
  };

  const renderLooks = () => {
    if (favoriteOutfits.length === 0) {
      return (
        <View style={styles.emptyWrap}>
          <EmptyState
            icon="bookmark"
            title="No looks saved"
            message="Save the looks that inspire you."
            cta={
              <PrimaryButton
                label="DÉCOUVRIR"
                variant="primary"
                size="md"
                onPress={goToDiscover}
              />
            }
          />
        </View>
      );
    }
    return (
      <View style={styles.grid}>
        {favoriteOutfits.map((outfit) => (
          <LookCard
            key={outfit.id}
            outfit={outfit}
            width={CARD_WIDTH}
            height={LOOK_HEIGHT}
            onPress={() => navigation.navigate('OutfitDetails', { outfitId: outfit.id })}
          />
        ))}
      </View>
    );
  };

  return (
    <ScreenContainer scroll background="white">
      <AppHeader variant="titled" title="MY FAVORITES" />

      <View style={styles.tabs}>
        <ChipRow>
          <Chip
            label="Products"
            active={tab === 'products'}
            onPress={() => setTab('products')}
          />
          <Chip
            label="Looks"
            active={tab === 'looks'}
            onPress={() => setTab('looks')}
          />
        </ChipRow>
      </View>

      <View style={styles.body}>
        {tab === 'products' ? renderProducts() : renderLooks()}
      </View>

      <View style={styles.bottomSpacer} />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  tabs: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.base,
    paddingBottom: spacing.sm,
  },
  body: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.base,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.base,
    rowGap: spacing.lg,
  },
  card: {
    width: CARD_WIDTH,
  },
  emptyWrap: {
    paddingVertical: spacing.huge,
    backgroundColor: colors.white,
  },
  bottomSpacer: {
    height: spacing.huge,
  },
});
