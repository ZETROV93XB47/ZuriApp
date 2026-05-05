import React from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { ScreenContainer } from '../../components/ScreenContainer';
import { AppHeader } from '../../components/AppHeader';
import { PrimaryButton } from '../../components/PrimaryButton';
import { MiniProductCard } from '../../components/MiniProductCard';

import { stylistResults } from '../../data/stylist';
import { productById } from '../../data/products';
import { useCart } from '../../context/CartContext';

import { Product } from '../../types';
import { RootStackParamList } from '../../navigation/types';
import { colors, radius, spacing, typography } from '../../theme';
import { formatPrice } from '../../utils/format';

type ResultNavigation = NativeStackNavigationProp<RootStackParamList>;
type ResultRoute = RouteProp<RootStackParamList, 'AIStylistResult'>;

const HERO_HEIGHT = 400;

const REASONS: string[] = [
  'Coupes ajustées à ta morphologie',
  'Palette accordée à ton style minimal',
  'Pièces dans ton budget cible',
];

export default function AIStylistResultScreen() {
  const navigation = useNavigation<ResultNavigation>();
  const route = useRoute<ResultRoute>();
  const { addItems } = useCart();

  const suggestionId = route.params?.suggestionId;
  const suggestion =
    stylistResults.find((s) => s.id === suggestionId) ?? stylistResults[0];

  const products: Product[] = suggestion.productIds
    .map((id) => productById(id))
    .filter((p): p is Product => Boolean(p));

  const handleAddToBag = () => {
    addItems(
      products.map((product) => ({
        product,
        size: product.recommendedSize ?? product.sizes[0],
        color: product.colors[0]?.name ?? 'Black',
      })),
    );
    navigation.navigate('Cart');
  };

  const goEditPreferences = () => navigation.navigate('AIStylistQuestions');

  return (
    <ScreenContainer background="white">
      <AppHeader variant="titled" title="YOUR LOOK" />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.heroWrap}>
          <Image source={{ uri: suggestion.image }} style={styles.heroImage} />
          <LinearGradient
            colors={['rgba(5,5,5,0)', 'rgba(5,5,5,0.85)']}
            style={styles.heroGradient}
          />
          <View style={styles.heroContent}>
            <Text style={styles.heroTitle}>{suggestion.title}</Text>
            <Text style={styles.heroSubtitle}>{suggestion.subtitle}</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>WHY THIS LOOK</Text>
          <View style={styles.reasonList}>
            {REASONS.map((reason) => (
              <View key={reason} style={styles.reasonRow}>
                <View style={styles.reasonCheck}>
                  <Feather name="check" size={14} color={colors.white} />
                </View>
                <Text style={styles.reasonText}>{reason}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>TOTAL LOOK</Text>
          <View style={styles.productsList}>
            {products.map((product) => (
              <MiniProductCard
                key={product.id}
                product={product}
                onPress={() =>
                  navigation.navigate('ProductDetail', { productId: product.id })
                }
                trailing={
                  <View style={styles.checkBadge}>
                    <Feather name="check" size={14} color={colors.white} />
                  </View>
                }
              />
            ))}
          </View>

          <View style={styles.totalRow}>
            <Text style={styles.totalOverline}>TOTAL</Text>
            <Text style={styles.totalPrice}>{formatPrice(suggestion.totalPrice)}</Text>
          </View>
        </View>

        <Pressable onPress={goEditPreferences} style={styles.editLink}>
          <Text style={styles.editLinkText}>Modifier mes préférences</Text>
        </Pressable>
      </ScrollView>

      <View style={styles.bottomBar}>
        <PrimaryButton
          label="ADD TO BAG"
          variant="red"
          size="lg"
          onPress={handleAddToBag}
        />
        <View style={{ height: spacing.sm }} />
        <PrimaryButton
          label="SAVE LOOK"
          variant="secondary"
          size="md"
          iconLeft={<Feather name="heart" size={16} color={colors.black} />}
        />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  scrollContent: {
    paddingBottom: spacing.xl,
  },
  heroWrap: {
    width: '100%',
    height: HERO_HEIGHT,
    backgroundColor: colors.cardBackground,
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroGradient: {
    ...StyleSheet.absoluteFillObject,
  },
  heroContent: {
    position: 'absolute',
    left: spacing.lg,
    right: spacing.lg,
    bottom: spacing.lg,
  },
  heroTitle: {
    ...typography.h1,
    color: colors.white,
    fontSize: 30,
  },
  heroSubtitle: {
    ...typography.caption,
    color: colors.white,
    opacity: 0.85,
    marginTop: spacing.xs,
  },
  section: {
    paddingHorizontal: spacing.lg,
    marginTop: spacing.xl,
  },
  sectionTitle: {
    ...typography.sectionTitle,
    marginBottom: spacing.base,
  },
  reasonList: {
    gap: spacing.sm,
  },
  reasonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  reasonCheck: {
    width: 22,
    height: 22,
    borderRadius: radius.pill,
    backgroundColor: colors.black,
    alignItems: 'center',
    justifyContent: 'center',
  },
  reasonText: {
    ...typography.body,
    flex: 1,
  },
  productsList: {
    gap: spacing.xs,
  },
  checkBadge: {
    width: 22,
    height: 22,
    borderRadius: radius.pill,
    backgroundColor: colors.black,
    alignItems: 'center',
    justifyContent: 'center',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.lg,
    paddingTop: spacing.base,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
  },
  totalOverline: {
    ...typography.overline,
    color: colors.black,
  },
  totalPrice: {
    ...typography.priceLarge,
  },
  editLink: {
    alignSelf: 'center',
    marginTop: spacing.xl,
    paddingVertical: spacing.sm,
  },
  editLinkText: {
    ...typography.body,
    color: colors.textSecondary,
    textDecorationLine: 'underline',
  },
  bottomBar: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.base,
    paddingBottom: spacing.lg,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
    backgroundColor: colors.white,
  },
});
