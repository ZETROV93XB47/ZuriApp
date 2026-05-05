import React from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { FontAwesome5, Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { ScreenContainer } from '../../components/ScreenContainer';
import { AppHeader } from '../../components/AppHeader';
import { PrimaryButton } from '../../components/PrimaryButton';

import { useCart } from '../../context/CartContext';
import { addresses, paymentMethods } from '../../data/orders';
import { RootStackParamList } from '../../navigation/types';
import { colors, radius, spacing, typography } from '../../theme';
import { formatPrice } from '../../utils/format';

type CheckoutNavigation = NativeStackNavigationProp<RootStackParamList>;

const SHIPPING_DATE_LABEL = 'May 24, 2026';

export default function CheckoutScreen() {
  const navigation = useNavigation<CheckoutNavigation>();
  const { items, subtotal, shippingFee, total, clear } = useCart();

  const address = addresses[0];
  const card = paymentMethods.find((p) => p.brand === 'visa') ?? paymentMethods[0];

  const handlePay = () => {
    clear();
    navigation.navigate('OrderTracking', { orderId: 'ord1' });
  };

  return (
    <ScreenContainer background="white">
      <AppHeader variant="titled" title="CHECKOUT" />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <SectionCard title="Shipping address" actionLabel="Change">
          <Text style={styles.bold}>{address.label}</Text>
          <Text style={styles.line}>{address.fullName}</Text>
          <Text style={styles.line}>{address.street}</Text>
          <Text style={styles.line}>
            {address.city} {address.zipCode}
          </Text>
          <Text style={styles.line}>{address.country}</Text>
        </SectionCard>

        <SectionCard title="Shipping method">
          <View style={styles.methodRow}>
            <View style={styles.radioOuter}>
              <View style={styles.radioInner} />
            </View>
            <View style={styles.methodBody}>
              <Text style={styles.bold}>Standard delivery</Text>
              <Text style={styles.muted}>{SHIPPING_DATE_LABEL}</Text>
            </View>
            <Text style={styles.bold}>Free</Text>
          </View>
        </SectionCard>

        <SectionCard title="Payment method" actionLabel="Change">
          <View style={styles.cardRow}>
            <View style={styles.cardIcon}>
              <FontAwesome5 name="cc-visa" size={22} color={colors.black} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.bold}>{card.label}</Text>
              {card.last4 ? (
                <Text style={styles.muted}>**** **** **** {card.last4}</Text>
              ) : null}
            </View>
          </View>
        </SectionCard>

        <SectionCard title="Order summary">
          {items.map((item) => (
            <View key={item.id} style={styles.summaryItem}>
              <Image source={{ uri: item.product.images[0] }} style={styles.summaryImage} />
              <View style={styles.summaryItemBody}>
                <Text style={styles.summaryItemName} numberOfLines={1}>
                  {item.product.name}
                </Text>
                <Text style={styles.muted}>Qty {item.quantity}</Text>
              </View>
              <Text style={styles.summaryItemPrice}>
                {formatPrice(item.product.price * item.quantity)}
              </Text>
            </View>
          ))}

          <View style={styles.summaryDivider} />

          <View style={styles.summaryLineRow}>
            <Text style={styles.muted}>Subtotal</Text>
            <Text style={styles.summaryValue}>{formatPrice(subtotal)}</Text>
          </View>
          <View style={styles.summaryLineRow}>
            <Text style={styles.muted}>Shipping</Text>
            <Text style={styles.summaryValue}>
              {shippingFee === 0 ? 'Free' : formatPrice(shippingFee)}
            </Text>
          </View>
          <View style={styles.summaryDivider} />
          <View style={styles.summaryLineRow}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>{formatPrice(total)}</Text>
          </View>
        </SectionCard>
      </ScrollView>

      <View style={styles.bottomBar}>
        <PrimaryButton
          label={`PAY  PAY  ${formatPrice(total)}`}
          variant="primary"
          size="lg"
          iconLeft={<Ionicons name="logo-apple" size={18} color={colors.white} />}
          onPress={handlePay}
        />
      </View>
    </ScreenContainer>
  );
}

interface SectionCardProps {
  title: string;
  actionLabel?: string;
  onAction?: () => void;
  children: React.ReactNode;
}

const SectionCard: React.FC<SectionCardProps> = ({ title, actionLabel, onAction, children }) => (
  <View style={styles.card}>
    <View style={styles.cardHeader}>
      <Text style={styles.cardTitle}>{title}</Text>
      {actionLabel ? (
        <Pressable onPress={onAction} hitSlop={6}>
          <Text style={styles.action}>{actionLabel}</Text>
        </Pressable>
      ) : null}
    </View>
    {children}
  </View>
);

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.base,
    paddingBottom: spacing.xl,
    gap: spacing.base,
  },
  card: {
    backgroundColor: colors.cardBackground,
    borderRadius: radius.md,
    padding: spacing.base,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  cardTitle: { ...typography.sectionTitle, fontSize: 12 },
  action: { ...typography.button, color: colors.red, fontSize: 12 },

  bold: { ...typography.body, fontWeight: '600' },
  line: { ...typography.body, color: colors.textSecondary, marginTop: 2 },
  muted: { ...typography.bodySmall },

  methodRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  radioOuter: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    borderColor: colors.black,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.black,
  },
  methodBody: { flex: 1 },

  cardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  cardIcon: {
    width: 44,
    height: 32,
    borderRadius: radius.sm,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },

  summaryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.xs,
  },
  summaryImage: {
    width: 44,
    height: 44,
    borderRadius: radius.sm,
    backgroundColor: colors.white,
  },
  summaryItemBody: { flex: 1 },
  summaryItemName: { ...typography.body, fontSize: 13, fontWeight: '500' },
  summaryItemPrice: { ...typography.price, fontSize: 14 },

  summaryDivider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.borderStrong,
    marginVertical: spacing.sm,
  },
  summaryLineRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.xxs,
  },
  summaryValue: { ...typography.body, fontWeight: '600' },
  totalLabel: { ...typography.h3, fontSize: 16 },
  totalValue: { ...typography.priceLarge, fontSize: 20 },

  bottomBar: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.base,
    paddingBottom: spacing.lg,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
    backgroundColor: colors.white,
  },
});
