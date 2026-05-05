import React, { useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Feather, Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { ScreenContainer } from '../../components/ScreenContainer';
import { AppHeader } from '../../components/AppHeader';
import { PrimaryButton } from '../../components/PrimaryButton';
import { EmptyState } from '../../components/EmptyState';

import { useCart } from '../../context/CartContext';
import { CartItem } from '../../types';
import { RootStackParamList } from '../../navigation/types';
import { colors, radius, spacing, typography } from '../../theme';
import { formatPrice } from '../../utils/format';

type CartNavigation = NativeStackNavigationProp<RootStackParamList>;

export default function CartScreen() {
  const navigation = useNavigation<CartNavigation>();
  const { items, count, subtotal, shippingFee, total, removeItem, updateQuantity } = useCart();
  const [promo, setPromo] = useState('');

  if (items.length === 0) {
    return (
      <ScreenContainer background="white">
        <AppHeader variant="titled" title="MY BAG (0)" />
        <View style={styles.emptyWrap}>
          <EmptyState
            icon="shopping-bag"
            title="Your bag is empty"
            message="Discover the latest collection."
            cta={
              <PrimaryButton
                label="DÉCOUVRIR"
                variant="primary"
                size="md"
                onPress={() => navigation.navigate('NewArrivals')}
              />
            }
          />
        </View>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer background="white">
      <AppHeader variant="titled" title={`MY BAG (${count})`} />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.itemsBlock}>
          {items.map((item) => (
            <CartRow
              key={item.id}
              item={item}
              onRemove={() => removeItem(item.id)}
              onIncrement={() => updateQuantity(item.id, item.quantity + 1)}
              onDecrement={() => updateQuantity(item.id, item.quantity - 1)}
            />
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Promo code</Text>
          <View style={styles.promoRow}>
            <TextInput
              value={promo}
              onChangeText={setPromo}
              placeholder="Enter code"
              placeholderTextColor={colors.textTertiary}
              autoCapitalize="characters"
              style={styles.promoInput}
            />
            <PrimaryButton
              label="APPLY"
              variant="primary"
              size="sm"
              fullWidth={false}
              style={styles.applyBtn}
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Order summary</Text>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Subtotal</Text>
            <Text style={styles.summaryValue}>{formatPrice(subtotal)}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Shipping</Text>
            <Text style={styles.summaryValue}>
              {shippingFee === 0 ? 'Free' : formatPrice(shippingFee)}
            </Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.summaryRow}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>{formatPrice(total)}</Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.bottomBar}>
        <PrimaryButton
          label={`CHECKOUT — ${formatPrice(total)}`}
          variant="red"
          size="lg"
          onPress={() => navigation.navigate('Checkout')}
        />
        <View style={{ height: spacing.sm }} />
        <PrimaryButton
          label="PAY WITH  PAY"
          variant="primary"
          size="lg"
          iconLeft={<Ionicons name="logo-apple" size={18} color={colors.white} />}
          onPress={() => navigation.navigate('Checkout')}
        />
      </View>
    </ScreenContainer>
  );
}

interface CartRowProps {
  item: CartItem;
  onRemove: () => void;
  onIncrement: () => void;
  onDecrement: () => void;
}

const CartRow: React.FC<CartRowProps> = ({ item, onRemove, onIncrement, onDecrement }) => (
  <View style={styles.row}>
    <Image source={{ uri: item.product.images[0] }} style={styles.rowImage} />
    <View style={styles.rowBody}>
      <Text style={styles.rowName} numberOfLines={2}>
        {item.product.name}
      </Text>
      <Text style={styles.rowMeta}>
        Size: {item.size} · Color: {item.color}
      </Text>
      <Text style={styles.rowPrice}>{formatPrice(item.product.price * item.quantity)}</Text>
      <View style={styles.qtyRow}>
        <Pressable
          onPress={onDecrement}
          hitSlop={6}
          style={({ pressed }) => [styles.qtyBtn, pressed && styles.pressed]}
        >
          <Feather name="minus" size={14} color={colors.black} />
        </Pressable>
        <Text style={styles.qtyValue}>{item.quantity}</Text>
        <Pressable
          onPress={onIncrement}
          hitSlop={6}
          style={({ pressed }) => [styles.qtyBtn, pressed && styles.pressed]}
        >
          <Feather name="plus" size={14} color={colors.black} />
        </Pressable>
      </View>
    </View>
    <Pressable onPress={onRemove} hitSlop={10} style={styles.trashBtn}>
      <Feather name="trash-2" size={18} color={colors.textSecondary} />
    </Pressable>
  </View>
);

const styles = StyleSheet.create({
  emptyWrap: { flex: 1 },
  scroll: { flex: 1 },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.base,
    paddingBottom: spacing.xl,
  },
  itemsBlock: {
    marginBottom: spacing.lg,
  },
  row: {
    flexDirection: 'row',
    paddingVertical: spacing.base,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
    gap: spacing.base,
  },
  rowImage: {
    width: 88,
    height: 100,
    borderRadius: radius.sm,
    backgroundColor: colors.cardBackground,
  },
  rowBody: { flex: 1, justifyContent: 'space-between' },
  rowName: {
    ...typography.h3,
    fontSize: 14,
    lineHeight: 18,
  },
  rowMeta: {
    ...typography.caption,
    marginTop: spacing.xxs,
  },
  rowPrice: {
    ...typography.price,
    marginTop: spacing.xs,
  },
  qtyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.sm,
    gap: spacing.sm,
  },
  qtyBtn: {
    width: 28,
    height: 28,
    borderRadius: radius.sm,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white,
  },
  qtyValue: {
    ...typography.body,
    fontWeight: '600',
    minWidth: 16,
    textAlign: 'center',
  },
  pressed: { opacity: 0.6 },
  trashBtn: {
    width: 32,
    alignItems: 'flex-end',
    justifyContent: 'flex-start',
    paddingTop: spacing.xs,
  },
  section: {
    marginTop: spacing.lg,
  },
  sectionTitle: {
    ...typography.sectionTitle,
    marginBottom: spacing.md,
  },
  promoRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    alignItems: 'center',
  },
  promoInput: {
    flex: 1,
    height: 44,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.base,
    backgroundColor: colors.white,
    color: colors.black,
    fontSize: 14,
    letterSpacing: 0.5,
  },
  applyBtn: {
    paddingHorizontal: spacing.lg,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.xs,
  },
  summaryLabel: { ...typography.body, color: colors.textSecondary },
  summaryValue: { ...typography.body, fontWeight: '600' },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.border,
    marginVertical: spacing.sm,
  },
  totalLabel: { ...typography.h3 },
  totalValue: { ...typography.priceLarge },
  bottomBar: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.base,
    paddingBottom: spacing.lg,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
    backgroundColor: colors.white,
  },
});
