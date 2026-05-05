import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { ScreenContainer } from '../../components/ScreenContainer';
import { AppHeader } from '../../components/AppHeader';
import { VIPCard } from '../../components/VIPCard';
import { ProfileMenuItem } from '../../components/ProfileMenuItem';

import { currentUser } from '../../data/users';
import { useAuth } from '../../context/AuthContext';
import { RootStackParamList } from '../../navigation/types';
import { colors, radius, spacing, typography } from '../../theme';

type ProfileNavigation = NativeStackNavigationProp<RootStackParamList>;

interface MenuItemConfig {
  icon: keyof typeof Feather.glyphMap;
  label: string;
  badge?: number;
  onPress: () => void;
}

export default function ProfileScreen() {
  const navigation = useNavigation<ProfileNavigation>();
  const { logout } = useAuth();

  const menuItems: MenuItemConfig[] = [
    {
      icon: 'package',
      label: 'Mes commandes',
      badge: 2,
      onPress: () => navigation.navigate('OrderTracking', { orderId: 'ord1' }),
    },
    {
      icon: 'heart',
      label: 'Mes favoris',
      onPress: () => navigation.navigate('Favorites'),
    },
    {
      icon: 'grid',
      label: 'Mes looks',
      onPress: () => navigation.navigate('Favorites'),
    },
    {
      icon: 'map-pin',
      label: 'Adresses',
      onPress: () => navigation.navigate('Addresses'),
    },
    {
      icon: 'credit-card',
      label: 'Moyens de paiement',
      onPress: () => navigation.navigate('PaymentMethods'),
    },
    {
      icon: 'award',
      label: 'Mes défis',
      onPress: () => navigation.navigate('Challenges'),
    },
    {
      icon: 'bell',
      label: 'Notifications',
      badge: 3,
      onPress: () => navigation.navigate('Notifications'),
    },
    {
      icon: 'star',
      label: 'VIP Benefits',
      onPress: () => navigation.navigate('VIPLevels'),
    },
    {
      icon: 'settings',
      label: 'Paramètres',
      onPress: () => navigation.navigate('Settings'),
    },
    {
      icon: 'help-circle',
      label: 'Aide & Support',
      onPress: () => navigation.navigate('HelpSupport'),
    },
  ];

  const fullName = `${currentUser.firstName} ${currentUser.lastName}`;
  const memberLine = `${currentUser.vip.level.charAt(0)}${currentUser.vip.level
    .slice(1)
    .toLowerCase()} Member · ${currentUser.vip.points} pts`;

  return (
    <ScreenContainer scroll background="white">
      <AppHeader showSearch={false} showWishlist showCart showMenu />

      <View style={styles.profileHeader}>
        {currentUser.avatar ? (
          <Image source={{ uri: currentUser.avatar }} style={styles.avatar} />
        ) : (
          <View style={[styles.avatar, styles.avatarFallback]}>
            <Text style={styles.avatarInitials}>{currentUser.initials}</Text>
          </View>
        )}
        <View style={styles.profileText}>
          <Text style={styles.name}>{fullName}</Text>
          <Text style={styles.member}>{memberLine}</Text>
        </View>
        <Pressable
          hitSlop={10}
          style={styles.editBtn}
          onPress={() => undefined}
          accessibilityRole="button"
          accessibilityLabel="Edit profile"
        >
          <Feather name="edit-2" size={18} color={colors.black} />
        </Pressable>
      </View>

      <View style={styles.vipWrap}>
        <VIPCard
          vip={currentUser.vip}
          onPress={() => navigation.navigate('VIPLevels')}
        />
      </View>

      <View style={styles.sectionTitleWrap}>
        <Text style={typography.sectionTitle}>MON COMPTE</Text>
      </View>

      <View style={styles.menu}>
        {menuItems.map((item) => (
          <ProfileMenuItem
            key={item.label}
            icon={item.icon}
            label={item.label}
            badge={item.badge}
            onPress={item.onPress}
          />
        ))}
      </View>

      <View style={styles.logoutWrap}>
        <Pressable
          onPress={() => {
            void logout();
          }}
          style={({ pressed }) => [styles.logoutBtn, pressed && styles.logoutBtnPressed]}
          accessibilityRole="button"
        >
          <Text style={styles.logoutLabel}>SE DÉCONNECTER</Text>
        </Pressable>
      </View>

      <View style={styles.footer}>
        <Text style={styles.version}>v1.0.0</Text>
      </View>

      <View style={styles.bottomSpacer} />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
    gap: spacing.base,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: radius.pill,
    backgroundColor: colors.cardBackground,
  },
  avatarFallback: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarInitials: {
    ...typography.h3,
    color: colors.black,
  },
  profileText: {
    flex: 1,
    gap: spacing.xxs,
  },
  name: {
    ...typography.h2,
  },
  member: {
    ...typography.overline,
    color: colors.gold,
  },
  editBtn: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  vipWrap: {
    paddingHorizontal: spacing.lg,
  },
  sectionTitleWrap: {
    paddingHorizontal: spacing.lg,
    marginTop: spacing.xl,
    marginBottom: spacing.sm,
  },
  menu: {
    paddingHorizontal: spacing.lg,
  },
  logoutWrap: {
    paddingHorizontal: spacing.lg,
    marginTop: spacing.xl,
  },
  logoutBtn: {
    height: 58,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.red,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoutBtnPressed: {
    opacity: 0.7,
  },
  logoutLabel: {
    ...typography.buttonLarge,
    color: colors.red,
    letterSpacing: 1.4,
  },
  footer: {
    alignItems: 'center',
    marginTop: spacing.lg,
  },
  version: {
    ...typography.caption,
    color: colors.textTertiary,
  },
  bottomSpacer: {
    height: spacing.huge,
  },
});
