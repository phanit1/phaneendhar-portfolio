import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Grid,
  Stack,
  Typography,
  useTheme,
} from '@mui/material';
import EmailIcon from '@mui/icons-material/Email';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import SchoolIcon from '@mui/icons-material/School';
import WorkspacePremiumIcon from '@mui/icons-material/WorkspacePremium';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import { Reveal, cardHoverSx } from './motion.jsx';
import Section from './Section.jsx';
import {
  certifications,
  education,
  experience,
  profile,
  projects,
  skillGroups,
} from '../data.js';
import { gradient } from '../theme.js';
import { headshotPhoto } from '../assets/photos.js';

export function About() {
  const highlights = [
    'Open to AI Development and Forward Deployed Engineer roles',
    'AI-powered products: RAG, LLM integration, Amazon Bedrock, pgvector hybrid search',
    'Full stack delivery: React frontends, Node.js and FastAPI services, REST APIs',
    'Secure by default: JWT, Google OAuth, role-based access control',
    'DevOps aware: Azure DevOps CI/CD pipelines and deployment automation',
  ];
  return (
    <Section id="about" eyebrow="About" title="Building AI-powered web applications, end to end">
      <Grid container spacing={4}>
        <Grid item xs={12} md={7}>
          <Reveal sx={{ height: 'auto' }}>
          <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.85, fontSize: '1.05rem' }}>
            {profile.summary}
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.85, mt: 2 }}>
            Skilled in AI-assisted development, rapid prototyping, third-party integrations, and
            end-to-end feature delivery — currently a Consultant at Infosys, previously building
            AI products at BizAcuity and enterprise platforms at ValueMomentum.
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.85, mt: 2 }}>
            I&apos;m actively looking for <strong>AI development</strong> and{' '}
            <strong>Forward Deployed Engineer</strong> roles — building AI products end to end, like
            the NOVA AI Assistant with its RAG pipeline, and working closely with customers and users
            to deploy them in the real world, from rapid prototypes and integrations to production
            rollouts.
          </Typography>
          <Stack direction="row" flexWrap="wrap" gap={1} sx={{ mt: 2.5 }} aria-label="Roles I am open to">
            {profile.openTo.map((role) => (
              <Chip key={role} label={role} color="primary" variant="outlined" sx={{ fontWeight: 650 }} />
            ))}
          </Stack>
          </Reveal>
        </Grid>
        <Grid item xs={12} md={5}>
          <Stack spacing={3} sx={{ height: '100%' }}>
          <Reveal delay={0.08} sx={{ height: 'auto' }}>
          <Card sx={{ overflow: 'hidden', maxWidth: 360, width: '100%', mx: 'auto', ...cardHoverSx }}>
            <Box sx={{ position: 'relative' }}>
              <Box
                component="img"
                src={headshotPhoto}
                alt="Headshot of Thota Phaneendhar"
                loading="lazy"
                sx={{
                  display: 'block',
                  width: '100%',
                  maxWidth: 360,
                  mx: 'auto',
                  aspectRatio: '413 / 531',
                  objectFit: 'cover',
                  objectPosition: '50% 12%',
                }}
              />
              <Box
                aria-hidden="true"
                sx={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'linear-gradient(180deg, transparent 55%, rgba(11, 16, 32, 0.82) 100%)',
                }}
              />
              <Box sx={{ position: 'absolute', left: 20, right: 20, bottom: 16, color: '#fff' }}>
                <Typography variant="h6" sx={{ fontWeight: 800 }}>
                  Thota Phaneendhar
                </Typography>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.85)' }}>
                  AI Developer · Forward Deployed Engineer · {profile.location}
                </Typography>
              </Box>
            </Box>
          </Card>
          </Reveal>
          <Reveal delay={0.12}>
          <Card sx={{ height: '100%', ...cardHoverSx }}>
            <CardContent sx={{ p: 3.5 }}>
              <Typography variant="h6" sx={{ mb: 2 }}>
                Highlights
              </Typography>
              <Stack spacing={1.75}>
                {highlights.map((item) => (
                  <Stack key={item} direction="row" spacing={1.5} alignItems="flex-start">
                    <Box
                      aria-hidden="true"
                      sx={{ mt: 0.9, width: 8, height: 8, borderRadius: '50%', background: gradient, flexShrink: 0 }}
                    />
                    <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.65 }}>
                      {item}
                    </Typography>
                  </Stack>
                ))}
              </Stack>
            </CardContent>
          </Card>
          </Reveal>
          </Stack>
        </Grid>
      </Grid>
    </Section>
  );
}

export function Skills() {
  return (
    <Section id="skills" eyebrow="Skills" title="Core technical skills">
      <Grid container spacing={2.5}>
        {skillGroups.map((group, i) => (
          <Grid item xs={12} sm={6} lg={3} key={group.title}>
            <Reveal delay={(i % 4) * 0.08}>
            <Card sx={{ height: '100%', ...cardHoverSx }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" sx={{ mb: 2, fontSize: '1.02rem' }}>
                  {group.title}
                </Typography>
                <Stack direction="row" flexWrap="wrap" gap={1}>
                  {group.skills.map((skill) => (
                    <Chip key={skill} label={skill} size="small" variant="outlined" />
                  ))}
                </Stack>
              </CardContent>
            </Card>
            </Reveal>
          </Grid>
        ))}
      </Grid>
    </Section>
  );
}

export function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Professional experience">
      <Stack spacing={3} sx={{ position: 'relative' }}>
        {experience.map((job, i) => (
          <Reveal key={`${job.company}-${job.period}`} delay={i * 0.06} sx={{ height: 'auto' }}>
          <Card sx={cardHoverSx}>
            <CardContent sx={{ p: { xs: 3, md: 4 } }}>
              <Stack
                direction={{ xs: 'column', md: 'row' }}
                justifyContent="space-between"
                spacing={1}
                sx={{ mb: 1 }}
              >
                <Box>
                  <Typography variant="h5">{job.role}</Typography>
                  <Typography variant="subtitle1" sx={{ color: 'secondary.main', fontWeight: 650 }}>
                    {job.company}
                  </Typography>
                </Box>
                <Box sx={{ textAlign: { md: 'right' } }}>
                  <Chip label={job.period} size="small" color="primary" variant="outlined" />
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 0.75 }}>
                    {job.location}
                  </Typography>
                </Box>
              </Stack>
              <Stack spacing={1.25} sx={{ mt: 2 }}>
                {job.highlights.map((point) => (
                  <Stack key={point} direction="row" spacing={1.5} alignItems="flex-start">
                    <Box
                      aria-hidden="true"
                      sx={{ mt: 0.9, width: 7, height: 7, borderRadius: '50%', background: gradient, flexShrink: 0 }}
                    />
                    <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                      {point}
                    </Typography>
                  </Stack>
                ))}
              </Stack>
            </CardContent>
          </Card>
          </Reveal>
        ))}
      </Stack>
    </Section>
  );
}

export function Projects() {
  return (
    <Section id="projects" eyebrow="Projects" title="Featured projects">
      <Grid container spacing={3}>
        {projects.map((project, i) => (
          <Grid item xs={12} md={6} key={project.name}>
            <Reveal delay={(i % 2) * 0.1}>
            <Card sx={{ height: '100%', display: 'flex', ...cardHoverSx }}>
              <CardContent sx={{ p: 3.5, display: 'flex', flexDirection: 'column' }}>
                <Typography variant="overline" sx={{ color: 'secondary.main', fontWeight: 700 }}>
                  {project.context}
                </Typography>
                <Typography variant="h5" sx={{ mt: 0.5 }}>
                  {project.name}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 1.5, lineHeight: 1.75 }}>
                  {project.description}
                </Typography>
                <Stack spacing={1} sx={{ mt: 2, mb: 3 }}>
                  {project.highlights.map((point) => (
                    <Stack key={point} direction="row" spacing={1.25} alignItems="flex-start">
                      <Box
                        aria-hidden="true"
                        sx={{ mt: 0.85, width: 6, height: 6, borderRadius: '50%', background: gradient, flexShrink: 0 }}
                      />
                      <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.65 }}>
                        {point}
                      </Typography>
                    </Stack>
                  ))}
                </Stack>
                <Stack direction="row" flexWrap="wrap" gap={1} sx={{ mt: 'auto' }}>
                  {project.tech.map((tech) => (
                    <Chip key={tech} label={tech} size="small" color="primary" variant="outlined" />
                  ))}
                </Stack>
              </CardContent>
            </Card>
            </Reveal>
          </Grid>
        ))}
      </Grid>
    </Section>
  );
}

export function Education() {
  return (
    <Section id="education" eyebrow="Education" title="Education & certifications">
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Stack spacing={3}>
            {education.map((item, i) => (
              <Reveal key={item.degree} delay={i * 0.08} sx={{ height: 'auto' }}>
              <Card sx={cardHoverSx}>
                <CardContent sx={{ p: 3.5 }}>
                  <Stack direction="row" spacing={2} alignItems="flex-start">
                    <SchoolIcon sx={{ color: 'secondary.main', mt: 0.4 }} aria-hidden="true" />
                    <Box>
                      <Typography variant="h6">{item.degree}</Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                        {item.school}
                      </Typography>
                      <Chip label={item.period} size="small" variant="outlined" sx={{ mt: 1.5 }} />
                    </Box>
                  </Stack>
                </CardContent>
              </Card>
              </Reveal>
            ))}
          </Stack>
        </Grid>
        <Grid item xs={12} md={6}>
          <Reveal delay={0.1}>
          <Card sx={{ height: '100%' }}>
            <CardContent sx={{ p: 3.5 }}>
              <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 2.5 }}>
                <WorkspacePremiumIcon sx={{ color: 'secondary.main' }} aria-hidden="true" />
                <Typography variant="h6">Certifications</Typography>
              </Stack>
              <Grid container spacing={1.5}>
                {certifications.map((cert, i) => (
                  <Grid item xs={12} sm={6} key={cert.name}>
                    <Reveal delay={i * 0.05}>
                      <Card
                        component="a"
                        href={cert.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${cert.name} certificate on ${cert.issuer} (opens in a new tab)`}
                        sx={{
                          display: 'block',
                          height: '100%',
                          textDecoration: 'none',
                          color: 'inherit',
                          ...cardHoverSx,
                        }}
                      >
                        <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
                          <Stack direction="row" justifyContent="space-between" alignItems="flex-start" spacing={1}>
                            <Box>
                              <Typography variant="subtitle2" sx={{ fontWeight: 700, lineHeight: 1.35 }}>
                                {cert.name}
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                {cert.issuer}
                              </Typography>
                            </Box>
                            <OpenInNewIcon
                              fontSize="small"
                              aria-hidden="true"
                              sx={{ color: 'secondary.main', flexShrink: 0, mt: 0.25 }}
                            />
                          </Stack>
                        </CardContent>
                      </Card>
                    </Reveal>
                  </Grid>
                ))}
              </Grid>
            </CardContent>
          </Card>
          </Reveal>
        </Grid>
      </Grid>
    </Section>
  );
}

export function Contact() {
  const theme = useTheme();
  const dark = theme.palette.mode === 'dark';
  return (
    <Section id="contact" eyebrow="Contact" title="Let's build something">
      <Reveal sx={{ height: 'auto' }}>
      <Card sx={cardHoverSx}>
        <CardContent sx={{ p: { xs: 3.5, md: 5 }, textAlign: 'center' }}>
          <Avatar
            src={headshotPhoto}
            alt="Thota Phaneendhar"
            sx={{
              width: 104,
              height: 104,
              mx: 'auto',
              mb: 2.5,
              border: '3px solid transparent',
              background: `${gradient} border-box`,
              boxShadow: '0 18px 40px -16px rgba(139, 92, 246, 0.65)',
              '& img': { objectPosition: '50% 18%' },
            }}
          />
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 680, mx: 'auto', lineHeight: 1.8 }}>
            I&apos;m based in {profile.location} and actively looking for{' '}
            <strong>AI Development</strong> and <strong>Forward Deployed Engineer</strong>{' '}
            opportunities — roles where I can build AI products end to end and work closely with
            customers to deploy them. I&apos;m also open to full stack development roles. The fastest
            way to reach me is email.
          </Typography>
          <Stack
            direction="row"
            flexWrap="wrap"
            gap={1}
            justifyContent="center"
            sx={{ mt: 3 }}
            aria-label="Roles I am looking for"
          >
            {profile.openTo.map((role) => (
              <Chip
                key={role}
                label={role}
                variant="outlined"
                sx={{
                  fontWeight: 650,
                  borderColor: dark ? 'rgba(74, 222, 128, 0.55)' : 'rgba(22, 163, 74, 0.6)',
                  color: dark ? '#bbf7d0' : '#166534',
                  backgroundColor: dark ? 'rgba(74, 222, 128, 0.08)' : 'rgba(74, 222, 128, 0.16)',
                }}
              />
            ))}
          </Stack>
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={2}
            justifyContent="center"
            sx={{ mt: 4 }}
          >
            <Button
              href={`mailto:${profile.email}`}
              variant="contained"
              size="large"
              startIcon={<EmailIcon />}
              sx={{ background: gradient, color: '#0b1020', px: 3.5, '&:hover': { background: gradient, opacity: 0.92 } }}
            >
              {profile.email}
            </Button>
            <Button
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              variant="outlined"
              size="large"
              startIcon={<GitHubIcon />}
              sx={{ px: 3.5 }}
            >
              GitHub
            </Button>
            <Button
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              variant="outlined"
              size="large"
              startIcon={<LinkedInIcon />}
              sx={{ px: 3.5 }}
            >
              LinkedIn
            </Button>
          </Stack>
        </CardContent>
      </Card>
      </Reveal>
    </Section>
  );
}
