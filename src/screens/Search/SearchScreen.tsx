import React, { useMemo, useState } from 'react';
import { Dimensions, StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { ScreenContainer } from '../../components/ScreenContainer';
import { AppHeader } from '../../components/AppHeader';
import { SearchBar } from '../../components/SearchBar';
import { Chip, ChipRow } from '../../components/Chip';
import { ProductCard } from '../../components/ProductCard';
import { SectionHeader } from '../../components/SectionHeader';
import { EmptyState } from '../../components/EmptyState';

import { products } from '../../data/products';
import { recentSearches, popularSearches } from '../../data/search';

import { Product } from '../../types';
import { RootStackParamList } from '../../navigation/types';
import { colors, spacing } from '../../theme';

type SearchNavigation = NativeStackNavigationProp<RootStackParamList>;

const SCREEN_WIDTH = Dimensions.get('window').width;
const CARD_WIDTH = (SCREEN_WIDTH - spacing.lg * 2 - spacing.base) / 2;

export default function SearchScreen() {
  const navigation = useNavigation<SearchNavigation>();
  const [query, setQuery] = useState<string>('');

  const trimmed = query.trim();

  const results = useMemo<Product[]>(() => {
    if (!trimmed) return [];
    const q = trimmed.toLowerCase();
    return products.filter((p) => p.name.toLowerCase().includes(q));
  }, [trimmed]);

  const handleClose = () => {
    if (navigation.canGoBack()) navigation.goBack();
  };

  const renderResults = () => {
    if (results.length === 0) {
      return (
        <View style={styles.emptyWrap}>
          <EmptyState
            icon="search"
            title="No results"
            message="Try another keyword or explore our trending pieces."
          />
        </View>
      );
    }
    return (
      <View style={styles.grid}>
        {results.map((product) => (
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

  const renderSuggestions = () => (
    <>
      <SectionHeader title="Recent searches" paddingHorizontal={0} />
      <ChipRow>
        {recentSearches.map((term) => (
          <Chip key={`recent-${term}`} label={term} onPress={() => setQuery(term)} />
        ))}
      </ChipRow>

      <View style={styles.sectionSpacer} />

      <SectionHeader title="Popular searches" paddingHorizontal={0} />
      <ChipRow>
        {popularSearches.map((term) => (
          <Chip
            key={`popular-${term}`}
            label={term}
            variant="tag"
            onPress={() => setQuery(term)}
          />
        ))}
      </ChipRow>
    </>
  );

  return (
    <ScreenContainer scroll background="white">
      <AppHeader variant="detail" onBack={handleClose} />

      <View style={styles.searchWrap}>
        <SearchBar
          value={query}
          onChange={setQuery}
          autoFocus
          placeholder="Search ZURY"
          onClear={() => setQuery('')}
        />
      </View>

      <View style={styles.body}>
        {trimmed ? renderResults() : renderSuggestions()}
      </View>

      <View style={styles.bottomSpacer} />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  searchWrap: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    paddingBottom: spacing.base,
  },
  body: {
    paddingHorizontal: spacing.lg,
  },
  sectionSpacer: {
    height: spacing.lg,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.base,
    rowGap: spacing.lg,
    marginTop: spacing.sm,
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
