import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Feather, FontAwesome5 } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

import { ScreenContainer } from '../../components/ScreenContainer';
import { AppHeader } from '../../components/AppHeader';

import { currentUser } from '../../data/users';
import { VipLevel } from '../../types';
import { colors, radius, spacing, typography } from '../../theme';

type StepState = 'done' | 'current' | 'locked';

interface LevelStep {
  level: VipLevel;
  state: StepState;
  label: string;
}

interface Benefit {
  icon: keyof typeof Feather.glyphMap;
  title: string;
  description: string;
  tone: 'red' | 'gold';
}

interface PointEntry {
  id: string;
  date: string;
  action: string;
  points: number;
}

const STATE_LABEL: Record<StepState, string> = {
  done: 'Réussi',
  current: 'Actuel',
  locked: 'Verrouillé',
};

const BENEFITS: Benefit[] = [
  {
    icon: 'clock',
    title: 'Early access',
    description: 'Be first on every drop',
    tone: 'gold',
  },
  {
    icon: 'gift',
    title: 'Exclusive rewards',
    description: 'Surprises just for you',
    tone: 'red',
  },
  {
    icon: 'lock',
    title: 'Private sales',
    description: 'Members only deals',
    tone: 'gold',
  },
  {
    icon: 'heart',
    title: 'Vote collections',
    description: 'Shape the next drop',
    tone: 'red',
  },
];

const POINTS_HISTORY: PointEntry[] = [
  { id: 'h1', date: 'May 03', action: 'Order #ZURY12345', points: 50 },
  { id: 'h2', date: 'Apr 28', action: 'Profile complete', points: 20 },
  { id: 'h3', date: 'Apr 26', action: 'Challenge submission', points: 30 },
  { id: 'h4', date: 'Apr 24', action: 'Daily login', points: 5 },
];

const buildSteps = (currentLevel: VipLevel): LevelStep[] => {
  const order: VipLevel[] = ['BRONZE', 'SILVER', 'GOLD', 'ELITE'];
  const currentIndex = order.indexOf(currentLevel);
  return order.map((level, index) => {
    let state: StepState;
    if (index < currentIndex) state = 'done';
    else if (index === currentIndex) state = 'current';
    else state = 'locked';
    return { level, state, label: STATE_LABEL[state] };
  });
};

export default function VIPLevelsScreen() {
  const { vip } = currentUser;
  const steps = buildSteps(vip.level);
  const remaining = Math.max(0, vip.nextLevelAt - vip.points);
  const progress = Math.min(1, vip.points / vip.nextLevelAt);
  const nextLevelLabel = vip.nextLevel ?? 'MAX';

  return (
    <ScreenContainer scroll background="white">
      <AppHeader variant="titled" title="VIP MEMBERSHIP" />

      <View style={styles.heroWrap}>
        <View style={styles.heroCard}>
          <LinearGradient
            colors={[colors.black, colors.blackSecondary]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={StyleSheet.absoluteFillObject}
          />
          <View style={styles.heroCrownRow}>
            <FontAwesome5 name="crown" size={28} color={colors.gold} />
          </View>
          <Text style={styles.heroLevel}>{vip.level}</Text>
          <Text style={styles.heroSubtitle}>
            {remaining > 0
              ? `${vip.points} / ${vip.nextLevelAt} points to ${nextLevelLabel}`
              : 'You reached the highest level'}
          </Text>
          <View style={styles.heroProgressTrack}>
            <View
              style={[styles.heroProgressFill, { width: `${progress * 100}%` }]}
            />
          </View>
        </View>
      </View>

      <View style={styles.sectionTitleWrap}>
        <Text style={typography.sectionTitle}>VOTRE PROGRESSION</Text>
      </View>
      <View style={styles.stepsWrap}>
        {steps.map((step, index) => {
          const isLast = index === steps.length - 1;
          const dotColor =
            step.state === 'current'
              ? colors.gold
              : step.state === 'done'
                ? colors.black
                : colors.borderStrong;
          const lineColor =
            step.state === 'done' ? colors.black : colors.border;
          return (
            <View key={step.level} style={styles.stepRow}>
              <View style={styles.stepLeftCol}>
                <View style={[styles.stepDot, { backgroundColor: dotColor }]}>
                  {step.state === 'done' ? (
                    <Feather name="check" size={14} color={colors.white} />
                  ) : (
                    <Feather
                      name="award"
                      size={14}
                      color={
                        step.state === 'current' ? colors.black : colors.textTertiary
                      }
                    />
                  )}
                </View>
                {!isLast && (
                  <View
                    style={[styles.stepLine, { backgroundColor: lineColor }]}
                  />
                )}
              </View>
              <View style={styles.stepBody}>
                <Text
                  style={[
                    styles.stepLevel,
                    step.state === 'locked' && styles.stepLevelLocked,
                  ]}
                >
                  {step.level}
                </Text>
                <Text
                  style={[
                    styles.stepStatus,
                    step.state === 'current' && styles.stepStatusCurrent,
                  ]}
                >
                  {step.label}
                </Text>
              </View>
            </View>
          );
        })}
      </View>

      <View style={styles.sectionTitleWrap}>
        <Text style={typography.sectionTitle}>VOS AVANTAGES</Text>
      </View>
      <View style={styles.benefitsGrid}>
        {BENEFITS.map((benefit) => (
          <View key={benefit.title} style={styles.benefitCard}>
            <View
              style={[
                styles.benefitIconWrap,
                {
                  backgroundColor:
                    benefit.tone === 'gold' ? colors.goldSoft : colors.redSoft,
                },
              ]}
            >
              <Feather
                name={benefit.icon}
                size={18}
                color={benefit.tone === 'gold' ? colors.gold : colors.red}
              />
            </View>
            <Text style={styles.benefitTitle}>{benefit.title}</Text>
            <Text style={styles.benefitDescription}>{benefit.description}</Text>
          </View>
        ))}
      </View>

      <View style={styles.sectionTitleWrap}>
        <Text style={typography.sectionTitle}>POINTS HISTORY</Text>
      </View>
      <View style={styles.historyWrap}>
        {POINTS_HISTORY.map((entry) => (
          <View key={entry.id} style={styles.historyRow}>
            <View style={styles.historyLeft}>
              <Text style={styles.historyDate}>{entry.date}</Text>
              <Text style={styles.historyAction}>{entry.action}</Text>
            </View>
            <Text style={styles.historyPoints}>+{entry.points} pts</Text>
          </View>
        ))}
      </View>

      <View style={styles.bottomSpacer} />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  heroWrap: {
    paddingHorizontal: spacing.lg,
    marginTop: spacing.lg,
  },
  heroCard: {
    borderRadius: radius.lg,
    padding: spacing.xl,
    overflow: 'hidden',
    alignItems: 'center',
  },
  heroCrownRow: {
    width: 56,
    height: 56,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.gold,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.base,
  },
  heroLevel: {
    fontSize: 44,
    fontWeight: '800',
    letterSpacing: 6,
    color: colors.gold,
    textTransform: 'uppercase',
  },
  heroSubtitle: {
    ...typography.caption,
    color: colors.overlayLight,
    marginTop: spacing.sm,
  },
  heroProgressTrack: {
    width: '100%',
    height: 3,
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: radius.pill,
    overflow: 'hidden',
    marginTop: spacing.base,
  },
  heroProgressFill: {
    height: '100%',
    backgroundColor: colors.gold,
  },

  sectionTitleWrap: {
    paddingHorizontal: spacing.lg,
    marginTop: spacing.xl,
    marginBottom: spacing.base,
  },

  // Steps
  stepsWrap: {
    paddingHorizontal: spacing.lg,
  },
  stepRow: {
    flexDirection: 'row',
  },
  stepLeftCol: {
    width: 32,
    alignItems: 'center',
  },
  stepDot: {
    width: 28,
    height: 28,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepLine: {
    width: 2,
    flex: 1,
    minHeight: spacing.xl,
  },
  stepBody: {
    flex: 1,
    paddingLeft: spacing.base,
    paddingBottom: spacing.lg,
    gap: spacing.xxs,
  },
  stepLevel: {
    ...typography.h3,
    letterSpacing: 1.6,
    textTransform: 'uppercase',
  },
  stepLevelLocked: {
    color: colors.textTertiary,
  },
  stepStatus: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  stepStatusCurrent: {
    color: colors.gold,
    fontWeight: '700',
  },

  // Benefits
  benefitsGrid: {
    paddingHorizontal: spacing.lg,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.base,
  },
  benefitCard: {
    flexBasis: '48%',
    flexGrow: 1,
    backgroundColor: colors.cardBackground,
    borderRadius: radius.md,
    padding: spacing.base,
    gap: spacing.sm,
  },
  benefitIconWrap: {
    width: 36,
    height: 36,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  benefitTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.black,
    letterSpacing: 0.3,
  },
  benefitDescription: {
    ...typography.caption,
    color: colors.textSecondary,
  },

  // History
  historyWrap: {
    paddingHorizontal: spacing.lg,
  },
  historyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.base,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  historyLeft: {
    flex: 1,
    gap: spacing.xxs,
  },
  historyDate: {
    ...typography.caption,
    color: colors.textTertiary,
    letterSpacing: 0.4,
  },
  historyAction: {
    ...typography.body,
    fontSize: 14,
    fontWeight: '500',
  },
  historyPoints: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.gold,
    letterSpacing: 0.6,
  },

  bottomSpacer: {
    height: spacing.huge,
  },
});
