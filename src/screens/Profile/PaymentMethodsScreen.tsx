import React from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { Feather, FontAwesome5, Ionicons } from '@expo/vector-icons';

import { ScreenContainer } from '../../components/ScreenContainer';
import { AppHeader } from '../../components/AppHeader';
import { PrimaryButton } from '../../components/PrimaryButton';

import { paymentMethods } from '../../data/orders';
import { PaymentMethod } from '../../types';
import { colors, radius, spacing, typography } from '../../theme';

const renderBrandIcon = (method: PaymentMethod) => {
  switch (method.brand) {
    case 'visa':
      return <FontAwesome5 name="cc-visa" size={28} color={colors.black} />;
    case 'mastercard':
      return <FontAwesome5 name="cc-mastercard" size={28} color={colors.black} />;
    case 'apple-pay':
      return <Ionicons name="logo-apple" size={28} color={colors.black} />;
    case 'paypal':
      return <FontAwesome5 name="cc-paypal" size={28} color={colors.black} />;
    default:
      return <Feather name="credit-card" size={24} color={colors.black} />;
  }
};

export default function PaymentMethodsScreen() {
  const handleMore = (method: PaymentMethod) => {
    Alert.alert(method.label, 'Manage this payment method (mock).');
  };

  const handleAdd = () => {
    Alert.alert('Add card', 'New card form (mock).');
  };

  return (
    <ScreenContainer scroll background="white">
      <AppHeader variant="titled" title="PAYMENT METHODS" />

      <View style={styles.hero}>
        <Text style={typography.h2}>Moyens de paiement</Text>
        <Text style={styles.heroSub}>Manage your saved cards</Text>
      </View>

      <View style={styles.list}>
        {paymentMethods.map((method) => (
          <View key={method.id} style={styles.card}>
            <View style={styles.brandIcon}>{renderBrandIcon(method)}</View>

            <View style={styles.middle}>
              <Text style={styles.label}>{method.label}</Text>
              {method.last4 ? (
                <Text style={styles.last4}>{`**** **** **** ${method.last4}`}</Text>
              ) : null}
            </View>

            {method.isDefault ? (
              <View style={styles.defaultPill}>
                <Text style={styles.defaultPillText}>Default</Text>
              </View>
            ) : (
              <Pressable
                onPress={() => handleMore(method)}
                hitSlop={6}
                style={({ pressed }) => pressed && styles.pressed}
              >
                <Feather name="more-horizontal" size={20} color={colors.textSecondary} />
              </Pressable>
            )}
          </View>
        ))}
      </View>

      <View style={styles.cta}>
        <PrimaryButton
          label="ADD NEW CARD"
          variant="primary"
          size="lg"
          iconLeft={<Feather name="plus" size={18} color={colors.white} />}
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
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.cardBackground,
    borderRadius: radius.md,
    padding: spacing.base,
    gap: spacing.base,
  },
  brandIcon: {
    width: 44,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  middle: {
    flex: 1,
    gap: spacing.xxs,
  },
  label: {
    ...typography.body,
    fontWeight: '700',
  },
  last4: {
    ...typography.caption,
    color: colors.textSecondary,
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
