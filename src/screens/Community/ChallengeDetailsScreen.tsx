import React, { useState } from 'react';
import {
  Alert,
  Dimensions,
  ImageBackground,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Feather } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { ScreenContainer } from '../../components/ScreenContainer';
import { AppHeader } from '../../components/AppHeader';
import { PrimaryButton } from '../../components/PrimaryButton';
import { CountdownTimer } from '../../components/CountdownTimer';

import { challenges } from '../../data/challenges';
import { outfits } from '../../data/outfits';
import { formatCount } from '../../utils/format';

import {
  RootStackParamList,
  RootStackScreenProps,
} from '../../navigation/types';
import { colors, radius, spacing, typography } from '../../theme';

type DetailsRoute = RootStackScreenProps<'ChallengeDetails'>['route'];
type DetailsNavigation = NativeStackNavigationProp<RootStackParamList>;

const SCREEN_WIDTH = Dimensions.get('window').width;
const HERO_HEIGHT = 280;
const STEP_SIZE = 28;

const STEPS: ReadonlyArray<string> = [
  'Take a photo of your outfit',
  'Add hashtag #RedAndBlack',
  'Submit before the countdown ends',
];

export default function ChallengeDetailsScreen() {
  const route = useRoute<DetailsRoute>();
  const navigation = useNavigation<DetailsNavigation>();

  const challengeId = route.params?.challengeId;
  const challenge =
    challenges.find((c) => c.id === challengeId) ?? challenges[0];

  const [joined, setJoined] = useState<boolean>(!!challenge.joined);

  const handleJoin = () => {
    if (!joined) {
      setJoined(true);
      Alert.alert("You're in!", `Welcome to ${challenge.title}.`);
    }
  };

  const goToShopByPeople = () => navigation.navigate('ShopByPeople');

  const looksCount = outfits.length;

  return (
    <View style={styles.root}>
      <ScreenContainer scroll background="white" edges={['top']}>
        <AppHeader variant="detail" />

        <View style={styles.hero}>
          <ImageBackground
            source={{ uri: challenge.image }}
            style={styles.heroImage}
          >
            <LinearGradient
              colors={['rgba(5,5,5,0)', 'rgba(5,5,5,0.85)']}
              style={StyleSheet.absoluteFillObject}
            />
            <View style={styles.heroBody}>
              <Text style={styles.heroTitle} numberOfLines={2}>
                {challenge.title}
              </Text>
            </View>
          </ImageBackground>
        </View>

        <View style={styles.section}>
          <View style={styles.metaRow}>
            <Text style={styles.metaJoined}>
              {formatCount(challenge.participantCount)} JOINED
            </Text>
            <View style={styles.countdownWrap}>
              <CountdownTimer
                endsAt={challenge.endsAt}
                variant="light"
                compact
              />
            </View>
          </View>

          <Text style={styles.description}>{challenge.description}</Text>
        </View>

        <View style={styles.section}>
          <Text style={typography.sectionTitle}>REWARDS</Text>
          <View style={styles.rewardList}>
            {challenge.rewards.map((reward) => (
              <View key={reward} style={styles.rewardItem}>
                <Feather name="check" size={16} color={colors.red} />
                <Text style={styles.rewardText}>{reward}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={typography.sectionTitle}>HOW IT WORKS</Text>
          <View style={styles.stepsList}>
            {STEPS.map((step, index) => (
              <View key={step} style={styles.stepRow}>
                <View style={styles.stepCircle}>
                  <Text style={styles.stepNumber}>{index + 1}</Text>
                </View>
                <Text style={styles.stepText}>{step}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Pressable onPress={goToShopByPeople} hitSlop={6}>
            <Text style={styles.linkText}>See all looks ({looksCount})</Text>
          </Pressable>
        </View>

        <View style={styles.bottomSpacer} />
      </ScreenContainer>

      <View style={styles.stickyBottom}>
        <PrimaryButton
          label={joined ? 'JOINED ✓' : 'JOIN CHALLENGE'}
          variant={joined ? 'secondary' : 'red'}
          size="lg"
          onPress={handleJoin}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.white },

  hero: {
    width: SCREEN_WIDTH,
    height: HERO_HEIGHT,
    backgroundColor: colors.black,
  },
  heroImage: {
    width: '100%',
    height: '100%',
    justifyContent: 'flex-end',
  },
  heroBody: {
    padding: spacing.lg,
  },
  heroTitle: {
    ...typography.h1,
    color: colors.white,
    textTransform: 'uppercase',
    letterSpacing: 1.4,
  },

  section: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    gap: spacing.base,
  },

  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.base,
  },
  metaJoined: {
    ...typography.overline,
  },
  countdownWrap: {
    flex: 1,
    maxWidth: 220,
  },
  description: {
    ...typography.body,
    fontSize: 14,
    lineHeight: 22,
    color: colors.black,
  },

  rewardList: {
    gap: spacing.sm,
  },
  rewardItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  rewardText: {
    ...typography.body,
    color: colors.black,
  },

  stepsList: {
    gap: spacing.base,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.base,
  },
  stepCircle: {
    width: STEP_SIZE,
    height: STEP_SIZE,
    borderRadius: STEP_SIZE / 2,
    backgroundColor: colors.black,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepNumber: {
    color: colors.white,
    fontSize: 13,
    fontWeight: '700',
  },
  stepText: {
    ...typography.body,
    flex: 1,
    color: colors.black,
  },

  linkText: {
    fontSize: 13,
    color: colors.textSecondary,
    textDecorationLine: 'underline',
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
