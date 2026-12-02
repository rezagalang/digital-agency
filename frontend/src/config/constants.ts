// Brand Information
export const BRAND_NAME = 'Digital Studio';
export const BRAND_TAGLINE = 'Solusi Digital untuk Pertumbuhan Bisnis';
export const BRAND_EMAIL = 'hello@digitalstudio.com';
export const BRAND_PHONE = '+62 (21) 1234-5678';
export const BRAND_ADDRESS = 'Jl. Merdeka No. 123, Jakarta 12340, Indonesia';

// Design Tokens - The7 Inspired
export const COLORS = {
  primary: {
    dark: '#0f0f0f',
    black: '#1a1a1a',
    blue: '#0066ff',
    blueDark: '#0052cc',
    blueLight: '#0073e6',
  },
  neutral: {
    dark: '#000000',
    '900': '#1a1a1a',
    '800': '#333333',
    '700': '#404040',
    '600': '#666666',
    '500': '#757575',
    '400': '#999999',
    '300': '#cccccc',
    '200': '#dddddd',
    '100': '#e0e0e0',
    '50': '#f5f5f5',
    white: '#ffffff',
    offWhite: '#fafafa',
  },
  status: {
    success: '#10b981',
    warning: '#f59e0b',
    error: '#ef4444',
    info: '#3b82f6',
  },
  text: {
    primary: '#000000',
    secondary: '#333333',
    tertiary: '#666666',
    muted: '#999999',
    light: '#cccccc',
  },
};

// Typography
export const TYPOGRAPHY = {
  fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  fontSize: {
    h1: '56px',
    h2: '42px',
    h3: '32px',
    h4: '24px',
    h5: '20px',
    h6: '16px',
    body: '16px',
    bodySm: '14px',
    caption: '12px',
  },
  fontWeight: {
    light: 300,
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
  lineHeight: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.6,
  },
};

// Spacing
export const SPACING = {
  xs: '4px',
  sm: '8px',
  md: '12px',
  lg: '16px',
  xl: '24px',
  '2xl': '32px',
  '3xl': '48px',
  '4xl': '64px',
  '5xl': '80px',
};

// Border Radius
export const BORDER_RADIUS = {
  xs: '2px',
  sm: '4px',
  base: '6px',
  md: '8px',
  lg: '12px',
  xl: '16px',
  full: '9999px',
};

// Shadows
export const SHADOWS = {
  xs: '0 2px 4px rgba(0, 0, 0, 0.1)',
  sm: '0 2px 8px rgba(0, 0, 0, 0.1)',
  md: '0 4px 12px rgba(0, 0, 0, 0.12)',
  lg: '0 10px 30px rgba(0, 0, 0, 0.15)',
  xl: '0 20px 50px rgba(0, 0, 0, 0.2)',
};

// Transitions
export const TRANSITIONS = {
  fast: '200ms',
  normal: '300ms',
  slow: '500ms',
  timing: 'cubic-bezier(0.4, 0, 0.2, 1)',
};

// Container
export const CONTAINER = {
  maxWidth: '1280px',
  paddingMobile: '20px',
  paddingTablet: '40px',
  paddingDesktop: '60px',
};

// Social Media
export const SOCIAL_MEDIA = [
  { name: 'Facebook', url: '#', icon: 'Facebook' },
  { name: 'Instagram', url: '#', icon: 'Instagram' },
  { name: 'LinkedIn', url: '#', icon: 'Linkedin' },
  { name: 'Twitter', url: '#', icon: 'Twitter' },
];

// Breakpoints
export const BREAKPOINTS = {
  mobile: '640px',
  tablet: '768px',
  desktop: '1024px',
  wide: '1280px',
};

// Button Styles
export const BUTTON_STYLES = {
  primary: {
    bg: COLORS.primary.blue,
    text: COLORS.neutral.white,
    hover: COLORS.primary.blueDark,
    padding: '12px 24px',
    borderRadius: BORDER_RADIUS.base,
    fontWeight: TYPOGRAPHY.fontWeight.semibold,
  },
  secondary: {
    bg: COLORS.neutral.offWhite,
    text: COLORS.primary.blue,
    padding: '12px 24px',
    borderRadius: BORDER_RADIUS.base,
    fontWeight: TYPOGRAPHY.fontWeight.semibold,
  },
  outline: {
    bg: 'transparent',
    text: COLORS.primary.blue,
    padding: '12px 24px',
    borderRadius: BORDER_RADIUS.base,
    fontWeight: TYPOGRAPHY.fontWeight.semibold,
  },
};

// Card Styles
export const CARD_STYLES = {
  default: {
    bg: COLORS.neutral.white,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.xl,
    shadow: SHADOWS.sm,
  },
  elevated: {
    bg: COLORS.neutral.white,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.xl,
    shadow: SHADOWS.md,
  },
};

// Image Aspect Ratios
export const IMAGE_RATIOS = {
  hero: '16/9',
  card: '4/3',
  square: '1/1',
  portrait: '3/4',
  thumbnail: '1/1',
};
