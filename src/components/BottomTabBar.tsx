import React from 'react';
import { StyleSheet, View, Pressable, Text, Platform } from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, spacing } from '../theme';

const ICONS: Record<string, { lib: 'feather' | 'mci'; name: string; label: string }> = {
  HomeTab: { lib: 'feather', name: 'home', label: 'Accueil' },
  ShopTab: { lib: 'feather', name: 'grid', label: 'Shop' },
  CommunityTab: { lib: 'feather', name: 'users', label: 'Community' },
  StylistTab: { lib: 'mci', name: 'auto-fix', label: 'Stylist' },
  ProfileTab: { lib: 'feather', name: 'user', label: 'Profil' },
};

export const BottomTabBar: React.FC<BottomTabBarProps> = ({ state, descriptors, navigation }) => {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.container,
        { paddingBottom: Math.max(insets.bottom, spacing.sm) },
      ]}
    >
      <View style={styles.row}>
        {state.routes.map((route, index) => {
          const isFocused = state.index === index;
          const meta = ICONS[route.name] ?? ICONS.HomeTab;
          const color = isFocused ? colors.red : colors.black;

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });
            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name as never);
            }
          };

          const onLongPress = () => {
            navigation.emit({ type: 'tabLongPress', target: route.key });
          };

          const { options } = descriptors[route.key];
          const accessibilityLabel = options.tabBarAccessibilityLabel ?? meta.label;

          return (
            <Pressable
              key={route.key}
              onPress={onPress}
              onLongPress={onLongPress}
              accessibilityRole="button"
              accessibilityState={isFocused ? { selected: true } : {}}
              accessibilityLabel={accessibilityLabel}
              style={styles.tab}
              hitSlop={6}
            >
              {meta.lib === 'feather' ? (
                <Feather name={meta.name as keyof typeof Feather.glyphMap} size={22} color={color} />
              ) : (
                <MaterialCommunityIcons
                  name={meta.name as keyof typeof MaterialCommunityIcons.glyphMap}
                  size={24}
                  color={color}
                />
              )}
              <Text style={[styles.label, { color }]}>{meta.label}</Text>
              {isFocused && <View style={styles.indicator} />}
            </Pressable>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.white,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
    paddingTop: spacing.sm,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-around',
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 4,
  },
  label: {
    marginTop: 4,
    fontSize: 10,
    fontWeight: Platform.OS === 'ios' ? '600' : '700',
    letterSpacing: 0.4,
  },
  indicator: {
    marginTop: 4,
    width: 16,
    height: 2,
    backgroundColor: colors.red,
    borderRadius: 1,
  },
});
