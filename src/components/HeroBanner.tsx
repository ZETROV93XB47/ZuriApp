import React from 'react';
import { StyleSheet, Text, View, Pressable, ImageBackground, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Feather } from '@expo/vector-icons';
import { colors, radius, spacing, typography } from '../theme';

interface Props {
  image: string;
  overline: string;
  title: string;
  ctaLabel?: string;
  onPress?: () => void;
  height?: number;
}

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export const HeroBanner: React.FC<Props> = ({
  image,
  overline,
  title,
  ctaLabel = 'DÉCOUVRIR',
  onPress,
  height = SCREEN_WIDTH * 1.05,
}) => (
  <View style={[styles.container, { height }]}>
    <ImageBackground source={{ uri: image }} style={styles.image} resizeMode="cover">
      <LinearGradient
        colors={['rgba(0,0,0,0.05)', 'rgba(0,0,0,0.65)']}
        style={StyleSheet.absoluteFillObject}
      />
      <View style={styles.content}>
        <Text style={styles.overline}>{overline}</Text>
        <Text style={styles.title}>{title}</Text>
        {ctaLabel ? (
          <Pressable onPress={onPress} style={styles.cta}>
            <Text style={styles.ctaText}>{ctaLabel}</Text>
            <Feather name="arrow-right" size={16} color={colors.black} />
          </Pressable>
        ) : null}
      </View>
    </ImageBackground>
  </View>
);

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
    backgroundColor: colors.black,
  },
  image: {
    width: '100%',
    height: '100%',
    justifyContent: 'flex-end',
  },
  content: {
    padding: spacing.xl,
    gap: spacing.sm,
  },
  overline: {
    ...typography.tag,
    color: colors.white,
    fontSize: 11,
    letterSpacing: 3,
  },
  title: {
    ...typography.displayHero,
    fontSize: 30,
    color: colors.white,
    textTransform: 'none',
    letterSpacing: 0,
    marginTop: spacing.xs,
  },
  cta: {
    marginTop: spacing.base,
    backgroundColor: colors.white,
    paddingVertical: spacing.sm + 2,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.sm,
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  ctaText: {
    ...typography.button,
    color: colors.black,
    fontSize: 12,
    letterSpacing: 1.4,
  },
});
