import { Box, Container, Divider, Stack, Typography } from '@mui/material';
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

export default function App() {
  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header />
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
  );
}
