import { createTheme } from '@mui/material/styles';

export const gradient = 'linear-gradient(90deg, #8b5cf6 0%, #22d3ee 100%)';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#8b5cf6', light: '#a78bfa', dark: '#7c3aed' },
    secondary: { main: '#22d3ee', light: '#67e8f9', dark: '#0891b2' },
    background: { default: '#0b1020', paper: '#121a33' },
    text: { primary: '#eef2ff', secondary: '#a5b4d4' },
    divider: 'rgba(148, 163, 255, 0.16)',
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
        '@media (prefers-reduced-motion: reduce)': {
          html: { scrollBehavior: 'auto' },
        },
        body: {
          background:
            'radial-gradient(1000px 500px at 85% -10%, rgba(139,92,246,0.22), transparent 60%), radial-gradient(900px 500px at -10% 10%, rgba(34,211,238,0.16), transparent 55%), #0b1020',
        },
        'section[id]': { scrollMarginTop: '88px' },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          border: '1px solid rgba(148, 163, 255, 0.16)',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: { textTransform: 'none', fontWeight: 650, borderRadius: 999 },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { borderColor: 'rgba(148, 163, 255, 0.35)' },
      },
    },
  },
});

export default theme;
