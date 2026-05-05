import React, { useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';

import { ScreenContainer } from '../../components/ScreenContainer';
import { AppHeader } from '../../components/AppHeader';
import { PrimaryButton } from '../../components/PrimaryButton';
import { Chip, ChipRow } from '../../components/Chip';
import { EmptyState } from '../../components/EmptyState';

import { productById } from '../../data/products';
import { colors, radius, spacing, typography } from '../../theme';
import { RootStackScreenProps } from '../../navigation/types';

type Props = RootStackScreenProps<'SizeFit'>;

type Tab = 'guide' | 'ai';

interface FitReason {
  id: string;
  label: string;
}

const FIT_REASONS: FitReason[] = [
  { id: 'chest', label: 'Perfect chest fit' },
  { id: 'sleeve', label: 'Ideal sleeve length' },
  { id: 'shoulder', label: 'Comfortable shoulder' },
];

interface SizeRow {
  size: string;
  chest: number;
  waist: number;
  sleeve: number;
}

const SIZE_TABLE: SizeRow[] = [
  { size: 'XS', chest: 88, waist: 72, sleeve: 60 },
  { size: 'S', chest: 92, waist: 76, sleeve: 62 },
  { size: 'M', chest: 96, waist: 80, sleeve: 64 },
  { size: 'L', chest: 100, waist: 84, sleeve: 66 },
  { size: 'XL', chest: 104, waist: 88, sleeve: 68 },
];

export default function SizeFitScreen({ navigation, route }: Props) {
  const { productId } = route.params;
  const product = productById(productId);
  const [tab, setTab] = useState<Tab>('ai');

  if (!product) {
    return (
      <ScreenContainer background="white">
        <AppHeader variant="titled" title="SIZE & FIT" />
        <EmptyState
          icon="alert-circle"
          title="Produit introuvable"
          message="Impossible de charger les informations de taille."
          cta={
            <PrimaryButton
              label="FERMER"
              variant="primary"
              size="md"
              onPress={() => navigation.goBack()}
              fullWidth={false}
            />
          }
        />
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer scroll background="white">
      <AppHeader variant="titled" title="SIZE & FIT" />

      <View style={styles.heroWrap}>
        <Image source={{ uri: product.images[0] }} style={styles.hero} resizeMode="cover" />
      </View>

      <View style={styles.tabs}>
        <ChipRow>
          <Chip label="Size Guide" active={tab === 'guide'} onPress={() => setTab('guide')} />
          <Chip label="AI Fit" active={tab === 'ai'} onPress={() => setTab('ai')} />
        </ChipRow>
      </View>

      {tab === 'ai' ? (
        <View style={styles.section}>
          <View style={styles.aiCard}>
            <View style={styles.wandWrap}>
              <MaterialCommunityIcons name="auto-fix" size={28} color={colors.red} />
            </View>
            <Text style={styles.aiTitle}>
              Our AI recommends size based on your recent measurements
            </Text>
            <Text style={styles.aiSize}>
              {String(product.recommendedSize ?? product.sizes[0])}
            </Text>
            <Text style={styles.aiSizeMeta}>EU 48</Text>
          </View>

          <View style={styles.reasonsList}>
            {FIT_REASONS.map((reason) => (
              <View key={reason.id} style={styles.reasonRow}>
                <View style={styles.checkCircle}>
                  <Feather name="check" size={14} color={colors.success} />
                </View>
                <Text style={styles.reasonLabel}>{reason.label}</Text>
              </View>
            ))}
          </View>

          <PrimaryButton
            label="UPDATE MY MEASUREMENTS"
            variant="primary"
            size="lg"
            onPress={() => navigation.goBack()}
          />
        </View>
      ) : (
        <View style={styles.section}>
          <Text style={styles.tableHint}>
            Mesures en centimètres. Référence à une coupe ajustée ZURY.
          </Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.table}>
              <View style={[styles.tableRow, styles.tableHeaderRow]}>
                <Text style={[styles.cell, styles.headerCell, styles.sizeCol]}>Size</Text>
                <Text style={[styles.cell, styles.headerCell, styles.dataCol]}>Chest</Text>
                <Text style={[styles.cell, styles.headerCell, styles.dataCol]}>Waist</Text>
                <Text style={[styles.cell, styles.headerCell, styles.dataCol]}>Sleeve</Text>
              </View>
              {SIZE_TABLE.map((row) => (
                <View key={row.size} style={styles.tableRow}>
                  <Text style={[styles.cell, styles.sizeCol, styles.sizeLabel]}>
                    {row.size}
                  </Text>
                  <Text style={[styles.cell, styles.dataCol]}>{row.chest}</Text>
                  <Text style={[styles.cell, styles.dataCol]}>{row.waist}</Text>
                  <Text style={[styles.cell, styles.dataCol]}>{row.sleeve}</Text>
                </View>
              ))}
            </View>
          </ScrollView>
        </View>
      )}

      <View style={styles.bottomSpacer} />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  heroWrap: {
    paddingHorizontal: spacing.lg,
    marginTop: spacing.base,
  },
  hero: {
    width: '100%',
    height: 220,
    borderRadius: radius.lg,
    backgroundColor: colors.cardBackground,
  },
  tabs: {
    paddingHorizontal: spacing.lg,
    marginTop: spacing.lg,
  },
  section: {
    paddingHorizontal: spacing.lg,
    marginTop: spacing.xl,
    gap: spacing.lg,
  },

  // AI Fit
  aiCard: {
    backgroundColor: colors.cardBackground,
    borderRadius: radius.lg,
    padding: spacing.xl,
    alignItems: 'center',
    gap: spacing.sm,
  },
  wandWrap: {
    width: 56,
    height: 56,
    borderRadius: radius.pill,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  aiTitle: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
    paddingHorizontal: spacing.sm,
  },
  aiSize: {
    fontSize: 56,
    fontWeight: '800',
    color: colors.black,
    letterSpacing: 1,
    marginTop: spacing.sm,
  },
  aiSizeMeta: {
    ...typography.overline,
    color: colors.textSecondary,
  },

  reasonsList: {
    gap: spacing.sm,
  },
  reasonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.sm,
  },
  checkCircle: {
    width: 24,
    height: 24,
    borderRadius: radius.pill,
    backgroundColor: colors.cardBackground,
    alignItems: 'center',
    justifyContent: 'center',
  },
  reasonLabel: {
    ...typography.body,
    color: colors.black,
  },

  // Size guide table
  tableHint: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
  table: {
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    borderRadius: radius.md,
    overflow: 'hidden',
    minWidth: 320,
  },
  tableRow: {
    flexDirection: 'row',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  tableHeaderRow: {
    backgroundColor: colors.cardBackground,
  },
  cell: {
    paddingVertical: spacing.sm + 2,
    paddingHorizontal: spacing.base,
    ...typography.body,
    fontSize: 13,
    color: colors.black,
  },
  headerCell: {
    ...typography.overline,
    color: colors.textSecondary,
  },
  sizeCol: {
    width: 80,
  },
  dataCol: {
    width: 80,
    textAlign: 'center',
  },
  sizeLabel: {
    fontWeight: '700',
  },

  bottomSpacer: {
    height: spacing.huge,
  },
});
