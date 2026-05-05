import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { ScreenContainer } from '../../components/ScreenContainer';
import { AppHeader } from '../../components/AppHeader';
import { SectionHeader } from '../../components/SectionHeader';
import { ChallengeCard } from '../../components/ChallengeCard';

import { challenges } from '../../data/challenges';

import { RootStackParamList } from '../../navigation/types';
import { colors, spacing, typography } from '../../theme';

type ChallengesNavigation = NativeStackNavigationProp<RootStackParamList>;

export default function ChallengesScreen() {
  const navigation = useNavigation<ChallengesNavigation>();

  const goToDetails = (challengeId: string) => {
    navigation.navigate('ChallengeDetails', { challengeId });
  };

  return (
    <ScreenContainer scroll background="white">
      <AppHeader variant="titled" title="CHALLENGES" />

      <View style={styles.hero}>
        <Text style={styles.heroTitle}>CHALLENGES</Text>
        <Text style={styles.heroSubtitle}>
          Show your style. Win VIP rewards.
        </Text>
      </View>

      <SectionHeader title="ACTIVE CHALLENGES" />

      <View style={styles.list}>
        {challenges.map((c) => (
          <ChallengeCard
            key={c.id}
            challenge={c}
            onPress={() => goToDetails(c.id)}
          />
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
    paddingBottom: spacing.sm,
    gap: spacing.xs,
  },
  heroTitle: {
    ...typography.display,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
  },
  heroSubtitle: {
    ...typography.body,
    color: colors.textSecondary,
  },
  list: {
    paddingHorizontal: spacing.lg,
    gap: spacing.base,
  },
  bottomSpacer: {
    height: spacing.huge,
  },
});
