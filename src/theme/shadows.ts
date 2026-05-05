import { Platform, ViewStyle } from 'react-native';

const make = (
  elevation: number,
  opacity: number,
  radius: number,
  offsetY: number,
): ViewStyle =>
  Platform.select<ViewStyle>({
    ios: {
      shadowColor: '#000000',
      shadowOpacity: opacity,
      shadowRadius: radius,
      shadowOffset: { width: 0, height: offsetY },
    },
    android: { elevation },
    default: {},
  })!;

export const shadows = {
  none: {} as ViewStyle,
  subtle: make(2, 0.04, 6, 2),
  card: make(4, 0.06, 10, 4),
  floating: make(8, 0.1, 18, 8),
  premium: make(12, 0.14, 24, 12),
} as const;
