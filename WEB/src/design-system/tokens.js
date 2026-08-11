// Design System Tokens — mirrors tailwind.config.js
// Import these anywhere you need raw token values in JS

export const colors = {
  primary: {
    50: '#fffbeb', 100: '#fef3c7', 200: '#fde68a', 300: '#fcd34d',
    400: '#fbbf24', 500: '#f59e0b', 600: '#d97706', 700: '#b45309',
    800: '#92400e', 900: '#78350f',
  },
  surface: {
    50: '#fdfaf5', 100: '#f9f3e8', 200: '#f2e8d5', 300: '#e8d5b7', 400: '#d4b896',
  },
  neutral: {
    50: '#fafaf9', 100: '#f5f5f4', 200: '#e7e5e4', 300: '#d6d3d1',
    400: '#a8a29e', 500: '#78716c', 600: '#57534e', 700: '#44403c',
    800: '#292524', 900: '#1c1917',
  },
  success: { 50: '#f0fdf4', 500: '#22c55e', 600: '#16a34a', 700: '#15803d' },
  danger:  { 50: '#fef2f2', 500: '#ef4444', 600: '#dc2626', 700: '#b91c1c' },
  warning: { 50: '#fffbeb', 500: '#f59e0b', 600: '#d97706' },
  info:    { 50: '#eff6ff', 500: '#3b82f6', 600: '#2563eb' },
};

export const spacing = {
  xs: '0.25rem', sm: '0.5rem', md: '1rem', lg: '1.5rem',
  xl: '2rem', '2xl': '3rem', '3xl': '4rem',
};

export const fontSizes = {
  xs: '0.75rem', sm: '0.875rem', base: '1rem', lg: '1.125rem',
  xl: '1.25rem', '2xl': '1.5rem', '3xl': '1.875rem', '4xl': '2.25rem',
  '5xl': '3rem',
};

export const shadows = {
  card: '0 1px 3px 0 rgba(0,0,0,0.08), 0 1px 2px -1px rgba(0,0,0,0.06)',
  cardHover: '0 10px 25px -5px rgba(0,0,0,0.12), 0 4px 10px -5px rgba(0,0,0,0.08)',
  modal: '0 25px 50px -12px rgba(0,0,0,0.25)',
};
