import React from 'react';
import { StyleSheet, Text, View, Pressable, ImageBackground } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Feather } from '@expo/vector-icons';
import { Challenge } from '../types';
import { colors, radius, spacing, typography } from '../theme';
import { computeRemaining, formatCount } from '../utils/format';

interface Props {
  challenge: Challenge;
  onPress?: () => void;
}

export const ChallengeCard: React.FC<Props> = ({ challenge, onPress }) => {
  const r = computeRemaining(challenge.endsAt);
  return (
    <Pressable onPress={onPress} style={styles.container}>
      <ImageBackground source={{ uri: challenge.image }} style={styles.image}>
        <LinearGradient
          colors={['rgba(0,0,0,0.05)', 'rgba(0,0,0,0.7)']}
          style={StyleSheet.absoluteFillObject}
        />
        <View style={styles.body}>
          <Text style={styles.title}>{challenge.title}</Text>
          <View style={styles.metaRow}>
            <View style={styles.metaItem}>
              <Feather name="clock" size={12} color={colors.white} />
              <Text style={styles.metaText}>
                Ends in {r.d}d {r.h}h
              </Text>
            </View>
            <View style={styles.metaItem}>
              <Feather name="users" size={12} color={colors.white} />
              <Text style={styles.metaText}>{formatCount(challenge.participantCount)} joined</Text>
            </View>
          </View>
        </View>
      </ImageBackground>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: radius.md,
    overflow: 'hidden',
    backgroundColor: colors.cardBackground,
    height: 160,
  },
  image: {
    width: '100%',
    height: '100%',
    justifyContent: 'flex-end',
  },
  body: { padding: spacing.base, gap: 8 },
  title: {
    ...typography.h3,
    color: colors.white,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  metaRow: { flexDirection: 'row', gap: spacing.base },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  metaText: { color: colors.white, fontSize: 11, opacity: 0.85 },
});
