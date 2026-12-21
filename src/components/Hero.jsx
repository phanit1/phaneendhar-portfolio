import { useEffect, useState } from 'react';
import { Box, Button, Card, CardContent, Chip, Container, Grid, IconButton, Stack, Typography, useTheme } from '@mui/material';
import DownloadIcon from '@mui/icons-material/Download';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { profile, stats } from '../data.js';
import { gradient, gradientText } from '../theme.js';
import { heroPhoto } from '../assets/photos.js';
import { AnimatedCounter, cardHoverSx } from './motion.jsx';

const roles = [
  'AI Developer',
  'Forward Deployed Engineer',
  'Full Stack Developer',
  'React Specialist',
  'AI/RAG Builder',
  'FastAPI Developer',
];

const marqueeTech = [
  'React.js', 'Material-UI', 'Node.js', 'Python', 'FastAPI', 'TypeScript', 'Redux',
  'PostgreSQL', 'pgvector', 'Amazon Bedrock', 'RAG', 'MongoDB', 'Azure DevOps', 'Next.js',
];

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
};

function RotatingRole() {
  const theme = useTheme();
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduceMotion) return undefined;
    const id = setInterval(() => setIndex((i) => (i + 1) % roles.length), 2600);
    return () => clearInterval(id);
  }, [reduceMotion]);

  return (
    <Box
      component="span"
      sx={{ display: 'inline-flex', alignItems: 'baseline', minHeight: '1.4em', verticalAlign: 'bottom' }}
      aria-label={roles.join(', ')}
    >
      <AnimatePresence mode="wait">
        <Box
          key={roles[index]}
          component={motion.span}
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0, y: -14 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          sx={{
            background: gradientText(theme.palette.mode),
            backgroundSize: '200% auto',
            animation: 'gradientShift 5s linear infinite',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            color: 'transparent',
            whiteSpace: 'nowrap',
          }}
        >
          {roles[index]}
        </Box>
      </AnimatePresence>
      <Box
        component="span"
        aria-hidden="true"
        sx={{
          ml: 0.5,
          width: '2px',
          height: '1em',
          alignSelf: 'center',
          backgroundColor: 'secondary.main',
          animation: 'caretBlink 1.1s step-end infinite',
        }}
      />
    </Box>
  );
}

function GlowOrbs() {
  const orbs = [
    { size: 340, top: -80, right: '6%', color: 'rgba(139, 92, 246, 0.35)', duration: '11s' },
    { size: 260, top: 180, left: '-60px', color: 'rgba(34, 211, 238, 0.28)', duration: '14s', delay: '-4s' },
    { size: 180, bottom: -40, right: '22%', color: 'rgba(34, 211, 238, 0.2)', duration: '9s', delay: '-2s' },
  ];
  return (
    <Box aria-hidden="true" sx={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
      {orbs.map((orb, i) => (
        <Box
          key={i}
          sx={{
            position: 'absolute',
            width: orb.size,
            height: orb.size,
            top: orb.top,
            bottom: orb.bottom,
            left: orb.left,
            right: orb.right,
            borderRadius: '50%',
            background: `radial-gradient(circle, ${orb.color} 0%, transparent 65%)`,
            filter: 'blur(10px)',
            animation: `floatOrb ${orb.duration} ease-in-out ${orb.delay || '0s'} infinite`,
          }}
        />
      ))}
    </Box>
  );
}

function SkillsMarquee() {
  const row = [...marqueeTech, ...marqueeTech];
  return (
    <Box
      aria-hidden="true"
      sx={{
        mt: 6,
        overflow: 'hidden',
        maskImage: 'linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)',
        WebkitMaskImage: 'linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)',
        '&:hover .marquee-track': { animationPlayState: 'paused' },
      }}
    >
      <Box
        className="marquee-track"
        sx={{
          display: 'flex',
          gap: 1.5,
          width: 'max-content',
          animation: 'marqueeScroll 32s linear infinite',
        }}
      >
        {row.map((tech, i) => (
          <Chip key={`${tech}-${i}`} label={tech} variant="outlined" sx={{ flexShrink: 0 }} />
        ))}
      </Box>
    </Box>
  );
}

function HeroPhoto() {
  const reduceMotion = useReducedMotion();
  const chipSx = {
    position: 'absolute',
    zIndex: 2,
    fontWeight: 700,
    color: '#fff',
    backgroundColor: 'rgba(11, 16, 32, 0.72)',
    backdropFilter: 'blur(8px)',
    border: '1px solid rgba(148, 163, 255, 0.45)',
    boxShadow: '0 14px 34px -12px rgba(0, 0, 0, 0.65)',
  };
  return (
    <Box
      component={motion.div}
      initial={reduceMotion ? false : { opacity: 0, y: 40, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
      sx={{ position: 'relative', maxWidth: { xs: 340, sm: 400, md: 440 }, mx: 'auto', width: '100%' }}
    >
      {/* Rotating dashed halo behind the portrait */}
      <Box
        aria-hidden="true"
        sx={{
          position: 'absolute',
          inset: '-6% -8%',
          borderRadius: '50%',
          border: '1.5px dashed rgba(139, 92, 246, 0.45)',
          animation: 'spinSlow 46s linear infinite',
          pointerEvents: 'none',
        }}
      />
      <Box
        aria-hidden="true"
        sx={{
          position: 'absolute',
          inset: '8% -4% -4%',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(139,92,246,0.45) 0%, rgba(34,211,238,0.25) 45%, transparent 70%)',
          filter: 'blur(28px)',
          pointerEvents: 'none',
        }}
      />
      <Box sx={{ position: 'relative', animation: 'floatY 7s ease-in-out infinite' }}>
        <Box
          sx={{
            p: '3px',
            borderRadius: '999px 999px 30px 30px',
            maxWidth: { xs: 326, sm: 386, md: 426 },
            mx: 'auto',
            background: 'linear-gradient(160deg, #8b5cf6, #22d3ee 55%, #f59e0b 115%)',
            boxShadow:
              '0 34px 70px -24px rgba(139, 92, 246, 0.65), 0 18px 44px -18px rgba(34, 211, 238, 0.45)',
          }}
        >
          <Box
            component="img"
            src={heroPhoto}
            alt="Portrait of Thota Phaneendhar in a white shirt against a dark studio background"
            loading="eager"
            sx={{
              display: 'block',
              width: '100%',
              maxWidth: { xs: 320, sm: 380, md: 420 },
              mx: 'auto',
              aspectRatio: '3 / 4',
              objectFit: 'cover',
              objectPosition: '50% 6%',
              borderRadius: '996px 996px 27px 27px',
            }}
          />
        </Box>
        <Chip label="AI Developer" sx={{ ...chipSx, top: '16%', left: { xs: -6, md: -34 }, animation: 'floatY 6s ease-in-out infinite' }} />
        <Chip
          label="Forward Deployed Engineer"
          sx={{ ...chipSx, bottom: '12%', right: { xs: -6, md: -40 }, animation: 'floatY 7.5s ease-in-out -2s infinite' }}
        />
        <Chip
          label="5+ Years · React · Node · FastAPI"
          sx={{ ...chipSx, bottom: -16, left: '50%', transform: 'translateX(-50%)', whiteSpace: 'nowrap' }}
        />
      </Box>
    </Box>
  );
}

export default function Hero() {
  const theme = useTheme();
  const reduceMotion = useReducedMotion();
  const dark = theme.palette.mode === 'dark';
  return (
    <Box
      component="section"
      id="top"
      sx={{ position: 'relative', pt: { xs: 7, md: 11 }, pb: { xs: 6, md: 9 }, overflow: 'hidden' }}
    >
      <GlowOrbs />
      <Container maxWidth="lg" sx={{ position: 'relative' }}>
        <Grid container spacing={{ xs: 6, md: 5 }} alignItems="center">
          <Grid item xs={12} md={7}>
            <Box
              component={motion.div}
              variants={containerVariants}
              initial={reduceMotion ? false : 'hidden'}
              animate="show"
            >
              <Box component={motion.div} variants={itemVariants}>
                <Stack direction="row" flexWrap="wrap" gap={1.25} sx={{ mb: 3 }}>
                  <Chip icon={<LocationOnIcon />} label={`${profile.location} · ${profile.role}`} variant="outlined" />
                  <Chip
                    icon={
                      <Box
                        aria-hidden="true"
                        sx={{
                          width: 9,
                          height: 9,
                          borderRadius: '50%',
                          backgroundColor: '#4ade80',
                          animation: 'pulseDot 2s ease-out infinite',
                          ml: 0.5,
                        }}
                      />
                    }
                    label="Open to AI Development & Forward Deployed Engineer roles"
                    variant="outlined"
                    sx={{
                      borderColor: dark ? 'rgba(74, 222, 128, 0.55)' : 'rgba(22, 163, 74, 0.6)',
                      color: dark ? '#bbf7d0' : '#166534',
                      backgroundColor: dark ? 'rgba(74, 222, 128, 0.08)' : 'rgba(74, 222, 128, 0.16)',
                      fontWeight: 650,
                      height: 'auto',
                      '& .MuiChip-label': { whiteSpace: 'normal', py: 0.6 },
                    }}
                  />
                </Stack>
              </Box>
              <Box component={motion.div} variants={itemVariants}>
                <Typography variant="h1" sx={{ fontSize: { xs: '2.5rem', sm: '3.4rem', md: '4.2rem' }, lineHeight: 1.05 }}>
                  Hi, I&apos;m{' '}
                  <Box
                    component="span"
                    sx={{
                      background: gradientText(theme.palette.mode),
                      backgroundSize: '200% auto',
                      animation: 'gradientShift 6s linear infinite',
                      WebkitBackgroundClip: 'text',
                      backgroundClip: 'text',
                      color: 'transparent',
                    }}
                  >
                    Thota Phaneendhar
                  </Box>
                </Typography>
              </Box>
              <Box component={motion.div} variants={itemVariants}>
                <Typography variant="h5" component="p" sx={{ mt: 2.5, color: 'text.secondary', fontWeight: 600 }}>
                  <RotatingRole />
                </Typography>
                <Typography variant="h6" component="p" sx={{ mt: 1, color: 'text.secondary', fontWeight: 500 }}>
                  {profile.tagline}
                </Typography>
              </Box>
              <Box component={motion.div} variants={itemVariants}>
                <Typography variant="body1" sx={{ mt: 2, maxWidth: 640, color: 'text.secondary', fontSize: '1.08rem', lineHeight: 1.75 }}>
                  I build scalable, responsive, AI-powered web applications — from RAG-based assistants with
                  Amazon Bedrock and pgvector to enterprise admin platforms — with 5+ years across React,
                  Node.js, and Python FastAPI. I&apos;m currently looking for AI development and Forward
                  Deployed Engineer roles.
                </Typography>
              </Box>
              <Box component={motion.div} variants={itemVariants}>
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mt: 4, alignItems: { sm: 'center' } }}>
                  <Button
                    href="#projects"
                    variant="contained"
                    size="large"
                    endIcon={<ArrowForwardIcon />}
                    sx={{ background: gradient, color: '#0b1020', px: 3.5, '&:hover': { background: gradient, opacity: 0.92 } }}
                  >
                    View Projects
                  </Button>
                  <Button href={profile.resume} variant="outlined" size="large" startIcon={<DownloadIcon />} sx={{ px: 3.5 }}>
                    Download Resume
                  </Button>
                  <Stack direction="row" spacing={1}>
                    <IconButton
                      component="a"
                      href={profile.github}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Thota Phaneendhar on GitHub"
                      sx={{
                        border: '1px solid', borderColor: 'divider', color: 'text.primary',
                        transition: 'transform 0.25s ease, border-color 0.25s ease',
                        '&:hover': { transform: 'translateY(-3px) scale(1.06)', borderColor: 'primary.main' },
                      }}
                    >
                      <GitHubIcon />
                    </IconButton>
                    <IconButton
                      component="a"
                      href={profile.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Thota Phaneendhar on LinkedIn"
                      sx={{
                        border: '1px solid', borderColor: 'divider', color: 'text.primary',
                        transition: 'transform 0.25s ease, border-color 0.25s ease',
                        '&:hover': { transform: 'translateY(-3px) scale(1.06)', borderColor: 'secondary.main' },
                      }}
                    >
                      <LinkedInIcon />
                    </IconButton>
                  </Stack>
                </Stack>
              </Box>
            </Box>
          </Grid>
          <Grid item xs={12} md={5}>
            <HeroPhoto />
          </Grid>
        </Grid>

        <Box
          component={motion.div}
          variants={containerVariants}
          initial={reduceMotion ? false : 'hidden'}
          animate="show"
        >
          <Box component={motion.div} variants={itemVariants}>
            <Grid container spacing={2.5} sx={{ mt: { xs: 7, md: 8 } }}>
              {stats.map((stat) => (
                <Grid item xs={6} md={3} key={stat.label}>
                  <Card sx={{ height: '100%', ...cardHoverSx }}>
                    <CardContent sx={{ textAlign: 'center', py: 3 }}>
                      <Typography
                        variant="h4"
                        sx={{
                          fontWeight: 800,
                          background: gradientText(theme.palette.mode),
                          WebkitBackgroundClip: 'text',
                          backgroundClip: 'text',
                          color: 'transparent',
                        }}
                      >
                        <AnimatedCounter value={stat.value} />
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                        {stat.label}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Box>
          <Box component={motion.div} variants={itemVariants}>
            <SkillsMarquee />
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
