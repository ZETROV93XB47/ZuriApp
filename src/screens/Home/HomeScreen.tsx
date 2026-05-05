import React from 'react';
import {
  Image,
  ImageBackground,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { ScreenContainer } from '../../components/ScreenContainer';
import { AppHeader } from '../../components/AppHeader';
import { HeroBanner } from '../../components/HeroBanner';
import { SectionHeader } from '../../components/SectionHeader';
import { ProductCard } from '../../components/ProductCard';
import { LookCard } from '../../components/LookCard';
import { CountdownTimer } from '../../components/CountdownTimer';

import { newArrivals } from '../../data/products';
import { outfits } from '../../data/outfits';
import { communityPosts } from '../../data/posts';
import { homeHero, limitedDrop } from '../../data/heroBanners';

import { RootStackParamList } from '../../navigation/types';
import { colors, radius, spacing, typography } from '../../theme';
import { formatCount } from '../../utils/format';

const HORIZONTAL_CARD_WIDTH = 160;
const LOOK_CARD_HEIGHT = 220;
const STYLE_WALL_CARD_WIDTH = 100;
const STYLE_WALL_CARD_HEIGHT = 130;

type HomeNavigation = NativeStackNavigationProp<RootStackParamList>;

export default function HomeScreen() {
  const navigation = useNavigation<HomeNavigation>();

  const trendingOutfits = outfits.slice(0, 5);
  const featuredPost = communityPosts[0];
  const featuredOutfit = outfits.find((o) => o.id === 'o2') ?? outfits[0];

  const goToNewArrivals = () => navigation.navigate('NewArrivals');
  const goToShopByPeople = () => navigation.navigate('ShopByPeople');
  const goToOutfit = (outfitId: string) =>
    navigation.navigate('OutfitDetails', { outfitId });
  const goToCommunityDrop = () => navigation.navigate('CommunityDrop');
  const goToAIStylist = () => navigation.navigate('AIStylistQuestions');

  return (
    <ScreenContainer scroll background="white">
      <AppHeader showSearch />

      {/* 1. Hero banner */}
      <HeroBanner
        image={homeHero.image}
        overline={homeHero.overline}
        title={homeHero.title}
        ctaLabel={homeHero.cta}
        onPress={goToNewArrivals}
      />

      {/* 2. New Arrivals */}
      <View style={styles.section}>
        <SectionHeader
          title="NEW ARRIVALS"
          actionLabel="Voir tout"
          onAction={goToNewArrivals}
        />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalContent}
        >
          {newArrivals.map((product, index) => (
            <View
              key={product.id}
              style={index < newArrivals.length - 1 ? styles.gapRight : undefined}
            >
              <ProductCard product={product} width={HORIZONTAL_CARD_WIDTH} />
            </View>
          ))}
        </ScrollView>
      </View>

      {/* 3. Trending Now */}
      <View style={styles.section}>
        <SectionHeader
          title="TRENDING NOW"
          actionLabel="Voir tout"
          onAction={goToShopByPeople}
        />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalContent}
        >
          {trendingOutfits.map((outfit, index) => (
            <View
              key={outfit.id}
              style={index < trendingOutfits.length - 1 ? styles.gapRight : undefined}
            >
              <LookCard
                outfit={outfit}
                width={HORIZONTAL_CARD_WIDTH}
                height={LOOK_CARD_HEIGHT}
                onPress={() => goToOutfit(outfit.id)}
              />
            </View>
          ))}
        </ScrollView>
      </View>

      {/* 4. Community Highlight */}
      <View style={styles.section}>
        <SectionHeader title="COMMUNITY HIGHLIGHT" />
        <Pressable
          onPress={() => goToOutfit('o2')}
          style={styles.communityCard}
        >
          <Image
            source={{ uri: featuredPost.image }}
            style={styles.communityImage}
          />
          <View style={styles.communityBody}>
            <Text style={styles.communityName}>{featuredPost.user.fullName}</Text>
            <Text style={styles.communityMeta}>
              {featuredOutfit.user.height} · wears size {featuredOutfit.user.size}
            </Text>
            <Text style={styles.communityCaption} numberOfLines={1}>
              {featuredPost.caption}
            </Text>
            <View style={styles.communityStats}>
              <View style={styles.communityStat}>
                <Feather name="heart" size={12} color={colors.textSecondary} />
                <Text style={styles.communityStatText}>
                  {formatCount(featuredPost.likes)}
                </Text>
              </View>
              <View style={styles.communityStat}>
                <Feather
                  name="message-circle"
                  size={12}
                  color={colors.textSecondary}
                />
                <Text style={styles.communityStatText}>
                  {formatCount(featuredPost.comments)}
                </Text>
              </View>
            </View>
          </View>
        </Pressable>
      </View>

      {/* 5. Limited Drop */}
      <Pressable
        onPress={goToCommunityDrop}
        style={styles.limitedDropCard}
      >
        <ImageBackground
          source={{ uri: limitedDrop.image }}
          style={styles.limitedDropImage}
          imageStyle={styles.limitedDropImageRadius}
        >
          <LinearGradient
            colors={['rgba(5,5,5,0.55)', 'rgba(5,5,5,0.92)']}
            style={StyleSheet.absoluteFillObject}
          />
          <View style={styles.limitedDropContent}>
            <View style={styles.limitedDropTopRow}>
              <View style={styles.limitedDropTag}>
                <Text style={styles.limitedDropTagText}>LIMITED DROP</Text>
              </View>
              <Feather name="arrow-right" size={28} color={colors.white} />
            </View>
            <View style={styles.limitedDropTextBlock}>
              <Text style={styles.limitedDropTitle}>EXCLUSIVE.</Text>
              <Text style={styles.limitedDropSubtitle}>ONLY FOR 72H.</Text>
            </View>
            <CountdownTimer variant="dark" endsAt={limitedDrop.endsAt} />
          </View>
        </ImageBackground>
      </Pressable>

      {/* 6. Style Wall preview */}
      <View style={styles.section}>
        <SectionHeader
          title="SHOP BY REAL PEOPLE"
          actionLabel="Tout voir"
          onAction={goToShopByPeople}
        />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalContent}
        >
          {outfits.slice(0, 6).map((outfit, index) => (
            <Pressable
              key={outfit.id}
              onPress={() => goToOutfit(outfit.id)}
              style={[
                styles.styleWallCard,
                index < 5 ? styles.gapRight : undefined,
              ]}
            >
              <Image source={{ uri: outfit.image }} style={styles.styleWallImage} />
              <LinearGradient
                colors={['rgba(0,0,0,0)', 'rgba(0,0,0,0.7)']}
                style={styles.styleWallGradient}
              />
              <View style={styles.styleWallOverlay}>
                <Text style={styles.styleWallName} numberOfLines={1}>
                  {outfit.user.fullName.split(' ')[0]}
                </Text>
                <Text style={styles.styleWallSize}>size {outfit.user.size}</Text>
              </View>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      {/* 7. AI Stylist CTA */}
      <Pressable onPress={goToAIStylist} style={styles.aiCard}>
        <View style={styles.aiIconCircle}>
          <MaterialCommunityIcons
            name="auto-fix"
            size={28}
            color={colors.gold}
          />
        </View>
        <View style={styles.aiTextBlock}>
          <Text style={styles.aiTitle}>AI STYLIST</Text>
          <Text style={styles.aiSubtitle}>Get your perfect look in 30s</Text>
        </View>
        <Feather name="arrow-right" size={22} color={colors.white} />
      </Pressable>

      <View style={styles.bottomSpacer} />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  section: {
    marginTop: spacing.xl,
  },
  horizontalContent: {
    paddingHorizontal: spacing.lg,
  },
  gapRight: {
    marginRight: spacing.base,
  },

  // Community highlight
  communityCard: {
    flexDirection: 'row',
    marginHorizontal: spacing.lg,
    padding: spacing.base,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    backgroundColor: colors.white,
    gap: spacing.base,
  },
  communityImage: {
    width: 100,
    height: 120,
    borderRadius: radius.md,
    backgroundColor: colors.cardBackground,
  },
  communityBody: {
    flex: 1,
    justifyContent: 'center',
    gap: spacing.xs,
  },
  communityName: {
    ...typography.h3,
  },
  communityMeta: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
  communityCaption: {
    ...typography.body,
    fontSize: 13,
    color: colors.textPrimary,
  },
  communityStats: {
    flexDirection: 'row',
    gap: spacing.base,
    marginTop: spacing.xs,
  },
  communityStat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  communityStatText: {
    fontSize: 11,
    color: colors.textSecondary,
    fontWeight: '500',
  },

  // Limited drop card
  limitedDropCard: {
    marginTop: spacing.xl,
    marginHorizontal: spacing.lg,
    height: 260,
    borderRadius: radius.lg,
    overflow: 'hidden',
    backgroundColor: colors.black,
  },
  limitedDropImage: {
    width: '100%',
    height: '100%',
  },
  limitedDropImageRadius: {
    borderRadius: radius.lg,
  },
  limitedDropContent: {
    flex: 1,
    padding: spacing.lg,
    justifyContent: 'space-between',
  },
  limitedDropTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  limitedDropTag: {
    backgroundColor: colors.red,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: 4,
    borderRadius: radius.sm,
    alignSelf: 'flex-start',
  },
  limitedDropTagText: {
    ...typography.tag,
    color: colors.white,
    fontSize: 10,
  },
  limitedDropTextBlock: {
    gap: spacing.xxs,
  },
  limitedDropTitle: {
    fontSize: 34,
    fontWeight: '800',
    color: colors.white,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  limitedDropSubtitle: {
    fontSize: 13,
    fontWeight: '500',
    color: colors.textTertiary,
    letterSpacing: 1.4,
    textTransform: 'uppercase',
  },

  // Style wall mini cards
  styleWallCard: {
    width: STYLE_WALL_CARD_WIDTH,
    height: STYLE_WALL_CARD_HEIGHT,
    borderRadius: radius.md,
    overflow: 'hidden',
    backgroundColor: colors.cardBackground,
  },
  styleWallImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  styleWallGradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '60%',
  },
  styleWallOverlay: {
    position: 'absolute',
    left: spacing.sm,
    right: spacing.sm,
    bottom: spacing.sm,
  },
  styleWallName: {
    color: colors.white,
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.4,
  },
  styleWallSize: {
    color: colors.overlayLight,
    fontSize: 10,
    fontWeight: '500',
    letterSpacing: 0.4,
  },

  // AI Stylist CTA
  aiCard: {
    marginTop: spacing.xl,
    marginHorizontal: spacing.lg,
    padding: spacing.lg,
    borderRadius: radius.lg,
    backgroundColor: colors.black,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.base,
  },
  aiIconCircle: {
    width: 52,
    height: 52,
    borderRadius: radius.pill,
    backgroundColor: colors.blackSecondary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.gold,
  },
  aiTextBlock: {
    flex: 1,
    gap: spacing.xxs,
  },
  aiTitle: {
    color: colors.white,
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  aiSubtitle: {
    color: colors.textTertiary,
    fontSize: 12,
    fontWeight: '400',
    letterSpacing: 0.3,
  },

  bottomSpacer: {
    height: spacing.huge,
  },
});
