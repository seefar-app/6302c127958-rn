import { Colors, ThemeColors } from '@/constants/Colors';
import { useColorScheme } from './useColorScheme';

export function useTheme(): ThemeColors & { isDark: boolean; colorScheme: 'light' | 'dark' } {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const colors = Colors[colorScheme];

  return {
    ...colors,
    isDark,
    colorScheme,
  };
}