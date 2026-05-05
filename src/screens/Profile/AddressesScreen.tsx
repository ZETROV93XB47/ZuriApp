import React from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';

import { ScreenContainer } from '../../components/ScreenContainer';
import { AppHeader } from '../../components/AppHeader';
import { PrimaryButton } from '../../components/PrimaryButton';

import { addresses } from '../../data/orders';
import { Address } from '../../types';
import { colors, radius, spacing, typography } from '../../theme';

export default function AddressesScreen() {
  const handleEdit = (addr: Address) => {
    Alert.alert('Edit address', `Editing "${addr.label}" (mock).`);
  };

  const handleDelete = (addr: Address) => {
    Alert.alert('Delete address', `Delete "${addr.label}"?`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive' },
    ]);
  };

  const handleAdd = () => {
    Alert.alert('Add address', 'New address form (mock).');
  };

  return (
    <ScreenContainer scroll background="white">
      <AppHeader variant="titled" title="ADDRESSES" />

      <View style={styles.hero}>
        <Text style={typography.h2}>Mes adresses</Text>
        <Text style={styles.heroSub}>Manage your shipping addresses</Text>
      </View>

      <View style={styles.list}>
        {addresses.map((addr) => (
          <View key={addr.id} style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.label}>{addr.label}</Text>
              {addr.isDefault ? (
                <View style={styles.defaultPill}>
                  <Text style={styles.defaultPillText}>Default</Text>
                </View>
              ) : null}
            </View>
            <Text style={styles.fullName}>{addr.fullName}</Text>
            <Text style={styles.line}>{addr.street}</Text>
            <Text style={styles.line}>
              {addr.city} {addr.zipCode}
            </Text>
            <Text style={styles.line}>{addr.country}</Text>

            <View style={styles.cardFooter}>
              <Pressable
                onPress={() => handleEdit(addr)}
                hitSlop={6}
                style={({ pressed }) => pressed && styles.pressed}
              >
                <Text style={styles.editLink}>Edit</Text>
              </Pressable>
              <Pressable
                onPress={() => handleDelete(addr)}
                hitSlop={6}
                style={({ pressed }) => pressed && styles.pressed}
              >
                <Text style={styles.deleteLink}>Delete</Text>
              </Pressable>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.cta}>
        <PrimaryButton
          label="ADD NEW ADDRESS"
          variant="secondary"
          size="lg"
          iconLeft={<Feather name="plus" size={18} color={colors.black} />}
          onPress={handleAdd}
        />
      </View>

      <View style={styles.bottomSpacer} />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  hero: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.base,
    gap: spacing.xs,
  },
  heroSub: {
    ...typography.body,
    color: colors.textSecondary,
  },
  list: {
    paddingHorizontal: spacing.lg,
    gap: spacing.base,
  },
  card: {
    backgroundColor: colors.cardBackground,
    borderRadius: radius.md,
    padding: spacing.base,
    gap: spacing.xs,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.xs,
  },
  label: {
    ...typography.body,
    fontWeight: '700',
  },
  defaultPill: {
    backgroundColor: colors.red,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
  },
  defaultPillText: {
    ...typography.tag,
    fontSize: 9,
  },
  fullName: {
    ...typography.body,
  },
  line: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: spacing.lg,
    marginTop: spacing.sm,
  },
  editLink: {
    ...typography.body,
    fontSize: 13,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  deleteLink: {
    ...typography.body,
    fontSize: 13,
    color: colors.red,
    fontWeight: '600',
  },
  pressed: {
    opacity: 0.6,
  },
  cta: {
    paddingHorizontal: spacing.lg,
    marginTop: spacing.xl,
  },
  bottomSpacer: {
    height: spacing.huge,
  },
});
