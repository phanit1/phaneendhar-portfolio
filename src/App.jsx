import { useEffect, useMemo, useState } from 'react';
import { Box, Container, CssBaseline, Divider, Stack, ThemeProvider, Typography } from '@mui/material';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import {
  About,
  Contact,
  Education,
  Experience,
  Projects,
  Skills,
} from './components/Sections.jsx';
import { profile } from './data.js';
import { getTheme } from './theme.js';

const STORAGE_KEY = 'portfolio-color-mode';

function initialMode() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // localStorage unavailable (private mode etc.) — fall through to dark.
  }
  return 'dark';
}

export default function App() {
  const [mode, setMode] = useState(initialMode);
  const theme = useMemo(() => getTheme(mode), [mode]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, mode);
    } catch {
      // Ignore persistence failures; the toggle still works for the session.
    }
  }, [mode]);

  const toggleMode = () => setMode((m) => (m === 'dark' ? 'light' : 'dark'));

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Header mode={mode} onToggleMode={toggleMode} />
        <Box component="main" sx={{ flexGrow: 1 }}>
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Education />
          <Contact />
        </Box>
        <Box component="footer">
          <Divider />
          <Container maxWidth="lg" sx={{ py: 4 }}>
            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              justifyContent="space-between"
              spacing={1}
              alignItems={{ sm: 'center' }}
            >
              <Typography variant="body2" color="text.secondary">
                © {new Date().getFullYear()} {profile.name}. Built with React and Material UI.
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {profile.role} · {profile.location}
              </Typography>
            </Stack>
          </Container>
        </Box>
      </Box>
    </ThemeProvider>
  );
}
