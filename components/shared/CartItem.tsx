import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  FadeInRight,
  FadeOutLeft,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { CartItem as CartItemType } from '@/types';
import { useTheme } from '@/hooks/useTheme';
import { useStore } from '@/store/useStore';

interface CartItemProps {
  item: CartItemType;
  index?: number;
}

export function CartItem({ item, index = 0 }: CartItemProps) {
  const theme = useTheme();
  const { updateCartQuantity, removeFromCart } = useStore();

  const handleIncrement = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    updateCartQuantity(item.productId, item.quantity + 1);
  };

  const handleDecrement = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (item.quantity > 1) {
      updateCartQuantity(item.productId, item.quantity - 1);
    } else {
      removeFromCart(item.productId);
    }
  };

  const handleRemove = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    removeFromCart(item.productId);
  };

  return (
    <Animated.View
      entering={FadeInRight.delay(index * 50).duration(300)}
      exiting={FadeOutLeft.duration(200)}
      style={[styles.container, { backgroundColor: theme.card }]}
    >
      <Image
        source={{ uri: item.product.images[0] }}
        style={styles.image}
        contentFit="cover"
        transition={200}
      />
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={[styles.title, { color: theme.text }]} numberOfLines={2}>
            {item.product.title}
          </Text>
          <Pressable onPress={handleRemove} hitSlop={8}>
            <Ionicons name="trash-outline" size={18} color={theme.error} />
          </Pressable>
        </View>
        <Text style={[styles.seller, { color: theme.textTertiary }]}>
          Sold by {item.product.seller.name}
        </Text>
        <View style={styles.footer}>
          <Text style={[styles.price, { color: theme.primary }]}>
            ${(item.price * item.quantity).toFixed(2)}
          </Text>
          <View style={[styles.quantityControl, { backgroundColor: theme.backgroundSecondary }]}>
            <Pressable onPress={handleDecrement} style={styles.quantityButton}>
              <Ionicons
                name={item.quantity === 1 ? 'trash-outline' : 'remove'}
                size={18}
                color={item.quantity === 1 ? theme.error : theme.text}
              />
            </Pressable>
            <Text style={[styles.quantity, { color: theme.text }]}>{item.quantity}</Text>
            <Pressable onPress={handleIncrement} style={styles.quantityButton}>
              <Ionicons name="add" size={18} color={theme.primary} />
            </Pressable>
          </View>
        </View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: 12,
    borderRadius: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  image: {
    width: 90,
    height: 90,
    borderRadius: 12,
  },
  content: {
    flex: 1,
    marginLeft: 12,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
    flex: 1,
    marginRight: 8,
    lineHeight: 18,
  },
  seller: {
    fontSize: 12,
    marginTop: 4,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
  },
  price: {
    fontSize: 18,
    fontWeight: '700',
  },
  quantityControl: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 10,
    padding: 4,
  },
  quantityButton: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantity: {
    fontSize: 16,
    fontWeight: '600',
    minWidth: 28,
    textAlign: 'center',
  },
});