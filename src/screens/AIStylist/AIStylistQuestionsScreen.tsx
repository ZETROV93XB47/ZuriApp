import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { ScreenContainer } from '../../components/ScreenContainer';
import { AppHeader } from '../../components/AppHeader';
import { PrimaryButton } from '../../components/PrimaryButton';

import { RootStackParamList } from '../../navigation/types';
import {
  BodyType,
  StylePreference,
  StylistAnswers,
  StylistEvent,
} from '../../types/stylist';
import { colors, radius, spacing, typography } from '../../theme';

type StylistNavigation = NativeStackNavigationProp<RootStackParamList>;

interface OptionDef<T extends string> {
  value: T;
  label: string;
  icon: keyof typeof Feather.glyphMap;
}

interface BudgetDef {
  value: number;
  label: string;
}

const BODY_OPTIONS: OptionDef<BodyType>[] = [
  { value: 'SLIM', label: 'Slim', icon: 'user' },
  { value: 'ATHLETIC', label: 'Athletic', icon: 'user' },
  { value: 'REGULAR', label: 'Regular', icon: 'user' },
  { value: 'STOCKY', label: 'Stocky', icon: 'user' },
];

const STYLE_OPTIONS: OptionDef<StylePreference>[] = [
  { value: 'MINIMAL', label: 'Minimal', icon: 'minimize-2' },
  { value: 'ELEGANT', label: 'Elegant', icon: 'feather' },
  { value: 'STREETWEAR', label: 'Streetwear', icon: 'zap' },
  { value: 'LUXURY', label: 'Luxury', icon: 'star' },
];

const BUDGET_OPTIONS: BudgetDef[] = [
  { value: 100, label: '€100' },
  { value: 150, label: '€150' },
  { value: 250, label: '€250' },
  { value: 500, label: '€500+' },
];

const EVENT_OPTIONS: OptionDef<StylistEvent>[] = [
  { value: 'WORK', label: 'Work', icon: 'briefcase' },
  { value: 'DATE_NIGHT', label: 'Date Night', icon: 'heart' },
  { value: 'PARTY', label: 'Party', icon: 'music' },
  { value: 'TRAVEL', label: 'Travel', icon: 'compass' },
  { value: 'SUMMER_PARIS', label: 'Summer Paris', icon: 'sun' },
  { value: 'LUXURY_STREETWEAR', label: 'Luxury Street', icon: 'award' },
];

const TOTAL_STEPS = 4;

interface StepConfig {
  title: string;
  subtitle: string;
}

const STEP_CONFIG: StepConfig[] = [
  { title: 'What is your body type?', subtitle: 'Pick the silhouette closest to yours.' },
  { title: 'Your style?', subtitle: 'How do you want to feel today.' },
  { title: 'Your budget?', subtitle: 'Set the total spend per look.' },
  { title: 'For which event?', subtitle: 'Where will you wear this look.' },
];

export default function AIStylistQuestionsScreen() {
  const navigation = useNavigation<StylistNavigation>();
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [answers, setAnswers] = useState<StylistAnswers>({});

  const isLastStep = currentStep === TOTAL_STEPS - 1;
  const stepInfo = STEP_CONFIG[currentStep];

  const isCurrentStepValid = useMemo<boolean>(() => {
    switch (currentStep) {
      case 0:
        return answers.bodyType !== undefined;
      case 1:
        return answers.style !== undefined;
      case 2:
        return answers.budget !== undefined;
      case 3:
        return answers.event !== undefined;
      default:
        return false;
    }
  }, [currentStep, answers]);

  const handleNext = () => {
    if (!isCurrentStepValid) return;
    if (isLastStep) {
      navigation.navigate('AIStylistResult', {});
      return;
    }
    setCurrentStep((s) => Math.min(s + 1, TOTAL_STEPS - 1));
  };

  const handleBack = () => {
    if (currentStep === 0) {
      if (navigation.canGoBack()) navigation.goBack();
      return;
    }
    setCurrentStep((s) => Math.max(0, s - 1));
  };

  return (
    <ScreenContainer background="white">
      <AppHeader variant="detail" onBack={handleBack} />

      <View style={styles.stepHeader}>
        <Text style={styles.stepLabel}>
          STEP {currentStep + 1} OF {TOTAL_STEPS}
        </Text>
        <View style={styles.progressRow}>
          {Array.from({ length: TOTAL_STEPS }).map((_, idx) => (
            <View
              key={idx}
              style={[
                styles.progressSegment,
                idx <= currentStep ? styles.progressSegmentActive : styles.progressSegmentIdle,
              ]}
            />
          ))}
        </View>
      </View>

      <ScrollView
        style={styles.body}
        contentContainerStyle={styles.bodyContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>{stepInfo.title}</Text>
        <Text style={styles.subtitle}>{stepInfo.subtitle}</Text>

        {currentStep === 0 && (
          <View style={styles.gridTwo}>
            {BODY_OPTIONS.map((opt) => (
              <BigOptionCard
                key={opt.value}
                label={opt.label}
                icon={opt.icon}
                active={answers.bodyType === opt.value}
                onPress={() => setAnswers((a) => ({ ...a, bodyType: opt.value }))}
              />
            ))}
          </View>
        )}

        {currentStep === 1 && (
          <View style={styles.gridTwo}>
            {STYLE_OPTIONS.map((opt) => (
              <BigOptionCard
                key={opt.value}
                label={opt.label}
                icon={opt.icon}
                active={answers.style === opt.value}
                onPress={() => setAnswers((a) => ({ ...a, style: opt.value }))}
              />
            ))}
          </View>
        )}

        {currentStep === 2 && (
          <View style={styles.budgetCol}>
            {BUDGET_OPTIONS.map((opt) => (
              <BudgetRow
                key={opt.value}
                label={opt.label}
                active={answers.budget === opt.value}
                onPress={() => setAnswers((a) => ({ ...a, budget: opt.value }))}
              />
            ))}
          </View>
        )}

        {currentStep === 3 && (
          <View style={styles.gridTwo}>
            {EVENT_OPTIONS.map((opt) => (
              <SmallOptionCard
                key={opt.value}
                label={opt.label}
                icon={opt.icon}
                active={answers.event === opt.value}
                onPress={() => setAnswers((a) => ({ ...a, event: opt.value }))}
              />
            ))}
          </View>
        )}
      </ScrollView>

      <View style={styles.bottomBar}>
        <PrimaryButton
          label={isLastStep ? 'GET MY LOOK' : 'NEXT'}
          variant={isLastStep ? 'red' : 'primary'}
          size="lg"
          disabled={!isCurrentStepValid}
          onPress={handleNext}
        />
      </View>
    </ScreenContainer>
  );
}

interface BigOptionProps {
  label: string;
  icon: keyof typeof Feather.glyphMap;
  active: boolean;
  onPress: () => void;
}

const BigOptionCard: React.FC<BigOptionProps> = ({ label, icon, active, onPress }) => (
  <Pressable
    onPress={onPress}
    style={({ pressed }) => [
      styles.bigCard,
      active ? styles.bigCardActive : styles.bigCardIdle,
      pressed && styles.cardPressed,
    ]}
  >
    <Feather name={icon} size={24} color={active ? colors.white : colors.black} />
    <Text style={[styles.bigCardLabel, active && styles.bigCardLabelActive]}>{label}</Text>
  </Pressable>
);

const SmallOptionCard: React.FC<BigOptionProps> = ({ label, icon, active, onPress }) => (
  <Pressable
    onPress={onPress}
    style={({ pressed }) => [
      styles.smallCard,
      active ? styles.bigCardActive : styles.bigCardIdle,
      pressed && styles.cardPressed,
    ]}
  >
    <Feather name={icon} size={20} color={active ? colors.white : colors.black} />
    <Text style={[styles.smallCardLabel, active && styles.bigCardLabelActive]}>{label}</Text>
  </Pressable>
);

interface BudgetRowProps {
  label: string;
  active: boolean;
  onPress: () => void;
}

const BudgetRow: React.FC<BudgetRowProps> = ({ label, active, onPress }) => (
  <Pressable
    onPress={onPress}
    style={({ pressed }) => [
      styles.budgetRow,
      active ? styles.bigCardActive : styles.bigCardIdle,
      pressed && styles.cardPressed,
    ]}
  >
    <Text style={[styles.budgetLabel, active && styles.bigCardLabelActive]}>{label}</Text>
    {active ? <Feather name="check" size={18} color={colors.white} /> : null}
  </Pressable>
);

const styles = StyleSheet.create({
  stepHeader: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    paddingBottom: spacing.base,
    gap: spacing.sm,
  },
  stepLabel: {
    ...typography.overline,
  },
  progressRow: {
    flexDirection: 'row',
    gap: spacing.xs,
  },
  progressSegment: {
    flex: 1,
    height: 3,
    borderRadius: radius.pill,
  },
  progressSegmentActive: {
    backgroundColor: colors.black,
  },
  progressSegmentIdle: {
    backgroundColor: colors.border,
  },
  body: { flex: 1 },
  bodyContent: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.xl,
  },
  title: {
    ...typography.h2,
  },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
    marginTop: spacing.sm,
    marginBottom: spacing.xl,
  },
  gridTwo: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.base,
  },
  bigCard: {
    width: '48%',
    height: 120,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    borderWidth: 1,
  },
  smallCard: {
    width: '48%',
    height: 100,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    borderWidth: 1,
  },
  bigCardIdle: {
    backgroundColor: colors.cardBackground,
    borderColor: colors.cardBackground,
  },
  bigCardActive: {
    backgroundColor: colors.black,
    borderColor: colors.red,
  },
  cardPressed: {
    opacity: 0.85,
  },
  bigCardLabel: {
    ...typography.body,
    fontSize: 14,
    fontWeight: '600',
    color: colors.black,
  },
  smallCardLabel: {
    ...typography.body,
    fontSize: 13,
    fontWeight: '600',
    color: colors.black,
  },
  bigCardLabelActive: {
    color: colors.white,
  },
  budgetCol: {
    gap: spacing.sm,
  },
  budgetRow: {
    height: 60,
    borderRadius: radius.md,
    paddingHorizontal: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
  },
  budgetLabel: {
    ...typography.h3,
    fontSize: 16,
    color: colors.black,
  },
  bottomBar: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.base,
    paddingBottom: spacing.lg,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
    backgroundColor: colors.white,
  },
});
