import React, { useState, ReactNode } from 'react';
import { StyleSheet, Text, View, Pressable } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { colors, spacing, typography } from '../theme';

interface Props {
  title: string;
  children?: ReactNode;
  defaultOpen?: boolean;
  trailing?: ReactNode;
  onPress?: () => void; // if provided, behaves like a link instead of accordion
}

export const Accordion: React.FC<Props> = ({ title, children, defaultOpen, trailing, onPress }) => {
  const [open, setOpen] = useState(!!defaultOpen);

  const handlePress = () => {
    if (onPress) onPress();
    else setOpen((o) => !o);
  };

  return (
    <View style={styles.wrap}>
      <Pressable onPress={handlePress} style={styles.row}>
        <Text style={styles.title}>{title}</Text>
        <View style={styles.right}>
          {trailing}
          {onPress ? (
            <Feather name="chevron-right" size={18} color={colors.textSecondary} />
          ) : (
            <Feather
              name={open ? 'chevron-up' : 'chevron-down'}
              size={18}
              color={colors.textSecondary}
            />
          )}
        </View>
      </Pressable>
      {open && !onPress ? <View style={styles.body}>{children}</View> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  wrap: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.base,
  },
  title: { ...typography.sectionTitle, fontSize: 12, letterSpacing: 1.4 },
  right: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  body: { paddingBottom: spacing.base, paddingRight: spacing.base },
});
