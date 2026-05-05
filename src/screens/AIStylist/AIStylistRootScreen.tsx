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
import { SectionHeader } from '../../components/SectionHeader';

import { stylistResults } from '../../data/stylist';
import { heroImages } from '../../data/images';

import { RootStackParamList } from '../../navigation/types';
import { colors, radius, shadows, spacing, typography } from '../../theme';
import { formatPrice } from '../../utils/format';

type StylistNavigation = NativeStackNavigationProp<RootStackParamList>;

const SAVED_CARD_WIDTH = 160;
const SAVED_CARD_HEIGHT = 220;

export default function AIStylistRootScreen() {
  const navigation = useNavigation<StylistNavigation>();

  const goQuestions = () => navigation.navigate('AIStylistQuestions');
  const goNoThink = () => navigation.navigate('NoThinkMode');
  const goResult = (suggestionId: string) =>
    navigation.navigate('AIStylistResult', { suggestionId });

  return (
    <ScreenContainer scroll background="white">
      <AppHeader />

      <View style={styles.hero}>
        <Text style={styles.heroTitle}>AI STYLIST</Text>
        <Text style={styles.heroSubtitle}>Your personal stylist, in your pocket.</Text>
      </View>

      <View style={styles.cardsBlock}>
        <Pressable
          onPress={goQuestions}
          style={({ pressed }) => [styles.cardDark, pressed && styles.pressed]}
        >
          <ImageBackground
            source={{ uri: heroImages.fashionCampaign }}
            style={styles.cardImage}
            imageStyle={styles.cardImageRadius}
          >
            <LinearGradient
              colors={['rgba(5,5,5,0.2)', 'rgba(5,5,5,0.85)']}
              style={styles.cardGradient}
            >
              <View style={styles.cardDarkContent}>
                <View>
                  <Text style={styles.overlineLight}>Stylist guidé</Text>
                  <Text style={styles.cardTitleLight}>BUILD MY OUTFIT</Text>
                  <Text style={styles.cardDescLight}>
                    Réponds à 4 questions, on génère ton look parfait.
                  </Text>
                </View>
                <View style={styles.arrowCircleLight}>
                  <Feather name="arrow-right" size={18} color={colors.black} />
                </View>
              </View>
            </LinearGradient>
          </ImageBackground>
        </Pressable>

        <Pressable
          onPress={goNoThink}
          style={({ pressed }) => [styles.cardLight, pressed && styles.pressed]}
        >
          <View style={styles.cardLightContent}>
            <View style={styles.iconBadge}>
              <MaterialCommunityIcons name="auto-fix" size={22} color={colors.gold} />
            </View>
            <Text style={styles.overlineDark}>One tap</Text>
            <Text style={styles.cardTitleDark}>NO THINK MODE</Text>
            <Text style={styles.cardDescDark}>
              On choisit pour toi. Un tap, un look, on s&apos;occupe du reste.
            </Text>
            <View style={styles.cardLightFooter}>
              <Text style={styles.cardLightCta}>Surprends-moi</Text>
              <Feather name="arrow-right" size={16} color={colors.black} />
            </View>
          </View>
        </Pressable>
      </View>

      <SectionHeader title="YOUR SAVED LOOKS" actionLabel="Voir tout" />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.savedScroll}
      >
        {stylistResults.map((look, index) => (
          <Pressable
            key={look.id}
            onPress={() => goResult(look.id)}
            style={({ pressed }) => [
              styles.savedCard,
              index === stylistResults.length - 1 && { marginRight: spacing.lg },
              pressed && styles.pressed,
            ]}
          >
            <Image source={{ uri: look.image }} style={styles.savedImage} />
            <View style={styles.savedBody}>
              <Text style={styles.savedTitle} numberOfLines={1}>
                {look.title}
              </Text>
              <Text style={styles.savedPrice}>{formatPrice(look.totalPrice)}</Text>
            </View>
          </Pressable>
        ))}
      </ScrollView>

      <View style={{ height: spacing.huge }} />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  hero: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.xl,
  },
  heroTitle: {
    ...typography.display,
    fontSize: 32,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },
  heroSubtitle: {
    ...typography.bodyLarge,
    color: colors.textSecondary,
    marginTop: spacing.sm,
  },
  cardsBlock: {
    paddingHorizontal: spacing.lg,
    gap: spacing.base,
  },
  pressed: { opacity: 0.9 },
  cardDark: {
    height: 240,
    borderRadius: radius.lg,
    overflow: 'hidden',
    backgroundColor: colors.black,
    ...shadows.card,
  },
  cardImage: {
    flex: 1,
  },
  cardImageRadius: {
    borderRadius: radius.lg,
  },
  cardGradient: {
    flex: 1,
    padding: spacing.lg,
    justifyContent: 'flex-end',
  },
  cardDarkContent: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: spacing.base,
  },
  overlineLight: {
    ...typography.overline,
    color: colors.white,
    opacity: 0.85,
  },
  cardTitleLight: {
    ...typography.h2,
    color: colors.white,
    textTransform: 'uppercase',
    letterSpacing: 1.4,
    marginTop: spacing.xs,
  },
  cardDescLight: {
    ...typography.body,
    color: colors.white,
    opacity: 0.85,
    marginTop: spacing.sm,
    maxWidth: '85%',
  },
  arrowCircleLight: {
    width: 40,
    height: 40,
    borderRadius: radius.pill,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardLight: {
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    ...shadows.subtle,
  },
  cardLightContent: {
    gap: spacing.xs,
  },
  iconBadge: {
    width: 44,
    height: 44,
    borderRadius: radius.pill,
    backgroundColor: colors.black,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  overlineDark: {
    ...typography.overline,
  },
  cardTitleDark: {
    ...typography.h2,
    textTransform: 'uppercase',
    letterSpacing: 1.4,
  },
  cardDescDark: {
    ...typography.body,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  cardLightFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.base,
  },
  cardLightCta: {
    ...typography.button,
    color: colors.black,
  },
  savedScroll: {
    paddingHorizontal: spacing.lg,
    gap: spacing.base,
    paddingBottom: spacing.sm,
  },
  savedCard: {
    width: SAVED_CARD_WIDTH,
    backgroundColor: colors.cardBackground,
    borderRadius: radius.md,
    overflow: 'hidden',
  },
  savedImage: {
    width: '100%',
    height: SAVED_CARD_HEIGHT,
    backgroundColor: colors.cardBackground,
  },
  savedBody: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    gap: spacing.xxs,
  },
  savedTitle: {
    ...typography.body,
    fontSize: 13,
    fontWeight: '600',
  },
  savedPrice: {
    ...typography.bodySmall,
  },
});
