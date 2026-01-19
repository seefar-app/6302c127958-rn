import React from 'react';
import { View, Text, StyleSheet, Pressable, Dimensions } from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  FadeInDown,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { Product } from '@/types';
import { useTheme } from '@/hooks/useTheme';
import { useStore } from '@/store/useStore';
import { Badge } from '@/components/ui/Badge';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface ProductCardProps {
  product: Product;
  onPress: () => void;
  index?: number;
  variant?: 'grid' | 'horizontal' | 'featured';
}

export function ProductCard({
  product,
  onPress,
  index = 0,
  variant = 'grid',
}: ProductCardProps) {
  const theme = useTheme();
  const { addToCart, addToWishlist, removeFromWishlist, isInWishlist } = useStore();
  const scale = useSharedValue(1);
  const inWishlist = isInWishlist(product.id);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.97, { damping: 15, stiffness: 400 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 15, stiffness: 400 });
  };

  const handleWishlistToggle = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    if (inWishlist) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  const handleAddToCart = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    addToCart(product);
  };

  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0;

  const getBadgeVariant = () => {
    switch (product.badge) {
      case 'bestseller':
        return 'primary';
      case 'new':
        return 'success';
      case 'sale':
        return 'error';
      case 'limited':
        return 'warning';
      default:
        return 'default';
    }
  };

  if (variant === 'horizontal') {
    return (
      <Animated.View entering={FadeInDown.delay(index * 50).duration(400)}>
        <AnimatedPressable
          onPress={onPress}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          style={[animatedStyle, styles.horizontalCard, { backgroundColor: theme.card }]}
        >
          <Image
            source={{ uri: product.images[0] }}
            style={styles.horizontalImage}
            contentFit="cover"
            transition={300}
          />
          <View style={styles.horizontalContent}>
            <Text style={[styles.horizontalTitle, { color: theme.text }]} numberOfLines={2}>
              {product.title}
            </Text>
            <View style={styles.ratingRow}>
              <Ionicons name="star" size={14} color={theme.rating} />
              <Text style={[styles.rating, { color: theme.textSecondary }]}>
                {product.rating} ({product.reviewCount})
              </Text>
            </View>
            <View style={styles.priceRow}>
              <Text style={[styles.price, { color: theme.primary }]}>
                ${product.price.toFixed(2)}
              </Text>
              {product.originalPrice && (
                <Text style={[styles.originalPrice, { color: theme.textTertiary }]}>
                  ${product.originalPrice.toFixed(2)}
                </Text>
              )}
            </View>
          </View>
          <Pressable onPress={handleAddToCart} style={[styles.addButton, { backgroundColor: theme.primary }]}>
            <Ionicons name="add" size={20} color="#fff" />
          </Pressable>
        </AnimatedPressable>
      </Animated.View>
    );
  }

  if (variant === 'featured') {
    return (
      <Animated.View entering={FadeInDown.delay(index * 100).duration(500)}>
        <AnimatedPressable
          onPress={onPress}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          style={[animatedStyle, styles.featuredCard]}
        >
          <Image
            source={{ uri: product.images[0] }}
            style={styles.featuredImage}
            contentFit="cover"
            transition={300}
          />
          <LinearGradient
            colors={['transparent', 'rgba(0,0,0,0.9)']}
            style={styles.featuredGradient}
          >
            {product.badge && (
              <Badge
                text={product.badge}
                variant={getBadgeVariant()}
                size="sm"
                style={styles.featuredBadge}
              />
            )}
            <View style={styles.featuredContent}>
              <Text style={styles.featuredTitle} numberOfLines={2}>
                {product.title}
              </Text>
              <View style={styles.featuredMeta}>
                <View style={styles.featuredRating}>
                  <Ionicons name="star" size={14} color="#fbbf24" />
                  <Text style={styles.featuredRatingText}>{product.rating}</Text>
                </View>
                <Text style={styles.featuredPrice}>${product.price.toFixed(2)}</Text>
              </View>
            </View>
          </LinearGradient>
        </AnimatedPressable>
      </Animated.View>
    );
  }

  return (
    <Animated.View
      entering={FadeInDown.delay(index * 50).duration(400)}
      style={styles.gridContainer}
    >
      <AnimatedPressable
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={[animatedStyle, styles.gridCard, { backgroundColor: theme.card }]}
      >
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: product.images[0] }}
            style={styles.gridImage}
            contentFit="cover"
            transition={300}
          />
          {product.badge && (
            <Badge
              text={product.badge}
              variant={getBadgeVariant()}
              size="sm"
              style={styles.badge}
            />
          )}
          {discount > 0 && (
            <View style={[styles.discountBadge, { backgroundColor: theme.sale }]}>
              <Text style={styles.discountText}>-{discount}%</Text>
            </View>
          )}
          <Pressable
            onPress={handleWishlistToggle}
            style={[styles.wishlistButton, { backgroundColor: theme.background }]}
          >
            <Ionicons
              name={inWishlist ? 'heart' : 'heart-outline'}
              size={18}
              color={inWishlist ? theme.error : theme.textSecondary}
            />
          </Pressable>
        </View>
        <View style={styles.gridContent}>
          <Text style={[styles.gridTitle, { color: theme.text }]} numberOfLines={2}>
            {product.title}
          </Text>
          <View style={styles.ratingRow}>
            <Ionicons name="star" size={12} color={theme.rating} />
            <Text style={[styles.smallRating, { color: theme.textSecondary }]}>
              {product.rating}
            </Text>
            <Text style={[styles.reviewCount, { color: theme.textTertiary }]}>
              ({product.reviewCount})
            </Text>
          </View>
          <View style={styles.gridBottom}>
            <View>
              <Text style={[styles.gridPrice, { color: theme.primary }]}>
                ${product.price.toFixed(2)}
              </Text>
              {product.originalPrice && (
                <Text style={[styles.gridOriginalPrice, { color: theme.textTertiary }]}>
                  ${product.originalPrice.toFixed(2)}
                </Text>
              )}
            </View>
            <Pressable
              onPress={handleAddToCart}
              style={[styles.gridAddButton, { backgroundColor: theme.primaryLight }]}
            >
              <Ionicons name="add" size={18} color={theme.primary} />
            </Pressable>
          </View>
        </View>
      </AnimatedPressable>
    </Animated.View>
  );
}

const { width } = Dimensions.get('window');
const gridCardWidth = (width - 48) / 2;

const styles = StyleSheet.create({
  gridContainer: {
    width: gridCardWidth,
    marginBottom: 16,
  },
  gridCard: {
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  imageContainer: {
    position: 'relative',
  },
  gridImage: {
    width: '100%',
    height: 160,
  },
  badge: {
    position: 'absolute',
    top: 8,
    left: 8,
  },
  discountBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  discountText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '700',
  },
  wishlistButton: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  gridContent: {
    padding: 12,
  },
  gridTitle: {
    fontSize: 14,
    fontWeight: '500',
    lineHeight: 18,
    marginBottom: 6,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  smallRating: {
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 4,
  },
  reviewCount: {
    fontSize: 11,
    marginLeft: 2,
  },
  gridBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  gridPrice: {
    fontSize: 16,
    fontWeight: '700',
  },
  gridOriginalPrice: {
    fontSize: 12,
    textDecorationLine: 'line-through',
    marginTop: 2,
  },
  gridAddButton: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  // Horizontal styles
  horizontalCard: {
    flexDirection: 'row',
    padding: 12,
    borderRadius: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  horizontalImage: {
    width: 100,
    height: 100,
    borderRadius: 12,
  },
  horizontalContent: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'center',
  },
  horizontalTitle: {
    fontSize: 15,
    fontWeight: '600',
    lineHeight: 20,
    marginBottom: 4,
  },
  rating: {
    fontSize: 13,
    marginLeft: 4,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  price: {
    fontSize: 18,
    fontWeight: '700',
  },
  originalPrice: {
    fontSize: 14,
    textDecorationLine: 'line-through',
    marginLeft: 8,
  },
  addButton: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  // Featured styles
  featuredCard: {
    width: width * 0.7,
    height: 200,
    borderRadius: 20,
    overflow: 'hidden',
    marginRight: 16,
  },
  featuredImage: {
    width: '100%',
    height: '100%',
  },
  featuredGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '70%',
    justifyContent: 'flex-end',
    padding: 16,
  },
  featuredBadge: {
    position: 'absolute',
    top: 16,
    left: 16,
  },
  featuredContent: {},
  featuredTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 8,
  },
  featuredMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  featuredRating: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  featuredRatingText: {
    color: '#fff',
    fontWeight: '600',
    marginLeft: 4,
  },
  featuredPrice: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '700',
  },
});