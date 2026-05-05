import React, { useMemo } from 'react';
import { Dimensions, Pressable, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';

import { ScreenContainer } from '../../components/ScreenContainer';
import { AppHeader } from '../../components/AppHeader';
import { ProductCard } from '../../components/ProductCard';
import { EmptyState } from '../../components/EmptyState';

import { products } from '../../data/products';
import { Product } from '../../types';
import { RootStackScreenProps } from '../../navigation/types';
import { colors, radius, spacing, typography } from '../../theme';

const SCREEN_WIDTH = Dimensions.get('window').width;
const CARD_WIDTH = (SCREEN_WIDTH - spacing.lg * 2 - spacing.base) / 2;

type Props = RootStackScreenProps<'NewArrivals'>;

export default function NewArrivalsScreen({ route }: Props) {
  const params = route.params;
  const category = params?.category;
  const headerTitle = params?.title ?? 'NEW ARRIVALS';

  const visibleProducts = useMemo<Product[]>(() => {
    if (!category) return products;
    return products.filter((p) => p.category === category);
  }, [category]);

  return (
    <ScreenContainer scroll background="white">
      <AppHeader variant="titled" title={headerTitle} />

      <View style={styles.toolbar}>
        <Pressable style={styles.toolbarBtn} hitSlop={4}>
          <Feather name="sliders" size={14} color={colors.black} />
          <Text style={styles.toolbarText}>FILTRER</Text>
        </Pressable>
        <View style={styles.toolbarDivider} />
        <Pressable style={styles.toolbarBtn} hitSlop={4}>
          <Feather name="arrow-up" size={14} color={colors.black} />
          <Text style={styles.toolbarText}>TRIER</Text>
        </Pressable>
      </View>

      {visibleProducts.length === 0 ? (
        <View style={styles.emptyWrap}>
          <EmptyState icon="package" title="Aucun produit pour le moment" />
        </View>
      ) : (
        <View style={styles.grid}>
          {visibleProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              width={CARD_WIDTH}
              style={styles.card}
            />
          ))}
        </View>
      )}

      <View style={styles.bottomSpacer} />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  toolbar: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 44,
    marginHorizontal: spacing.lg,
    marginVertical: spacing.base,
    backgroundColor: colors.cardBackground,
    borderRadius: radius.sm,
    overflow: 'hidden',
  },
  toolbarBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    height: '100%',
  },
  toolbarText: {
    ...typography.button,
    color: colors.black,
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 1,
  },
  toolbarDivider: {
    width: StyleSheet.hairlineWidth,
    height: '55%',
    backgroundColor: colors.borderStrong,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: spacing.lg,
    gap: spacing.base,
    rowGap: spacing.lg,
  },
  card: {
    width: CARD_WIDTH,
  },
  emptyWrap: {
    paddingVertical: spacing.huge,
  },
  bottomSpacer: {
    height: spacing.huge,
  },
});
