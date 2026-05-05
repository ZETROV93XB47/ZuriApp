import React from 'react';
import { Alert, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';

import { ScreenContainer } from '../../components/ScreenContainer';
import { AppHeader } from '../../components/AppHeader';
import { PrimaryButton } from '../../components/PrimaryButton';
import { OrderProgress } from '../../components/OrderProgress';

import { orders, addresses } from '../../data/orders';
import { Order, OrderItem, OrderStatus } from '../../types';
import { RootStackScreenProps } from '../../navigation/types';
import { colors, radius, spacing, typography } from '../../theme';
import { formatPrice } from '../../utils/format';

const STATUS_LABEL: Record<OrderStatus, string> = {
  ORDERED: 'ORDERED',
  PREPARED: 'PREPARED',
  SHIPPED: 'IN TRANSIT',
  DELIVERED: 'DELIVERED',
};

const ESTIMATED_LABEL = 'May 24, 2026';

const tagBackground = (status: OrderStatus): string => {
  if (status === 'SHIPPED') return colors.red;
  if (status === 'DELIVERED') return colors.black;
  return colors.textSecondary;
};

export default function OrderTrackingScreen({
  route,
}: RootStackScreenProps<'OrderTracking'>) {
  const { orderId } = route.params;
  const order: Order = orders.find((o) => o.id === orderId) ?? orders[0];
  const address = addresses[0];

  return (
    <ScreenContainer scroll background="white">
      <AppHeader variant="titled" title={`ORDER #${order.number}`} />

      <View style={styles.content}>
        <View>
          <View style={[styles.statusTag, { backgroundColor: tagBackground(order.status) }]}>
            <Text style={styles.statusTagText}>{STATUS_LABEL[order.status]}</Text>
          </View>
          <Text style={styles.estimate}>Estimated delivery: {ESTIMATED_LABEL}</Text>
        </View>

        <View style={styles.progressWrap}>
          <OrderProgress status={order.status} />
        </View>

        <PrimaryButton
          label="TRACK ON MAP"
          variant="secondary"
          size="md"
          iconLeft={<Feather name="map" size={16} color={colors.black} />}
          onPress={() => Alert.alert('Live tracking', 'Map view coming soon.')}
        />

        <View>
          <Text style={styles.sectionTitle}>Shipping to</Text>
          <View style={styles.addressBox}>
            <Text style={styles.addrBold}>{address.label}</Text>
            <Text style={styles.addrLine}>{address.fullName}</Text>
            <Text style={styles.addrLine}>{address.street}</Text>
            <Text style={styles.addrLine}>
              {address.city} {address.zipCode}, {address.country}
            </Text>
          </View>
        </View>

        <View>
          <Text style={styles.sectionTitle}>Items ({order.items.length})</Text>
          <View style={styles.itemsList}>
            {order.items.map((item, index) => (
              <OrderItemRow key={`${item.productId}-${index}`} item={item} />
            ))}
          </View>
        </View>

        <View>
          <Text style={styles.sectionTitle}>Need help?</Text>
          <View style={styles.helpRow}>
            <View style={styles.helpItem}>
              <PrimaryButton
                label="Contact support"
                variant="secondary"
                size="md"
                onPress={() => Alert.alert('Support', 'Our team will reach out shortly.')}
              />
            </View>
            <Pressable
              style={({ pressed }) => [styles.helpItem, styles.returnBtn, pressed && styles.pressed]}
              onPress={() => Alert.alert('Return', 'Return flow coming soon.')}
            >
              <Text style={styles.returnLabel}>RETURN ITEM</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </ScreenContainer>
  );
}

interface OrderItemRowProps {
  item: OrderItem;
}

const OrderItemRow: React.FC<OrderItemRowProps> = ({ item }) => (
  <View style={styles.itemRow}>
    <Image source={{ uri: item.image }} style={styles.itemImage} />
    <View style={styles.itemBody}>
      <Text style={styles.itemName} numberOfLines={2}>
        {item.productName}
      </Text>
      <Text style={styles.itemMeta}>
        Size: {item.size} · Qty {item.quantity}
      </Text>
    </View>
    <Text style={styles.itemPrice}>{formatPrice(item.price * item.quantity)}</Text>
  </View>
);

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.xxl,
    gap: spacing.xl,
  },
  statusTag: {
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.sm,
  },
  statusTagText: {
    ...typography.tag,
  },
  estimate: {
    ...typography.body,
    color: colors.textSecondary,
    marginTop: spacing.sm,
  },
  progressWrap: {
    paddingVertical: spacing.sm,
  },
  sectionTitle: {
    ...typography.sectionTitle,
    marginBottom: spacing.md,
  },
  addressBox: {
    backgroundColor: colors.cardBackground,
    borderRadius: radius.md,
    padding: spacing.base,
  },
  addrBold: { ...typography.body, fontWeight: '600' },
  addrLine: { ...typography.bodySmall, color: colors.textSecondary, marginTop: 2 },

  itemsList: {
    gap: spacing.sm,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.sm,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  itemImage: {
    width: 56,
    height: 64,
    borderRadius: radius.sm,
    backgroundColor: colors.cardBackground,
  },
  itemBody: { flex: 1 },
  itemName: { ...typography.body, fontSize: 13, fontWeight: '500' },
  itemMeta: { ...typography.caption, marginTop: 2 },
  itemPrice: { ...typography.price, fontSize: 14 },

  helpRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  helpItem: { flex: 1 },
  returnBtn: {
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.sm,
  },
  returnLabel: {
    ...typography.button,
    color: colors.red,
    fontSize: 13,
    letterSpacing: 1.2,
  },
  pressed: { opacity: 0.6 },
});
