import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { ScreenContainer } from '../../components/ScreenContainer';
import { AppHeader } from '../../components/AppHeader';
import { PrimaryButton } from '../../components/PrimaryButton';

import { noThinkOptions } from '../../data/stylist';
import { stylistResults } from '../../data/stylist';

import { RootStackParamList } from '../../navigation/types';
import { colors, radius, spacing, typography } from '../../theme';

type NoThinkNavigation = NativeStackNavigationProp<RootStackParamList>;

export default function NoThinkModeScreen() {
  const navigation = useNavigation<NoThinkNavigation>();

  const goResult = (suggestionId?: string) =>
    navigation.navigate('AIStylistResult', { suggestionId });

  const surpriseMe = () => {
    const random = stylistResults[Math.floor(Math.random() * stylistResults.length)];
    goResult(random.id);
  };

  return (
    <ScreenContainer background="white">
      <AppHeader variant="detail" />

      <View style={styles.container}>
        <View style={styles.headerBlock}>
          <Text style={styles.title}>Dress me for…</Text>
          <Text style={styles.subtitle}>One tap, one perfect look.</Text>
        </View>

        <View style={styles.optionsBlock}>
          {noThinkOptions.map((opt) => (
            <Pressable
              key={opt.id}
              onPress={() => goResult()}
              style={({ pressed }) => [styles.optionRow, pressed && styles.optionPressed]}
            >
              <Text style={styles.optionLabel}>{opt.label}</Text>
              <Feather name="arrow-right" size={18} color={colors.black} />
            </Pressable>
          ))}
        </View>

        <View style={styles.bottomBlock}>
          <PrimaryButton
            label="SURPRISE ME"
            variant="primary"
            size="lg"
            iconLeft={
              <MaterialCommunityIcons name="auto-fix" size={20} color={colors.gold} />
            }
            onPress={surpriseMe}
          />
          <Text style={styles.bottomCaption}>Let AI handle everything</Text>
        </View>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.lg,
  },
  headerBlock: {
    alignItems: 'center',
    marginTop: spacing.xl,
    marginBottom: spacing.xl,
  },
  title: {
    ...typography.h1,
    fontSize: 28,
    fontWeight: '800',
    textAlign: 'center',
  },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
    marginTop: spacing.sm,
    textAlign: 'center',
  },
  optionsBlock: {
    flex: 1,
    gap: spacing.sm,
    justifyContent: 'center',
  },
  optionRow: {
    height: 64,
    backgroundColor: colors.cardBackground,
    borderRadius: radius.md,
    paddingHorizontal: spacing.base,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  optionPressed: {
    opacity: 0.85,
  },
  optionLabel: {
    ...typography.body,
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 1.4,
    textTransform: 'uppercase',
    color: colors.black,
  },
  bottomBlock: {
    marginTop: spacing.xl,
    gap: spacing.sm,
  },
  bottomCaption: {
    ...typography.caption,
    color: colors.textSecondary,
    textAlign: 'center',
  },
});
