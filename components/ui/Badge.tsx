import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { useTheme } from '@/hooks/useTheme';

type BadgeVariant = 'default' | 'success' | 'warning' | 'error' | 'info' | 'primary';
type BadgeSize = 'sm' | 'md' | 'lg';

interface BadgeProps {
  text: string;
  variant?: BadgeVariant;
  size?: BadgeSize;
  style?: ViewStyle;
  dot?: boolean;
}

export function Badge({
  text,
  variant = 'default',
  size = 'md',
  style,
  dot = false,
}: BadgeProps) {
  const theme = useTheme();

  const getColors = () => {
    switch (variant) {
      case 'success':
        return { bg: theme.successLight, text: theme.success };
      case 'warning':
        return { bg: theme.warningLight, text: theme.warning };
      case 'error':
        return { bg: theme.errorLight, text: theme.error };
      case 'info':
        return { bg: theme.infoLight, text: theme.info };
      case 'primary':
        return { bg: theme.primaryLight, text: theme.primary };
      default:
        return { bg: theme.backgroundTertiary, text: theme.textSecondary };
    }
  };

  const getPadding = () => {
    switch (size) {
      case 'sm':
        return { paddingVertical: 2, paddingHorizontal: 6 };
      case 'md':
        return { paddingVertical: 4, paddingHorizontal: 10 };
      case 'lg':
        return { paddingVertical: 6, paddingHorizontal: 14 };
    }
  };

  const getFontSize = () => {
    switch (size) {
      case 'sm':
        return 10;
      case 'md':
        return 12;
      case 'lg':
        return 14;
    }
  };

  const colors = getColors();

  return (
    <View
      style={[
        styles.badge,
        {
          backgroundColor: colors.bg,
          ...getPadding(),
        },
        style,
      ]}
    >
      {dot && (
        <View
          style={[
            styles.dot,
            { backgroundColor: colors.text },
          ]}
        />
      )}
      <Text style={[styles.text, { color: colors.text, fontSize: getFontSize() }]}>
        {text}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 100,
    alignSelf: 'flex-start',
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 6,
  },
  text: {
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
});