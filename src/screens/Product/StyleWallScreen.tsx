import React, { useMemo, useState } from 'react';
import {
  Dimensions,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

import { ScreenContainer } from '../../components/ScreenContainer';
import { AppHeader } from '../../components/AppHeader';
import { PrimaryButton } from '../../components/PrimaryButton';
import { Chip, ChipRow } from '../../components/Chip';

import { outfits } from '../../data/outfits';
import { productById } from '../../data/products';
import { formatCount } from '../../utils/format';

import { colors, radius, spacing, typography } from '../../theme';
import { Outfit } from '../../types';
import { RootStackScreenProps } from '../../navigation/types';

type Props = RootStackScreenProps<'StyleWall'>;

type FilterKey = 'all' | 'men' | 'women' | 'recent';

interface FilterOption {
  key: FilterKey;
  label: string;
}

const FILTERS: ReadonlyArray<FilterOption> = [
  { key: 'all', label: 'All' },
  { key: 'men', label: 'Men' },
  { key: 'women', label: 'Women' },
  { key: 'recent', label: 'Recent' },
];

const HEIGHT_PATTERN: ReadonlyArray<number> = [220, 280, 240, 260, 250, 230];

const SCREEN_WIDTH = Dimensions.get('window').width;
const COLUMN_GAP = spacing.base;
const COLUMN_WIDTH = (SCREEN_WIDTH - spacing.lg * 2 - COLUMN_GAP) / 2;

const MEN_SIZES = new Set<string>(['M', 'L', 'XL']);

const filterOutfits = (filter: FilterKey): Outfit[] => {
  if (filter === 'all') return outfits;
  if (filter === 'recent') return [...outfits].reverse();
  if (filter === 'men') return outfits.filter((o) => MEN_SIZES.has(o.user.size));
  return outfits.filter((o) => !MEN_SIZES.has(o.user.size));
};

export default function StyleWallScreen({ navigation, route }: Props) {
  const productId = route.params?.productId;
  const product = productId ? productById(productId) : undefined;

  const [filter, setFilter] = useState<FilterKey>('all');

  const visibleOutfits = useMemo(() => filterOutfits(filter), [filter]);

  const columns = useMemo<{ left: Outfit[]; right: Outfit[] }>(() => {
    const left: Outfit[] = [];
    const right: Outfit[] = [];
    visibleOutfits.forEach((outfit, index) => {
      if (index % 2 === 0) left.push(outfit);
      else right.push(outfit);
    });
    return { left, right };
  }, [visibleOutfits]);

  const goToOutfit = (outfitId: string) =>
    navigation.navigate('OutfitDetails', { outfitId });

  const renderCard = (outfit: Outfit, globalIndex: number) => {
    const height = HEIGHT_PATTERN[globalIndex % HEIGHT_PATTERN.length];
    return (
      <Pressable
        key={outfit.id}
        onPress={() => goToOutfit(outfit.id)}
        style={[styles.card, { width: COLUMN_WIDTH, height }]}
      >
        <Image source={{ uri: outfit.image }} style={styles.cardImage} />
        <LinearGradient
          colors={['rgba(0,0,0,0)', 'rgba(0,0,0,0.6)']}
          style={StyleSheet.absoluteFillObject}
        />
        <View style={styles.cardOverlay}>
          <View style={styles.cardUser}>
            <Image source={{ uri: outfit.user.avatar }} style={styles.cardAvatar} />
            <Text style={styles.cardUserName} numberOfLines={1}>
              {outfit.user.fullName}
            </Text>
          </View>
          <View style={styles.cardLikes}>
            <Feather name="heart" size={11} color={colors.white} />
            <Text style={styles.cardLikesText}>{formatCount(outfit.likes)}</Text>
          </View>
        </View>
      </Pressable>
    );
  };

  return (
    <View style={styles.root}>
      <ScreenContainer scroll background="white" edges={['top']}>
        <AppHeader variant="titled" title="STYLE WALL" />

        <View style={styles.hero}>
          <Text style={styles.heroTitle}>STYLE WALL</Text>
          <Text style={styles.heroSubtitle}>How real people wear it</Text>
          {product ? (
            <Text style={styles.heroContext}>Pour {product.name}</Text>
          ) : null}
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filtersRow}
        >
          <ChipRow>
            {FILTERS.map((opt) => (
              <Chip
                key={opt.key}
                label={opt.label}
                active={filter === opt.key}
                onPress={() => setFilter(opt.key)}
              />
            ))}
          </ChipRow>
        </ScrollView>

        <View style={styles.grid}>
          <View style={styles.column}>
            {columns.left.map((outfit) =>
              renderCard(outfit, visibleOutfits.indexOf(outfit)),
            )}
          </View>
          <View style={styles.column}>
            {columns.right.map((outfit) =>
              renderCard(outfit, visibleOutfits.indexOf(outfit)),
            )}
          </View>
        </View>

        <View style={styles.bottomSpacer} />
      </ScreenContainer>

      <View style={styles.stickyBottom}>
        <PrimaryButton
          label="ADD YOUR LOOK"
          variant="red"
          size="lg"
          iconLeft={<Feather name="plus" size={18} color={colors.white} />}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.white },

  hero: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.base,
    gap: spacing.xs,
  },
  heroTitle: {
    ...typography.display,
    textTransform: 'uppercase',
    letterSpacing: 1.4,
  },
  heroSubtitle: {
    ...typography.body,
    color: colors.textSecondary,
  },
  heroContext: {
    ...typography.caption,
    marginTop: spacing.xs,
    color: colors.textSecondary,
  },

  filtersRow: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.base,
  },

  grid: {
    flexDirection: 'row',
    paddingHorizontal: spacing.lg,
    gap: COLUMN_GAP,
  },
  column: {
    flex: 1,
    gap: COLUMN_GAP,
  },
  card: {
    borderRadius: radius.md,
    overflow: 'hidden',
    backgroundColor: colors.cardBackground,
  },
  cardImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  cardOverlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.xs,
  },
  cardUser: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    flex: 1,
  },
  cardAvatar: {
    width: 22,
    height: 22,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.white,
  },
  cardUserName: {
    color: colors.white,
    fontSize: 11,
    fontWeight: '600',
    flex: 1,
  },
  cardLikes: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xxs,
  },
  cardLikesText: {
    color: colors.white,
    fontSize: 11,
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
});
