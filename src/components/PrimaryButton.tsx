import React from 'react';
import { StyleSheet, Pressable, Text, View, ActivityIndicator, ViewStyle, GestureResponderEvent } from 'react-native';
import { colors, radius, spacing, typography } from '../theme';

type Variant = 'primary' | 'secondary' | 'red' | 'ghost' | 'gold';
type Size = 'sm' | 'md' | 'lg';

interface Props {
  label: string;
  onPress?: (e: GestureResponderEvent) => void;
  variant?: Variant;
  size?: Size;
  fullWidth?: boolean;
  disabled?: boolean;
  loading?: boolean;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
  style?: ViewStyle;
}

export const PrimaryButton: React.FC<Props> = ({
  label,
  onPress,
  variant = 'primary',
  size = 'md',
  fullWidth = true,
  disabled,
  loading,
  iconLeft,
  iconRight,
  style,
}) => {
  const v = VARIANT[variant];
  const s = SIZE[size];

  return (
    <Pressable
      onPress={loading || disabled ? undefined : onPress}
      style={({ pressed }) => [
        styles.base,
        v.container,
        s.container,
        fullWidth && { alignSelf: 'stretch' },
        disabled && styles.disabled,
        pressed && styles.pressed,
        style,
      ]}
      accessibilityRole="button"
      accessibilityState={{ disabled: !!disabled, busy: !!loading }}
    >
      {loading ? (
        <ActivityIndicator color={v.color} />
      ) : (
        <View style={styles.content}>
          {iconLeft ? <View style={styles.iconLeft}>{iconLeft}</View> : null}
          <Text style={[s.label, { color: v.color }]}>{label}</Text>
          {iconRight ? <View style={styles.iconRight}>{iconRight}</View> : null}
        </View>
      )}
    </Pressable>
  );
};

const VARIANT: Record<Variant, { container: ViewStyle; color: string }> = {
  primary: {
    container: { backgroundColor: colors.black },
    color: colors.white,
  },
  secondary: {
    container: { backgroundColor: colors.white, borderWidth: 1, borderColor: colors.black },
    color: colors.black,
  },
  red: { container: { backgroundColor: colors.red }, color: colors.white },
  ghost: { container: { backgroundColor: 'transparent' }, color: colors.black },
  gold: { container: { backgroundColor: colors.gold }, color: colors.black },
};

const SIZE = {
  sm: {
    container: { height: 40, paddingHorizontal: spacing.base, borderRadius: radius.sm },
    label: { ...typography.button, fontSize: 12, letterSpacing: 1 },
  },
  md: {
    container: { height: 52, paddingHorizontal: spacing.lg, borderRadius: radius.sm },
    label: { ...typography.button, fontSize: 13, letterSpacing: 1.2 },
  },
  lg: {
    container: { height: 58, paddingHorizontal: spacing.xl, borderRadius: radius.sm },
    label: { ...typography.buttonLarge, letterSpacing: 1.4 },
  },
} as const;

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconLeft: { marginRight: spacing.sm },
  iconRight: { marginLeft: spacing.sm },
  disabled: { opacity: 0.4 },
  pressed: { opacity: 0.85 },
});
