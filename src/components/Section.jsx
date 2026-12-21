import { Box, Container, Typography } from '@mui/material';
import { motion, useReducedMotion } from 'framer-motion';
import { gradient } from '../theme.js';
import { Reveal } from './motion.jsx';

export default function Section({ id, eyebrow, title, children }) {
  const reduceMotion = useReducedMotion();
  return (
    <Box component="section" id={id} sx={{ py: { xs: 7, md: 10 } }}>
      <Container maxWidth="lg">
        <Reveal sx={{ height: 'auto' }}>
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
          <Box
            component={motion.div}
            initial={reduceMotion ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            sx={{
              width: 72,
              height: 4,
              borderRadius: 999,
              background: gradient,
              mb: 5,
              transformOrigin: 'left',
            }}
            aria-hidden="true"
          />
        </Reveal>
        {children}
      </Container>
    </Box>
  );
}
