import React from 'react';
import { StyleSheet, TextInput, View, Pressable } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { colors, radius, spacing } from '../theme';

interface Props {
  value?: string;
  onChange?: (v: string) => void;
  placeholder?: string;
  autoFocus?: boolean;
  onSubmit?: () => void;
  onClear?: () => void;
  variant?: 'default' | 'subtle';
}

export const SearchBar: React.FC<Props> = ({
  value,
  onChange,
  placeholder = 'Rechercher',
  autoFocus,
  onSubmit,
  onClear,
  variant = 'default',
}) => {
  return (
    <View style={[styles.container, variant === 'subtle' && styles.subtle]}>
      <Feather name="search" size={18} color={colors.textSecondary} />
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor={colors.textSecondary}
        value={value}
        onChangeText={onChange}
        autoFocus={autoFocus}
        onSubmitEditing={onSubmit}
        returnKeyType="search"
      />
      {value ? (
        <Pressable onPress={onClear} hitSlop={8}>
          <Feather name="x" size={16} color={colors.textSecondary} />
        </Pressable>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.cardBackground,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.base,
    height: 46,
    gap: spacing.sm,
  },
  subtle: {
    backgroundColor: colors.surface,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
  },
  input: {
    flex: 1,
    fontSize: 14,
    color: colors.black,
  },
});
