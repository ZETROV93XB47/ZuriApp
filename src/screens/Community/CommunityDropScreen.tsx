import React from 'react';
import { Alert, Dimensions, Image, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

import { ScreenContainer } from '../../components/ScreenContainer';
import { AppHeader } from '../../components/AppHeader';
import { PrimaryButton } from '../../components/PrimaryButton';
import { CountdownTimer } from '../../components/CountdownTimer';

import { communityDrop } from '../../data/groupBuy';

import { colors, radius, spacing, typography } from '../../theme';

const SCREEN_HEIGHT = Dimensions.get('window').height;
const HERO_HEIGHT = SCREEN_HEIGHT * 0.6;

export default function CommunityDropScreen() {
  const handleNotify = () => {
    Alert.alert("You're on the list", 'We will notify you when the drop goes live.');
  };

  return (
    <ScreenContainer background="white" noPadding edges={['top', 'bottom']}>
      <View style={styles.root}>
        <View style={styles.hero}>
          <Image source={{ uri: communityDrop.image }} style={styles.heroImage} />
          <LinearGradient
            colors={['rgba(0,0,0,0)', 'rgba(0,0,0,0.85)']}
            style={StyleSheet.absoluteFillObject}
          />

          <View style={styles.headerOverlay}>
            <AppHeader
              variant="transparent"
              showCart={false}
              showWishlist={false}
              showMenu={false}
            />
          </View>

          <View style={styles.heroOverlayBottom}>
            <View style={styles.tagRed}>
              <Text style={styles.tagRedText}>EXCLUSIVE DROP</Text>
            </View>
            <Text style={styles.heroTitle}>ZURY x COMMUNITY</Text>
            <Text style={styles.heroSubtitle}>EXCLUSIVE DROP</Text>
            <Text style={styles.heroCaption}>{communityDrop.subtitle}</Text>
          </View>
        </View>

        <View style={styles.timerSection}>
          <Text style={styles.timerOverline}>DROP ENDS IN</Text>
          <CountdownTimer endsAt={communityDrop.endsAt} variant="light" />
        </View>

        <View style={styles.stickyBottom}>
          <PrimaryButton
            label="GET NOTIFIED"
            variant="red"
            size="lg"
            onPress={handleNotify}
            iconLeft={<Feather name="bell" size={18} color={colors.white} />}
          />
        </View>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.white,
    justifyContent: 'space-between',
  },
  hero: {
    width: '100%',
    height: HERO_HEIGHT,
    backgroundColor: colors.black,
    overflow: 'hidden',
  },
  heroImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  headerOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
  },
  heroOverlayBottom: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
    alignItems: 'center',
    gap: spacing.sm,
  },
  tagRed: {
    backgroundColor: colors.red,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radius.sm,
    marginBottom: spacing.sm,
  },
  tagRedText: {
    ...typography.tag,
    color: colors.white,
  },
  heroTitle: {
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: 4,
    color: colors.white,
    textAlign: 'center',
    textTransform: 'uppercase',
  },
  heroSubtitle: {
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 3,
    color: colors.white,
    textAlign: 'center',
    textTransform: 'uppercase',
  },
  heroCaption: {
    ...typography.body,
    color: colors.textTertiary,
    textAlign: 'center',
    marginTop: spacing.xs,
  },
  timerSection: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xl,
    gap: spacing.base,
    alignItems: 'stretch',
    backgroundColor: colors.white,
  },
  timerOverline: {
    ...typography.overline,
    color: colors.black,
    textAlign: 'center',
  },
  stickyBottom: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.base,
    paddingBottom: spacing.xl,
    backgroundColor: colors.white,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
  },
});
