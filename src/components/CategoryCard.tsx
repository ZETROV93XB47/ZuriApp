import React from 'react';
import { StyleSheet, Text, View, Pressable, ImageBackground, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { CategoryItem } from '../types';
import { colors, radius, spacing, typography } from '../theme';

interface Props {
  category: CategoryItem;
  height?: number;
  onPress?: () => void;
  style?: ViewStyle;
  small?: boolean;
}

export const CategoryCard: React.FC<Props> = ({ category, height = 200, onPress, style, small = false }) => (
  <Pressable onPress={onPress} style={[styles.container, { height }, style]}>
    <ImageBackground source={{ uri: category.image }} style={styles.image} imageStyle={styles.imageInner}>
      <LinearGradient
        colors={['rgba(0,0,0,0.05)', 'rgba(0,0,0,0.55)']}
        style={StyleSheet.absoluteFillObject}
      />
      <View style={[styles.content, small && styles.contentSmall]}>
        <Text style={[styles.label, small && styles.labelSmall]}>{category.label}</Text>
        <Text style={styles.action}>Découvrir</Text>
      </View>
    </ImageBackground>
  </Pressable>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    borderRadius: radius.md,
    overflow: 'hidden',
    backgroundColor: colors.cardBackground,
  },
  image: {
    width: '100%',
    height: '100%',
    justifyContent: 'flex-end',
  },
  imageInner: { borderRadius: radius.md },
  content: {
    padding: spacing.base,
    gap: 4,
  },
  contentSmall: { padding: spacing.sm + 2 },
  label: {
    ...typography.tag,
    color: colors.white,
    fontSize: 13,
    letterSpacing: 2,
  },
  labelSmall: { fontSize: 11, letterSpacing: 1.5 },
  action: {
    color: colors.white,
    fontSize: 10,
    fontWeight: '500',
    letterSpacing: 0.6,
    opacity: 0.85,
  },
});
