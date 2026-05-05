import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { ScreenContainer } from '../components/ScreenContainer';
import { AppHeader } from '../components/AppHeader';
import { colors, spacing, typography } from '../theme';

interface Props {
  title: string;
  subtitle?: string;
}

export const PlaceholderScreen: React.FC<Props> = ({ title, subtitle }) => (
  <ScreenContainer scroll={false} background="white">
    <AppHeader variant="titled" title={title} />
    <View style={styles.body}>
      <Text style={styles.title}>{title}</Text>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      <Text style={styles.note}>Écran à venir.</Text>
    </View>
  </ScreenContainer>
);

const styles = StyleSheet.create({
  body: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: spacing.xl },
  title: { ...typography.h2, marginBottom: spacing.sm },
  subtitle: { ...typography.body, color: colors.textSecondary, textAlign: 'center' },
  note: { marginTop: spacing.lg, ...typography.bodySmall, color: colors.textSecondary },
});
