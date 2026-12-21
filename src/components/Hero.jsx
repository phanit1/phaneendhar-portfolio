import { Box, Button, Card, CardContent, Chip, Container, Grid, IconButton, Stack, Typography } from '@mui/material';
import DownloadIcon from '@mui/icons-material/Download';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { profile, stats } from '../data.js';
import { gradient } from '../theme.js';

export default function Hero() {
  return (
    <Box component="section" id="top" sx={{ pt: { xs: 8, md: 12 }, pb: { xs: 6, md: 9 } }}>
      <Container maxWidth="lg">
        <Chip
          icon={<LocationOnIcon />}
          label={`${profile.location} · ${profile.role}`}
          variant="outlined"
          sx={{ mb: 3 }}
        />
        <Typography variant="h1" sx={{ fontSize: { xs: '2.6rem', sm: '3.6rem', md: '4.6rem' }, lineHeight: 1.05 }}>
          Hi, I&apos;m{' '}
          <Box
            component="span"
            sx={{
              background: gradient,
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent',
            }}
          >
            Thota Phaneendhar
          </Box>
        </Typography>
        <Typography variant="h5" component="p" sx={{ mt: 2.5, color: 'text.secondary', fontWeight: 600 }}>
          {profile.tagline}
        </Typography>
        <Typography variant="body1" sx={{ mt: 2, maxWidth: 760, color: 'text.secondary', fontSize: '1.08rem', lineHeight: 1.75 }}>
          I build scalable, responsive, AI-powered web applications — from RAG-based assistants with
          Amazon Bedrock and pgvector to enterprise admin platforms — with 5+ years across React,
          Node.js, and Python FastAPI.
        </Typography>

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
          <Button href={profile.resume} download variant="outlined" size="large" startIcon={<DownloadIcon />} sx={{ px: 3.5 }}>
            Download Resume
          </Button>
          <Stack direction="row" spacing={1}>
            <IconButton
              component="a"
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="Thota Phaneendhar on GitHub"
              sx={{ border: '1px solid', borderColor: 'divider', color: 'text.primary' }}
            >
              <GitHubIcon />
            </IconButton>
            <IconButton
              component="a"
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="Thota Phaneendhar on LinkedIn"
              sx={{ border: '1px solid', borderColor: 'divider', color: 'text.primary' }}
            >
              <LinkedInIcon />
            </IconButton>
          </Stack>
        </Stack>

        <Grid container spacing={2.5} sx={{ mt: 6 }}>
          {stats.map((stat) => (
            <Grid item xs={6} md={3} key={stat.label}>
              <Card sx={{ height: '100%' }}>
                <CardContent sx={{ textAlign: 'center', py: 3 }}>
                  <Typography
                    variant="h4"
                    sx={{
                      fontWeight: 800,
                      background: gradient,
                      WebkitBackgroundClip: 'text',
                      backgroundClip: 'text',
                      color: 'transparent',
                    }}
                  >
                    {stat.value}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                    {stat.label}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
