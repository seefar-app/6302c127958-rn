import React, { useEffect } from 'react';
import { View, StyleSheet, ViewStyle, Dimensions } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  interpolate,
} from 'react-native-reanimated';
import { useTheme } from '@/hooks/useTheme';

interface SkeletonProps {
  width?: number | string;
  height?: number;
  borderRadius?: number;
  style?: ViewStyle;
}

export function Skeleton({
  width = '100%',
  height = 20,
  borderRadius = 8,
  style,
}: SkeletonProps) {
  const theme = useTheme();
  const shimmer = useSharedValue(0);

  useEffect(() => {
    shimmer.value = withRepeat(
      withTiming(1, { duration: 1500 }),
      -1,
      false
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: interpolate(shimmer.value, [0, 0.5, 1], [0.3, 0.7, 0.3]),
  }));

  return (
    <Animated.View
      style={[
        styles.skeleton,
        animatedStyle,
        {
          width: width as any,
          height,
          borderRadius,
          backgroundColor: theme.skeleton,
        },
        style,
      ]}
    />
  );
}

interface SkeletonGroupProps {
  type: 'card' | 'list' | 'product' | 'order';
  count?: number;
}

export function SkeletonGroup({ type, count = 1 }: SkeletonGroupProps) {
  const theme = useTheme();
  const items = Array.from({ length: count });

  const renderCard = () => (
    <View style={[styles.cardSkeleton, { backgroundColor: theme.card }]}>
      <Skeleton height={160} borderRadius={12} />
      <View style={styles.cardContent}>
        <Skeleton width="70%" height={20} />
        <Skeleton width="40%" height={16} style={{ marginTop: 8 }} />
        <Skeleton width="30%" height={24} style={{ marginTop: 12 }} />
      </View>
    </View>
  );

  const renderList = () => (
    <View style={[styles.listSkeleton, { backgroundColor: theme.card }]}>
      <Skeleton width={60} height={60} borderRadius={12} />
      <View style={styles.listContent}>
        <Skeleton width="80%" height={18} />
        <Skeleton width="50%" height={14} style={{ marginTop: 8 }} />
      </View>
    </View>
  );

  const renderProduct = () => (
    <View style={[styles.productSkeleton, { backgroundColor: theme.card }]}>
      <Skeleton height={180} borderRadius={0} />
      <View style={styles.productContent}>
        <Skeleton width="90%" height={16} />
        <Skeleton width="60%" height={14} style={{ marginTop: 6 }} />
        <View style={styles.productBottom}>
          <Skeleton width="40%" height={20} />
          <Skeleton width={36} height={36} borderRadius={18} />
        </View>
      </View>
    </View>
  );

  const renderOrder = () => (
    <View style={[styles.orderSkeleton, { backgroundColor: theme.card }]}>
      <View style={styles.orderHeader}>
        <Skeleton width={80} height={80} borderRadius={12} />
        <View style={styles.orderInfo}>
          <Skeleton width="70%" height={18} />
          <Skeleton width="40%" height={14} style={{ marginTop: 8 }} />
          <Skeleton width={80} height={24} borderRadius={12} style={{ marginTop: 8 }} />
        </View>
      </View>
    </View>
  );

  const renderItem = () => {
    switch (type) {
      case 'card':
        return renderCard();
      case 'list':
        return renderList();
      case 'product':
        return renderProduct();
      case 'order':
        return renderOrder();
    }
  };

  return (
    <>
      {items.map((_, index) => (
        <View key={index} style={styles.skeletonItem}>
          {renderItem()}
        </View>
      ))}
    </>
  );
}

const styles = StyleSheet.create({
  skeleton: {},
  skeletonItem: {
    marginBottom: 12,
  },
  cardSkeleton: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  cardContent: {
    padding: 16,
  },
  listSkeleton: {
    flexDirection: 'row',
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
  },
  listContent: {
    flex: 1,
    marginLeft: 12,
  },
  productSkeleton: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  productContent: {
    padding: 12,
  },
  productBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
  },
  orderSkeleton: {
    padding: 16,
    borderRadius: 16,
  },
  orderHeader: {
    flexDirection: 'row',
  },
  orderInfo: {
    flex: 1,
    marginLeft: 12,
  },
});