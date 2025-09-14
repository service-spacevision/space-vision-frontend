/**
 * Space Vision Color Palette
 * 
 * Centralized color constants that can be used across the application
 * for consistent theming and easy maintenance.
 */

// Blue Color Palette - Primary Theme Colors
export const BLUE_PALETTE = {
  DEEPEST: '#001A3D',    // Very dark navy
  BASE: '#002C5E',       // Base color (main primary)
  MEDIUM: '#004080',     // Deep royal blue
  LIGHTER: '#336699',    // Muted medium blue
  LIGHT: '#6699CC',      // Soft sky blue
  LIGHTEST: '#B3CCE6',   // Pale pastel blue
} as const;

// CSS Variables mapping for the blue palette
export const BLUE_PALETTE_CSS_VARS = {
  '--primary-deepest': BLUE_PALETTE.DEEPEST,
  '--primary': BLUE_PALETTE.BASE,
  '--primary-deep': BLUE_PALETTE.MEDIUM,
  '--primary-mild': BLUE_PALETTE.LIGHTER,
  '--primary-light': BLUE_PALETTE.LIGHT,
  '--primary-lightest': BLUE_PALETTE.LIGHTEST,
  '--primary-subtle': `${BLUE_PALETTE.BASE}1a`, // 10% opacity
} as const;

// Supporting colors that work well with the blue palette
export const SUPPORTING_COLORS = {
  // Status colors
  SUCCESS: '#10b981',
  SUCCESS_SUBTLE: '#05eb7624',
  ERROR: '#ff6a55',
  ERROR_SUBTLE: '#ff6a551a',
  WARNING: '#f59e0b',
  WARNING_SUBTLE: '#ffd40045',
  INFO: BLUE_PALETTE.BASE,
  INFO_SUBTLE: `${BLUE_PALETTE.BASE}1a`,
  
  // Neutral colors
  NEUTRAL: '#ffffff',
  
  // Gray scale
  GRAY_50: '#fafafa',
  GRAY_100: '#f5f5f5',
  GRAY_200: '#e5e5e5',
  GRAY_300: '#d4d4d4',
  GRAY_400: '#a3a3a3',
  GRAY_500: '#737373',
  GRAY_600: '#525252',
  GRAY_700: '#404040',
  GRAY_800: '#262626',
  GRAY_900: '#171717',
  GRAY_950: '#0a0a0a',
} as const;

// Complete color palette for easy access
export const COLOR_PALETTE = {
  ...BLUE_PALETTE,
  ...SUPPORTING_COLORS,
} as const;

// Tailwind color object for configuration
export const TAILWIND_COLORS = {
  'blue-deepest': BLUE_PALETTE.DEEPEST,
  'blue-base': BLUE_PALETTE.BASE,
  'blue-medium': BLUE_PALETTE.MEDIUM,
  'blue-lighter': BLUE_PALETTE.LIGHTER,
  'blue-light': BLUE_PALETTE.LIGHT,
  'blue-lightest': BLUE_PALETTE.LIGHTEST,
  
  // Primary color variations
  'primary': 'var(--primary)',
  'primary-deepest': 'var(--primary-deepest)',
  'primary-deep': 'var(--primary-deep)',
  'primary-mild': 'var(--primary-mild)',
  'primary-light': 'var(--primary-light)',
  'primary-lightest': 'var(--primary-lightest)',
  'primary-subtle': 'var(--primary-subtle)',
} as const;

// Helper function to get color with opacity
export const getColorWithOpacity = (color: string, opacity: number): string => {
  const hex = color.replace('#', '');
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${opacity})`;
};

// Helper function to generate color variations
export const generateColorVariations = (baseColor: string) => ({
  50: getColorWithOpacity(baseColor, 0.05),
  100: getColorWithOpacity(baseColor, 0.1),
  200: getColorWithOpacity(baseColor, 0.2),
  300: getColorWithOpacity(baseColor, 0.3),
  400: getColorWithOpacity(baseColor, 0.4),
  500: baseColor,
  600: getColorWithOpacity(baseColor, 0.8),
  700: getColorWithOpacity(baseColor, 0.7),
  800: getColorWithOpacity(baseColor, 0.6),
  900: getColorWithOpacity(baseColor, 0.5),
});