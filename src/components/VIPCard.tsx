import React from 'react';
import { StyleSheet, Text, View, Pressable } from 'react-native';
import { Feather, FontAwesome5 } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { VipStatus } from '../types';
import { colors, radius, spacing, typography } from '../theme';

interface Props {
  vip: VipStatus;
  onPress?: () => void;
  showCta?: boolean;
}

export const VIPCard: React.FC<Props> = ({ vip, onPress, showCta = true }) => {
  const remaining = Math.max(0, vip.nextLevelAt - vip.points);
  const progress = Math.min(1, vip.points / vip.nextLevelAt);

  return (
    <Pressable onPress={onPress} style={styles.container}>
      <LinearGradient
        colors={[colors.black, colors.blackSecondary]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFillObject}
      />
      <View style={styles.headerRow}>
        <View style={styles.crownPill}>
          <FontAwesome5 name="crown" size={12} color={colors.gold} />
          <Text style={styles.crownText}>{vip.level}</Text>
        </View>
        {showCta && <Feather name="arrow-up-right" size={18} color={colors.white} />}
      </View>

      <Text style={styles.title}>VIP MEMBERSHIP</Text>
      <Text style={styles.subtitle}>
        {remaining > 0
          ? `You are ${remaining} points away from ${vip.nextLevel}`
          : 'You reached the highest level'}
      </Text>

      <View style={styles.progressTrack}>
        <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
      </View>

      <View style={styles.footer}>
        <Text style={styles.points}>
          {vip.points} <Text style={styles.pointsTotal}>/ {vip.nextLevelAt}</Text>
        </Text>
        <Text style={styles.pointsLabel}>POINTS</Text>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: radius.lg,
    padding: spacing.lg,
    overflow: 'hidden',
    minHeight: 160,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  crownPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 4,
    paddingHorizontal: spacing.sm + 2,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.gold,
    backgroundColor: 'rgba(201,164,92,0.08)',
  },
  crownText: {
    color: colors.gold,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.4,
  },
  title: {
    ...typography.tag,
    color: colors.white,
    marginTop: spacing.base,
    fontSize: 12,
    letterSpacing: 2,
  },
  subtitle: {
    ...typography.bodySmall,
    color: 'rgba(255,255,255,0.7)',
    marginTop: 4,
  },
  progressTrack: {
    height: 4,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 2,
    marginTop: spacing.base,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.gold,
  },
  footer: {
    marginTop: spacing.sm,
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
  },
  points: {
    color: colors.white,
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 0.4,
  },
  pointsTotal: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: 14,
    fontWeight: '500',
  },
  pointsLabel: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: 10,
    letterSpacing: 1.4,
    fontWeight: '600',
  },
});
