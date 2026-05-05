export { colors } from './colors';
export type { ColorName } from './colors';
export { typography } from './typography';
export type { TypographyName } from './typography';
export { spacing, screenPadding } from './spacing';
export type { SpacingName } from './spacing';
export { radius } from './radius';
export type { RadiusName } from './radius';
export { shadows } from './shadows';

import { colors } from './colors';
import { typography } from './typography';
import { spacing, screenPadding } from './spacing';
import { radius } from './radius';
import { shadows } from './shadows';

export const theme = {
  colors,
  typography,
  spacing,
  screenPadding,
  radius,
  shadows,
} as const;

export type Theme = typeof theme;
