import { Box, Container, Typography } from '@mui/material';
import { gradient } from '../theme.js';

export default function Section({ id, eyebrow, title, children }) {
  return (
    <Box component="section" id={id} sx={{ py: { xs: 7, md: 10 } }}>
      <Container maxWidth="lg">
        {eyebrow && (
          <Typography
            variant="overline"
            sx={{ color: 'secondary.main', fontWeight: 700, letterSpacing: '0.14em' }}
          >
            {eyebrow}
          </Typography>
        )}
        <Typography variant="h3" component="h2" sx={{ mt: 0.5, mb: 1 }}>
          {title}
        </Typography>
        <Box sx={{ width: 72, height: 4, borderRadius: 999, background: gradient, mb: 5 }} aria-hidden="true" />
        {children}
      </Container>
    </Box>
  );
}
