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
import { Chip, ChipRow } from '../../components/Chip';

import { outfits } from '../../data/outfits';
import { formatCount } from '../../utils/format';

import { colors, radius, spacing, typography } from '../../theme';
import { Outfit } from '../../types';
import { RootStackScreenProps } from '../../navigation/types';

type Props = RootStackScreenProps<'ShopByPeople'>;

type FilterKey = 'all' | 'men' | 'women';

interface FilterOption {
  key: FilterKey;
  label: string;
}

const FILTERS: ReadonlyArray<FilterOption> = [
  { key: 'all', label: 'All' },
  { key: 'men', label: 'Men' },
  { key: 'women', label: 'Women' },
];

const SCREEN_WIDTH = Dimensions.get('window').width;
const CARD_HEIGHT = 360;
const CARD_WIDTH = SCREEN_WIDTH - spacing.lg * 2;

const MEN_SIZES = new Set<string>(['M', 'L', 'XL']);

const filterOutfits = (filter: FilterKey): Outfit[] => {
  if (filter === 'all') return outfits;
  if (filter === 'men') return outfits.filter((o) => MEN_SIZES.has(o.user.size));
  return outfits.filter((o) => !MEN_SIZES.has(o.user.size));
};

export default function ShopByPeopleScreen({ navigation }: Props) {
  const [filter, setFilter] = useState<FilterKey>('all');

  const visibleOutfits = useMemo(() => filterOutfits(filter), [filter]);

  const goToOutfit = (outfitId: string) =>
    navigation.navigate('OutfitDetails', { outfitId });

  return (
    <ScreenContainer scroll background="white" edges={['top']}>
      <AppHeader variant="titled" title="SHOP BY REAL PEOPLE" />

      <View style={styles.hero}>
        <Text style={styles.heroTitle}>Shop by real people</Text>
        <Text style={styles.heroSubtitle}>Find your size, see how it fits.</Text>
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

      <View style={styles.list}>
        {visibleOutfits.map((outfit) => (
          <Pressable
            key={outfit.id}
            onPress={() => goToOutfit(outfit.id)}
            style={styles.card}
          >
            <Image source={{ uri: outfit.image }} style={styles.cardImage} />
            <LinearGradient
              colors={['rgba(0,0,0,0)', 'rgba(0,0,0,0.7)']}
              style={StyleSheet.absoluteFillObject}
            />

            <View style={styles.overlay}>
              <View style={styles.userRow}>
                <Image
                  source={{ uri: outfit.user.avatar }}
                  style={styles.avatar}
                />
                <View style={styles.userTextWrap}>
                  <Text style={styles.userName} numberOfLines={1}>
                    {outfit.user.fullName}
                  </Text>
                  <Text style={styles.userMeta} numberOfLines={1}>
                    {outfit.user.height} · size {outfit.user.size} ·{' '}
                    {outfit.user.city}
                  </Text>
                </View>
                <View style={styles.likeRow}>
                  <Feather name="heart" size={14} color={colors.white} />
                  <Text style={styles.likeText}>
                    {formatCount(outfit.likes)}
                  </Text>
                </View>
              </View>

              <Pressable
                onPress={() => goToOutfit(outfit.id)}
                style={styles.shopPill}
                hitSlop={6}
              >
                <Text style={styles.shopPillText}>SHOP THIS LOOK</Text>
              </Pressable>
            </View>
          </Pressable>
        ))}
      </View>

      <View style={styles.bottomSpacer} />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  hero: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.base,
    gap: spacing.xs,
  },
  heroTitle: {
    ...typography.h2,
  },
  heroSubtitle: {
    ...typography.body,
    color: colors.textSecondary,
  },

  filtersRow: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.base,
  },

  list: {
    paddingTop: spacing.sm,
  },
  card: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
    borderRadius: radius.lg,
    overflow: 'hidden',
    backgroundColor: colors.cardBackground,
  },
  cardImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },

  overlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    padding: spacing.base,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },

  userRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.white,
  },
  userTextWrap: {
    flex: 1,
  },
  userName: {
    color: colors.white,
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  userMeta: {
    color: colors.white,
    opacity: 0.85,
    fontSize: 11,
    marginTop: 2,
  },
  likeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xxs,
  },
  likeText: {
    color: colors.white,
    fontSize: 12,
    fontWeight: '600',
  },

  shopPill: {
    backgroundColor: colors.black,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: spacing.xs + 2,
    borderRadius: radius.pill,
  },
  shopPillText: {
    ...typography.tag,
    fontSize: 9,
    letterSpacing: 1.2,
  },

  bottomSpacer: {
    height: spacing.huge,
  },
});
