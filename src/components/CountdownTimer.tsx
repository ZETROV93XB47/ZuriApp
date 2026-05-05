import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing, typography } from '../theme';
import { computeRemaining, pad2 } from '../utils/format';

interface Props {
  endsAt: string;
  variant?: 'light' | 'dark';
  compact?: boolean;
}

const labels = ['JOURS', 'HEURES', 'MIN', 'SEC'];

export const CountdownTimer: React.FC<Props> = ({ endsAt, variant = 'dark', compact = false }) => {
  const [remaining, setRemaining] = useState(() => computeRemaining(endsAt));

  useEffect(() => {
    const id = setInterval(() => setRemaining(computeRemaining(endsAt)), 1000);
    return () => clearInterval(id);
  }, [endsAt]);

  const values = [remaining.d, remaining.h, remaining.m, remaining.s];

  const isDark = variant === 'dark';
  const numColor = isDark ? colors.white : colors.black;
  const labelColor = isDark ? 'rgba(255,255,255,0.6)' : colors.textSecondary;
  const cellBg = isDark ? 'rgba(255,255,255,0.08)' : colors.cardBackground;

  return (
    <View style={styles.row}>
      {values.map((v, i) => (
        <React.Fragment key={i}>
          <View style={[styles.cell, { backgroundColor: cellBg, padding: compact ? spacing.xs : spacing.sm }]}>
            <Text style={[styles.num, { color: numColor, fontSize: compact ? 16 : 20 }]}>
              {pad2(v)}
            </Text>
            <Text style={[styles.label, { color: labelColor, fontSize: compact ? 8 : 9 }]}>
              {labels[i]}
            </Text>
          </View>
        </React.Fragment>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  cell: {
    flex: 1,
    minWidth: 56,
    alignItems: 'center',
    borderRadius: radius.sm,
  },
  num: {
    ...typography.h2,
    fontWeight: '700',
  },
  label: {
    ...typography.overline,
    marginTop: 2,
    fontSize: 9,
    letterSpacing: 1,
  },
});
