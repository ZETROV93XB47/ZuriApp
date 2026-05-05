import React from 'react';
import { StyleSheet, Text, View, Pressable, Image, ViewStyle } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Outfit } from '../types';
import { colors, radius, spacing, typography } from '../theme';
import { formatCount } from '../utils/format';

interface Props {
  outfit: Outfit;
  onPress?: () => void;
  width?: number;
  height?: number;
  style?: ViewStyle;
  showOverlay?: boolean;
}

export const LookCard: React.FC<Props> = ({
  outfit,
  onPress,
  width,
  height = 240,
  style,
  showOverlay = true,
}) => {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.container, width ? { width } : undefined, { height }, style]}
    >
      <Image source={{ uri: outfit.image }} style={styles.image} />
      {showOverlay && (
        <>
          <LinearGradient
            colors={['rgba(0,0,0,0)', 'rgba(0,0,0,0.55)']}
            style={StyleSheet.absoluteFillObject}
          />
          <View style={styles.overlay}>
            <View style={styles.userRow}>
              <Image source={{ uri: outfit.user.avatar }} style={styles.avatar} />
              <View>
                <Text style={styles.username}>{outfit.user.fullName}</Text>
                <Text style={styles.usermeta}>
                  {outfit.user.height} · size {outfit.user.size}
                </Text>
              </View>
            </View>
            <View style={styles.likeRow}>
              <Feather name="heart" size={12} color={colors.white} />
              <Text style={styles.likeText}>{formatCount(outfit.likes)}</Text>
            </View>
          </View>
        </>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: radius.md,
    overflow: 'hidden',
    backgroundColor: colors.cardBackground,
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  overlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    padding: spacing.sm + 2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  userRow: { flexDirection: 'row', alignItems: 'center', gap: 8, flex: 1 },
  avatar: { width: 26, height: 26, borderRadius: 13, borderWidth: 1, borderColor: colors.white },
  username: { color: colors.white, fontSize: 12, fontWeight: '600' },
  usermeta: { color: 'rgba(255,255,255,0.85)', fontSize: 10 },
  likeRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  likeText: { color: colors.white, fontSize: 11, fontWeight: '600' },
});
