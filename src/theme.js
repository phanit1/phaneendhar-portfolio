import { createTheme } from '@mui/material/styles';

export const gradient = 'linear-gradient(90deg, #8b5cf6 0%, #22d3ee 100%)';

// Animated gradient-text colours tuned per mode so the text stays readable
// on both the deep-navy dark background and the light background.
export const gradientText = (mode) =>
  mode === 'dark'
    ? 'linear-gradient(90deg, #8b5cf6, #22d3ee, #8b5cf6)'
    : 'linear-gradient(90deg, #7c3aed, #0284c7, #7c3aed)';

export function getTheme(mode = 'dark') {
  const dark = mode === 'dark';
  return createTheme({
    palette: {
      mode,
      primary: dark
        ? { main: '#8b5cf6', light: '#a78bfa', dark: '#7c3aed' }
        : { main: '#7c3aed', light: '#8b5cf6', dark: '#6d28d9' },
      secondary: dark
        ? { main: '#22d3ee', light: '#67e8f9', dark: '#0891b2' }
        : { main: '#0284c7', light: '#0ea5e9', dark: '#0369a1' },
      background: dark
        ? { default: '#0b1020', paper: '#121a33' }
        : { default: '#f4f6fc', paper: '#ffffff' },
      text: dark
        ? { primary: '#eef2ff', secondary: '#a5b4d4' }
        : { primary: '#141a2e', secondary: '#46536f' },
      divider: dark ? 'rgba(148, 163, 255, 0.16)' : 'rgba(71, 85, 160, 0.18)',
    },
    typography: {
      fontFamily: [
        'system-ui',
        '-apple-system',
        '"Segoe UI"',
        'Roboto',
        '"Helvetica Neue"',
        'Arial',
        'sans-serif',
      ].join(','),
      h1: { fontWeight: 800, letterSpacing: '-0.02em' },
      h2: { fontWeight: 750, letterSpacing: '-0.01em' },
      h3: { fontWeight: 700 },
      h4: { fontWeight: 700 },
      h5: { fontWeight: 650 },
      h6: { fontWeight: 650 },
    },
    shape: { borderRadius: 14 },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          html: { scrollBehavior: 'smooth' },
          body: {
            background: dark
              ? 'radial-gradient(1000px 500px at 85% -10%, rgba(139,92,246,0.22), transparent 60%), radial-gradient(900px 500px at -10% 10%, rgba(34,211,238,0.16), transparent 55%), #0b1020'
              : 'radial-gradient(1000px 500px at 85% -10%, rgba(139,92,246,0.16), transparent 60%), radial-gradient(900px 500px at -10% 10%, rgba(14,165,233,0.14), transparent 55%), #f4f6fc',
            transition: 'background-color 0.4s ease, color 0.4s ease',
          },
          'section[id]': { scrollMarginTop: '88px' },
          '@keyframes floatOrb': {
            '0%, 100%': { transform: 'translate3d(0, 0, 0) scale(1)' },
            '50%': { transform: 'translate3d(24px, -32px, 0) scale(1.08)' },
          },
          '@keyframes floatY': {
            '0%, 100%': { transform: 'translateY(0)' },
            '50%': { transform: 'translateY(-12px)' },
          },
          '@keyframes spinSlow': {
            from: { transform: 'rotate(0deg)' },
            to: { transform: 'rotate(360deg)' },
          },
          '@keyframes gradientShift': {
            '0%': { backgroundPosition: '0% 50%' },
            '50%': { backgroundPosition: '100% 50%' },
            '100%': { backgroundPosition: '0% 50%' },
          },
          '@keyframes marqueeScroll': {
            from: { transform: 'translateX(0)' },
            to: { transform: 'translateX(-50%)' },
          },
          '@keyframes caretBlink': {
            '0%, 100%': { opacity: 1 },
            '50%': { opacity: 0 },
          },
          '@keyframes pulseDot': {
            '0%': { boxShadow: '0 0 0 0 rgba(74, 222, 128, 0.55)' },
            '70%': { boxShadow: '0 0 0 7px rgba(74, 222, 128, 0)' },
            '100%': { boxShadow: '0 0 0 0 rgba(74, 222, 128, 0)' },
          },
          '@media (prefers-reduced-motion: reduce)': {
            html: { scrollBehavior: 'auto' },
            '*, *::before, *::after': {
              animationDuration: '0.01ms !important',
              animationIterationCount: '1 !important',
              transitionDuration: '0.01ms !important',
            },
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
            border: dark
              ? '1px solid rgba(148, 163, 255, 0.16)'
              : '1px solid rgba(71, 85, 160, 0.16)',
            boxShadow: dark ? 'none' : '0 10px 30px -18px rgba(30, 41, 82, 0.25)',
            transition: 'background-color 0.4s ease, border-color 0.4s ease',
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            textTransform: 'none',
            fontWeight: 650,
            borderRadius: 999,
            transition:
              'transform 0.25s ease, opacity 0.25s ease, background-color 0.25s ease, color 0.25s ease, border-color 0.25s ease',
            '&:hover': { transform: 'scale(1.04)' },
            '&:active': { transform: 'scale(0.98)' },
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            borderColor: dark ? 'rgba(148, 163, 255, 0.35)' : 'rgba(71, 85, 160, 0.35)',
            transition: 'background-color 0.4s ease, color 0.4s ease, border-color 0.4s ease',
          },
        },
      },
      MuiDrawer: {
        styleOverrides: {
          paper: { transition: 'background-color 0.4s ease' },
        },
      },
    },
  });
}

export default getTheme('dark');
