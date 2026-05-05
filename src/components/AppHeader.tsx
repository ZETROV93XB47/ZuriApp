import React from 'react';
import { StyleSheet, Text, View, Pressable, Platform } from 'react-native';
import { Ionicons, Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { colors, spacing, typography } from '../theme';
import { useCart } from '../context/CartContext';
import { useFavorites } from '../context/FavoritesContext';
import { RootStackParamList } from '../navigation/types';

type Variant = 'default' | 'detail' | 'titled' | 'transparent';

interface Props {
  variant?: Variant;
  title?: string;
  onBack?: () => void;
  showSearch?: boolean;
  showWishlist?: boolean;
  showCart?: boolean;
  showMenu?: boolean;
  rightSlot?: React.ReactNode;
}

export const AppHeader: React.FC<Props> = ({
  variant = 'default',
  title,
  onBack,
  showSearch = false,
  showWishlist = true,
  showCart = true,
  showMenu = true,
  rightSlot,
}) => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { count } = useCart();
  const { productIds } = useFavorites();

  const isDetail = variant === 'detail';
  const isTransparent = variant === 'transparent';
  const isTitled = variant === 'titled';

  const iconColor = isTransparent ? colors.white : colors.black;

  const goBack = () => {
    if (onBack) {
      onBack();
      return;
    }
    if (navigation.canGoBack()) navigation.goBack();
  };

  return (
    <View
      style={[
        styles.container,
        isTransparent && styles.transparent,
        isTitled && styles.bordered,
      ]}
    >
      <View style={styles.side}>
        {isDetail || isTitled ? (
          <Pressable onPress={goBack} hitSlop={10} style={styles.iconBtn}>
            <Ionicons name="chevron-back" size={24} color={iconColor} />
          </Pressable>
        ) : showMenu ? (
          <Pressable
            onPress={() => navigation.navigate('Settings')}
            hitSlop={10}
            style={styles.iconBtn}
          >
            <Feather name="menu" size={22} color={iconColor} />
          </Pressable>
        ) : (
          <View style={styles.iconBtn} />
        )}
      </View>

      <View style={styles.center} pointerEvents="none">
        {isTitled && title ? (
          <Text style={styles.title} numberOfLines={1}>
            {title}
          </Text>
        ) : (
          <Text style={[styles.logo, { color: iconColor }]}>ZURY</Text>
        )}
      </View>

      <View style={styles.side}>
        <View style={styles.rightCluster}>
          {rightSlot}
          {showSearch && (
            <Pressable
              onPress={() => navigation.navigate('Search')}
              hitSlop={8}
              style={styles.iconBtn}
            >
              <Feather name="search" size={20} color={iconColor} />
            </Pressable>
          )}
          {showWishlist && (
            <Pressable
              onPress={() => navigation.navigate('Favorites')}
              hitSlop={8}
              style={styles.iconBtn}
            >
              <Feather name="heart" size={20} color={iconColor} />
              {productIds.length > 0 && (
                <View style={[styles.badge, { backgroundColor: colors.red }]} />
              )}
            </Pressable>
          )}
          {showCart && (
            <Pressable
              onPress={() => navigation.navigate('Cart')}
              hitSlop={8}
              style={styles.iconBtn}
            >
              <Feather name="shopping-bag" size={20} color={iconColor} />
              {count > 0 && (
                <View style={styles.cartBadge}>
                  <Text style={styles.cartBadgeText}>{count}</Text>
                </View>
              )}
            </Pressable>
          )}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    minHeight: 52,
    paddingHorizontal: spacing.base,
    paddingVertical: spacing.sm,
    backgroundColor: colors.white,
    flexDirection: 'row',
    alignItems: 'center',
    zIndex: 10,
  },
  bordered: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  transparent: { backgroundColor: 'transparent' },
  side: { flex: 1, flexDirection: 'row' },
  center: {
    position: 'absolute',
    left: 0,
    right: 0,
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
  },
  rightCluster: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  iconBtn: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    ...typography.logo,
    fontWeight: Platform.OS === 'ios' ? '700' : '900',
  },
  title: {
    ...typography.sectionTitle,
    fontSize: 13,
  },
  badge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  cartBadge: {
    position: 'absolute',
    top: 4,
    right: 2,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    paddingHorizontal: 4,
    backgroundColor: colors.red,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cartBadgeText: {
    color: colors.white,
    fontSize: 10,
    fontWeight: '700',
  },
});
