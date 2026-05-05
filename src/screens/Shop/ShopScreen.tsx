import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { ScreenContainer } from '../../components/ScreenContainer';
import { AppHeader } from '../../components/AppHeader';
import { CategoryCard } from '../../components/CategoryCard';

import { categories } from '../../data/categories';
import { CategoryItem } from '../../types';
import { RootStackParamList } from '../../navigation/types';
import { colors, spacing, typography } from '../../theme';

type ShopNavigation = NativeStackNavigationProp<RootStackParamList>;

const findCategory = (id: CategoryItem['id']): CategoryItem | undefined =>
  categories.find((c) => c.id === id);

export default function ShopScreen() {
  const navigation = useNavigation<ShopNavigation>();

  const handlePress = (cat: CategoryItem) => {
    navigation.navigate('NewArrivals', { category: cat.id, title: cat.label });
  };

  const sacsFemme = findCategory('sacs-femme');
  const chaussuresFemme = findCategory('chaussures-femme');
  const vetementsFemme = findCategory('vetements-femme');
  const chaussuresHomme = findCategory('chaussures-homme');
  const sacsHomme = findCategory('sacs-homme');
  const vetementsHomme = findCategory('vetements-homme');
  const accessoires = findCategory('accessoires');
  const nouveauxModeles = findCategory('nouveaux-modeles');

  return (
    <ScreenContainer scroll background="white">
      <AppHeader showSearch />

      <View style={styles.titleBlock}>
        <Text style={styles.title}>BOUTIQUE</Text>
        <Text style={styles.subtitle}>Discover the latest collections</Text>
      </View>

      <View style={styles.grid}>
        {sacsFemme && (
          <View style={styles.row}>
            <CategoryCard
              category={sacsFemme}
              height={200}
              onPress={() => handlePress(sacsFemme)}
            />
          </View>
        )}

        {chaussuresFemme && vetementsFemme && (
          <View style={[styles.row, styles.rowSplit]}>
            <CategoryCard
              category={chaussuresFemme}
              height={240}
              onPress={() => handlePress(chaussuresFemme)}
              small
            />
            <CategoryCard
              category={vetementsFemme}
              height={240}
              onPress={() => handlePress(vetementsFemme)}
              small
            />
          </View>
        )}

        {chaussuresHomme && sacsHomme && (
          <View style={[styles.row, styles.rowSplit]}>
            <CategoryCard
              category={chaussuresHomme}
              height={200}
              onPress={() => handlePress(chaussuresHomme)}
              small
            />
            <CategoryCard
              category={sacsHomme}
              height={200}
              onPress={() => handlePress(sacsHomme)}
              small
            />
          </View>
        )}

        {vetementsHomme && (
          <View style={styles.row}>
            <CategoryCard
              category={vetementsHomme}
              height={220}
              onPress={() => handlePress(vetementsHomme)}
            />
          </View>
        )}

        {accessoires && nouveauxModeles && (
          <View style={[styles.row, styles.rowSplit]}>
            <CategoryCard
              category={accessoires}
              height={200}
              onPress={() => handlePress(accessoires)}
              small
            />
            <CategoryCard
              category={nouveauxModeles}
              height={200}
              onPress={() => handlePress(nouveauxModeles)}
              small
            />
          </View>
        )}
      </View>

      <View style={styles.bottomSpacer} />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  titleBlock: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.base,
    paddingBottom: spacing.lg,
  },
  title: {
    ...typography.h2,
    fontSize: 28,
    letterSpacing: 2,
    fontWeight: '800',
  },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  grid: {
    paddingHorizontal: spacing.lg,
    gap: spacing.base,
  },
  row: {
    flexDirection: 'row',
  },
  rowSplit: {
    gap: spacing.base,
  },
  bottomSpacer: {
    height: spacing.huge,
  },
});
