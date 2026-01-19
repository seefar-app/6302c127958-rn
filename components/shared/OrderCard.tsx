import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { format } from 'date-fns';
import Animated, { FadeInRight } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { Order, OrderStatus } from '@/types';
import { useTheme } from '@/hooks/useTheme';
import { Badge } from '@/components/ui/Badge';

interface OrderCardProps {
  order: Order;
  onPress: () => void;
  index?: number;
}

const statusConfig: Record<
  OrderStatus,
  { label: string; variant: 'success' | 'warning' | 'error' | 'info' | 'primary' | 'default' }
> = {
  pending_payment: { label: 'Pending Payment', variant: 'warning' },
  payment_confirmed: { label: 'Payment Confirmed', variant: 'info' },
  processing: { label: 'Processing', variant: 'info' },
  shipped: { label: 'Shipped', variant: 'primary' },
  in_transit: { label: 'In Transit', variant: 'primary' },
  out_for_delivery: { label: 'Out for Delivery', variant: 'success' },
  delivered: { label: 'Delivered', variant: 'success' },
  cancelled: { label: 'Cancelled', variant: 'error' },
  return_requested: { label: 'Return Requested', variant: 'warning' },
  returned: { label: 'Returned', variant: 'default' },
};

export function OrderCard({ order, onPress, index = 0 }: OrderCardProps) {
  const theme = useTheme();
  const status = statusConfig[order.status];

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onPress();
  };

  return (
    <Animated.View entering={FadeInRight.delay(index * 100).duration(400)}>
      <Pressable
        onPress={handlePress}
        style={[styles.card, { backgroundColor: theme.card }]}
      >
        <View style={styles.header}>
          <View>
            <Text style={[styles.orderId, { color: theme.textSecondary }]}>
              Order #{order.id.slice(-8).toUpperCase()}
            </Text>
            <Text style={[styles.date, { color: theme.textTertiary }]}>
              {format(order.createdAt, 'MMM dd, yyyy')}
            </Text>
          </View>
          <Badge text={status.label} variant={status.variant} size="sm" />
        </View>

        <View style={styles.items}>
          {order.items.slice(0, 3).map((item, idx) => (
            <Image
              key={item.productId}
              source={{ uri: item.image }}
              style={[
                styles.itemImage,
                idx > 0 && { marginLeft: -16 },
                { borderColor: theme.background },
              ]}
              contentFit="cover"
            />
          ))}
          {order.items.length > 3 && (
            <View style={[styles.moreItems, { backgroundColor: theme.primaryLight }]}>
              <Text style={[styles.moreItemsText, { color: theme.primary }]}>
                +{order.items.length - 3}
              </Text>
            </View>
          )}
        </View>

        <View style={[styles.footer, { borderTopColor: theme.borderLight }]}>
          <View>
            <Text style={[styles.footerLabel, { color: theme.textTertiary }]}>
              {order.items.length} item{order.items.length > 1 ? 's' : ''}
            </Text>
            <Text style={[styles.total, { color: theme.text }]}>
              ${order.totalPrice.toFixed(2)}
            </Text>
          </View>
          <View style={styles.deliveryInfo}>
            {order.trackingNumber && (
              <View style={styles.tracking}>
                <Ionicons name="cube-outline" size={14} color={theme.textSecondary} />
                <Text style={[styles.trackingText, { color: theme.textSecondary }]}>
                  {order.trackingNumber}
                </Text>
              </View>
            )}
            <Ionicons name="chevron-forward" size={20} color={theme.textTertiary} />
          </View>
        </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  orderId: {
    fontSize: 14,
    fontWeight: '600',
  },
  date: {
    fontSize: 12,
    marginTop: 2,
  },
  items: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  itemImage: {
    width: 56,
    height: 56,
    borderRadius: 12,
    borderWidth: 2,
  },
  moreItems: {
    width: 56,
    height: 56,
    borderRadius: 12,
    marginLeft: -16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  moreItemsText: {
    fontSize: 14,
    fontWeight: '600',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 16,
    borderTopWidth: 1,
  },
  footerLabel: {
    fontSize: 12,
    marginBottom: 2,
  },
  total: {
    fontSize: 18,
    fontWeight: '700',
  },
  deliveryInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  tracking: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 12,
  },
  trackingText: {
    fontSize: 12,
    marginLeft: 4,
  },
});