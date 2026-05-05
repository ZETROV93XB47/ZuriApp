export const colors = {
  // Bases
  white: '#FFFFFF',
  black: '#050505',
  blackSoft: '#0B0B0C',
  blackSecondary: '#111111',

  // Greys
  textPrimary: '#050505',
  textSecondary: '#777777',
  textTertiary: '#9A9A9A',
  textOnDark: '#FFFFFF',

  border: '#EAEAEA',
  borderStrong: '#D9D9D9',
  cardBackground: '#F5F5F5',
  surface: '#FAFAFA',
  surfaceElevated: '#FFFFFF',

  // Accents
  red: '#D80000',
  redHover: '#B40000',
  redSoft: '#FFE3E3',
  gold: '#C9A45C',
  goldSoft: '#E6CB91',

  // Functional
  success: '#1F8A3A',
  warning: '#D89A00',
  error: '#D80000',

  // Overlay
  overlayLight: 'rgba(255,255,255,0.7)',
  overlayDark: 'rgba(0,0,0,0.45)',
  overlayDeep: 'rgba(0,0,0,0.7)',

  transparent: 'transparent',
} as const;

export type ColorName = keyof typeof colors;
