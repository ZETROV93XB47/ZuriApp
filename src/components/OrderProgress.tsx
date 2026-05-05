import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { OrderStatus } from '../types';
import { colors, spacing, typography } from '../theme';

interface Props {
  status: OrderStatus;
}

const STEPS: { id: OrderStatus; label: string; icon: keyof typeof Feather.glyphMap }[] = [
  { id: 'ORDERED', label: 'Ordered', icon: 'check' },
  { id: 'PREPARED', label: 'Prepared', icon: 'package' },
  { id: 'SHIPPED', label: 'Shipped', icon: 'truck' },
  { id: 'DELIVERED', label: 'Delivered', icon: 'home' },
];

const indexOf = (s: OrderStatus) => STEPS.findIndex((step) => step.id === s);

export const OrderProgress: React.FC<Props> = ({ status }) => {
  const currentIndex = indexOf(status);

  return (
    <View style={styles.container}>
      {STEPS.map((step, i) => {
        const reached = i <= currentIndex;
        const isLast = i === STEPS.length - 1;

        return (
          <React.Fragment key={step.id}>
            <View style={styles.stepCol}>
              <View
                style={[styles.dot, reached ? styles.dotActive : styles.dotInactive]}
              >
                <Feather name={step.icon} size={12} color={reached ? colors.white : colors.textSecondary} />
              </View>
              <Text style={[styles.label, reached ? styles.labelActive : null]}>{step.label}</Text>
            </View>
            {!isLast && (
              <View style={[styles.line, i < currentIndex && styles.lineActive]} />
            )}
          </React.Fragment>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  stepCol: { alignItems: 'center', width: 60 },
  dot: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  dotActive: { backgroundColor: colors.black, borderColor: colors.black },
  dotInactive: { backgroundColor: colors.white, borderColor: colors.border },
  label: {
    ...typography.bodySmall,
    fontSize: 10,
    marginTop: 6,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  labelActive: { color: colors.black, fontWeight: '600' },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: colors.border,
    marginTop: 14,
    marginHorizontal: -spacing.xs,
  },
  lineActive: { backgroundColor: colors.black },
});
