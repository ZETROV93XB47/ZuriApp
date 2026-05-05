import { TextStyle } from 'react-native';
import { colors } from './colors';

const baseFamily = undefined; // System font (SF Pro on iOS, Roboto on Android)

export const typography = {
  family: {
    regular: baseFamily,
    medium: baseFamily,
    bold: baseFamily,
  },

  // Logo
  logo: {
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: 6,
    color: colors.black,
    textTransform: 'uppercase',
  } as TextStyle,

  logoLarge: {
    fontSize: 32,
    fontWeight: '700',
    letterSpacing: 10,
    color: colors.black,
    textTransform: 'uppercase',
  } as TextStyle,

  // Display
  displayHero: {
    fontSize: 36,
    fontWeight: '800',
    letterSpacing: 1,
    lineHeight: 40,
    color: colors.white,
    textTransform: 'uppercase',
  } as TextStyle,

  display: {
    fontSize: 28,
    fontWeight: '700',
    letterSpacing: 0.5,
    lineHeight: 32,
    color: colors.black,
  } as TextStyle,

  // Headings
  h1: {
    fontSize: 26,
    fontWeight: '700',
    letterSpacing: 0.3,
    lineHeight: 30,
    color: colors.black,
  } as TextStyle,

  h2: {
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: 0.2,
    lineHeight: 26,
    color: colors.black,
  } as TextStyle,

  h3: {
    fontSize: 18,
    fontWeight: '600',
    letterSpacing: 0.2,
    lineHeight: 22,
    color: colors.black,
  } as TextStyle,

  // Section title (uppercase fashion style)
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 1.6,
    color: colors.black,
    textTransform: 'uppercase',
  } as TextStyle,

  overline: {
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 1.4,
    color: colors.textSecondary,
    textTransform: 'uppercase',
  } as TextStyle,

  // Body
  bodyLarge: {
    fontSize: 16,
    fontWeight: '400',
    lineHeight: 22,
    color: colors.black,
  } as TextStyle,

  body: {
    fontSize: 14,
    fontWeight: '400',
    lineHeight: 20,
    color: colors.black,
  } as TextStyle,

  bodySmall: {
    fontSize: 12,
    fontWeight: '400',
    lineHeight: 16,
    color: colors.textSecondary,
  } as TextStyle,

  // Buttons
  buttonLarge: {
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 1.5,
    color: colors.white,
    textTransform: 'uppercase',
  } as TextStyle,

  button: {
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 1.2,
    color: colors.white,
    textTransform: 'uppercase',
  } as TextStyle,

  // Price
  price: {
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.2,
    color: colors.black,
  } as TextStyle,

  priceLarge: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.black,
  } as TextStyle,

  // Labels
  label: {
    fontSize: 12,
    fontWeight: '500',
    letterSpacing: 0.4,
    color: colors.textSecondary,
  } as TextStyle,

  caption: {
    fontSize: 11,
    fontWeight: '400',
    color: colors.textSecondary,
  } as TextStyle,

  // Tag/badge
  tag: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.4,
    color: colors.white,
    textTransform: 'uppercase',
  } as TextStyle,
} as const;

export type TypographyName = keyof typeof typography;
