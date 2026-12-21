import { useEffect, useRef, useState } from 'react';
import { Box } from '@mui/material';
import { motion, useInView, useReducedMotion } from 'framer-motion';

// Shared hover treatment: lift + violet/cyan border glow.
export const cardHoverSx = {
  transition:
    'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.35s ease, box-shadow 0.35s ease',
  '@media (hover: hover)': {
    '&:hover': {
      transform: 'translateY(-6px)',
      borderColor: 'rgba(139, 92, 246, 0.55)',
      boxShadow:
        '0 18px 40px -18px rgba(139, 92, 246, 0.55), 0 8px 24px -12px rgba(34, 211, 238, 0.35)',
    },
  },
  '@media (prefers-reduced-motion: reduce)': {
    transition: 'none',
    '&:hover': { transform: 'none' },
  },
};

// Scroll-reveal wrapper: fades/slides children in once when they enter view.
export function Reveal({ children, delay = 0, y = 28, sx, ...rest }) {
  const reduceMotion = useReducedMotion();
  return (
    <Box
      component={motion.div}
      initial={reduceMotion ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      sx={{ height: '100%', ...sx }}
      {...rest}
    >
      {children}
    </Box>
  );
}

// Counts up to the numeric part of `value` (e.g. "5+" -> 0..5 then "+")
// the first time it scrolls into view.
export function AnimatedCounter({ value, duration = 1400 }) {
  const reduceMotion = useReducedMotion();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const match = String(value).match(/^(\d+)(.*)$/);
  const target = match ? parseInt(match[1], 10) : 0;
  const suffix = match ? match[2] : '';
  const [display, setDisplay] = useState(reduceMotion ? target : 0);

  useEffect(() => {
    if (!inView) return undefined;
    if (reduceMotion) {
      setDisplay(target);
      return undefined;
    }
    let raf;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * target));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduceMotion, target, duration]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}
