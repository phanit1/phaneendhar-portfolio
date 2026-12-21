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
import VerifiedIcon from '@mui/icons-material/Verified';
import DeveloperModeIcon from '@mui/icons-material/DeveloperMode';
import PsychologyIcon from '@mui/icons-material/Psychology';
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
      <Grid container spacing={4} alignItems="stretch">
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
        <Grid item xs={12} md={5} sx={{ display: 'flex' }}>
          <Reveal delay={0.1} sx={{ width: '100%', display: 'flex' }}>
          <Card sx={{ width: '100%', ...cardHoverSx }}>
            <CardContent sx={{ p: 3.5 }}>
              <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 3 }}>
                <Avatar
                  src={headshotPhoto}
                  alt="Thota Phaneendhar"
                  sx={{
                    width: 72,
                    height: 72,
                    flexShrink: 0,
                    border: '2px solid transparent',
                    background: 'linear-gradient(#fff,#fff) padding-box, linear-gradient(135deg,#8b5cf6,#22d3ee) border-box',
                    '& img': { objectPosition: '50% 15%' },
                  }}
                />
                <Box sx={{ minWidth: 0 }}>
                  <Typography variant="h6" sx={{ fontWeight: 800, lineHeight: 1.25 }}>
                    Thota Phaneendhar
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.5 }}>
                    AI Developer · Forward Deployed Engineer
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {profile.location}
                  </Typography>
                </Box>
              </Stack>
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

// Official brand logos for each certification's skill (devicon via jsDelivr,
// pinned version; HackerRank via Simple Icons). SQL has no generic brand
// logo, so it uses a styled 'SQL' monogram instead of another product's mark.
const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons';
const certLogos = {
  'Software Engineer': null,
  'Frontend Developer': `${DEVICON}/react/react-original.svg`,
  'JavaScript (Intermediate)': `${DEVICON}/javascript/javascript-original.svg`,
  'React (Basic)': `${DEVICON}/react/react-original.svg`,
  'SQL (Basic)': null,
  'Python (Basic)': `${DEVICON}/python/python-original.svg`,
  'Problem Solving (Basic)': null,
};

// Developer / problem-solving glyphs where a brand logo doesn't fit.
const certIcons = {
  'Software Engineer': DeveloperModeIcon,
  'Problem Solving (Basic)': PsychologyIcon,
};

const certAccents = [
  ['#8b5cf6', '#22d3ee'],
  ['#22d3ee', '#34d399'],
  ['#f59e0b', '#f97316'],
  ['#38bdf8', '#818cf8'],
  ['#34d399', '#22d3ee'],
  ['#facc15', '#38bdf8'],
  ['#f472b6', '#8b5cf6'],
];

export function Education() {
  const theme = useTheme();
  const dark = theme.palette.mode === 'dark';
  return (
    <Section id="education" eyebrow="Education" title="Education & certifications">
      <Grid container spacing={3}>
        {education.map((item, i) => (
          <Grid item xs={12} md={6} key={item.degree}>
            <Reveal delay={i * 0.08} sx={{ height: '100%' }}>
              <Card sx={{ height: '100%', ...cardHoverSx }}>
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
          </Grid>
        ))}
      </Grid>

      <Reveal delay={0.1} sx={{ height: 'auto', mt: 3 }}>
        <Box
          sx={{
            position: 'relative',
            overflow: 'hidden',
            borderRadius: 4,
            p: { xs: 3, md: 4.5 },
            border: '1px solid',
            borderColor: dark ? 'rgba(139,92,246,0.35)' : 'rgba(124,58,237,0.25)',
            background: dark
              ? 'radial-gradient(700px 320px at 15% -10%, rgba(139,92,246,0.28), transparent 60%), radial-gradient(700px 320px at 90% 110%, rgba(245,158,11,0.18), transparent 60%), rgba(255,255,255,0.02)'
              : 'radial-gradient(700px 320px at 15% -10%, rgba(139,92,246,0.16), transparent 60%), radial-gradient(700px 320px at 90% 110%, rgba(245,158,11,0.16), transparent 60%), rgba(255,255,255,0.65)',
          }}
        >
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={2}
            alignItems={{ xs: 'flex-start', sm: 'center' }}
            justifyContent="space-between"
            sx={{ mb: 3.5 }}
          >
            <Stack direction="row" spacing={2} alignItems="center">
              <Box
                aria-hidden="true"
                sx={{
                  width: 52,
                  height: 52,
                  borderRadius: '50%',
                  display: 'grid',
                  placeItems: 'center',
                  color: '#fff',
                  background: 'linear-gradient(135deg, #8b5cf6, #22d3ee 60%, #f59e0b 130%)',
                  boxShadow: '0 12px 28px -10px rgba(139,92,246,0.7)',
                  flexShrink: 0,
                }}
              >
                <WorkspacePremiumIcon />
              </Box>
              <Box>
                <Typography variant="h5" sx={{ fontWeight: 800, lineHeight: 1.2 }}>
                  Certifications
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {certifications.length} verified HackerRank credentials — tap any badge to view
                </Typography>
              </Box>
            </Stack>
            <Chip
              icon={<VerifiedIcon />}
              label={`${certifications.length} verified`}
              color="success"
              variant="outlined"
              sx={{ fontWeight: 700 }}
            />
          </Stack>

          <Grid container spacing={2.5} justifyContent="center">
            {certifications.map((cert, i) => {
              const logo = certLogos[cert.name];
              const [from, to] = certAccents[i % certAccents.length];
              return (
                <Grid item xs={6} sm={4} md={3} key={cert.name} sx={{ display: 'flex' }}>
                  <Reveal delay={i * 0.06} sx={{ width: '100%', display: 'flex' }}>
                    <Box
                      component="a"
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${cert.name} certificate on ${cert.issuer} (opens in a new tab)`}
                      sx={{
                        position: 'relative',
                        overflow: 'hidden',
                        width: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        textAlign: 'center',
                        gap: 0.75,
                        px: 2,
                        pt: 3,
                        pb: 2.5,
                        borderRadius: 4,
                        textDecoration: 'none',
                        color: 'text.primary',
                        border: '1px solid',
                        borderColor: dark ? 'rgba(255,255,255,0.1)' : 'rgba(20,26,46,0.1)',
                        backgroundColor: dark ? 'rgba(11,16,32,0.55)' : 'rgba(255,255,255,0.85)',
                        transition: 'transform 0.35s ease, box-shadow 0.35s ease, border-color 0.35s ease',
                        '&::after': {
                          content: '""',
                          position: 'absolute',
                          top: 0,
                          left: '-80%',
                          width: '55%',
                          height: '100%',
                          background:
                            'linear-gradient(105deg, transparent, rgba(255,255,255,0.35), transparent)',
                          transform: 'skewX(-20deg)',
                          transition: 'left 0.7s ease',
                          pointerEvents: 'none',
                        },
                        '&:hover, &:focus-visible': {
                          transform: 'translateY(-6px)',
                          borderColor: from,
                          boxShadow: `0 22px 40px -18px ${from}cc, 0 0 0 1px ${from}66`,
                          '&::after': { left: '130%' },
                          '& .cert-seal': { transform: 'rotate(-8deg) scale(1.1)' },
                          '& .cert-view': { opacity: 1, transform: 'translateY(0)' },
                        },
                        '&:focus-visible': {
                          outline: `3px solid ${to}`,
                          outlineOffset: 3,
                        },
                        '@media (prefers-reduced-motion: reduce)': {
                          transition: 'none',
                          '&::after': { display: 'none' },
                          '&:hover, &:focus-visible': {
                            transform: 'none',
                            '& .cert-seal': { transform: 'none' },
                          },
                        },
                      }}
                    >
                      <Box sx={{ position: 'relative', mb: 0.5 }}>
                        <Box
                          className="cert-seal"
                          aria-hidden="true"
                          sx={{
                            width: 72,
                            height: 72,
                            borderRadius: '50%',
                            display: 'grid',
                            placeItems: 'center',
                            color: '#fff',
                            background: `conic-gradient(from 210deg, ${from}, ${to}, ${from})`,
                            boxShadow: `inset 0 0 0 3px rgba(255,255,255,0.35), inset 0 0 0 7px rgba(0,0,0,0.12), 0 14px 28px -12px ${from}cc`,
                            transition: 'transform 0.4s ease',
                          }}
                        >
                          <Box
                            sx={{
                              width: 56,
                              height: 56,
                              borderRadius: '50%',
                              display: 'grid',
                              placeItems: 'center',
                              backgroundColor: '#fff',
                              boxShadow: 'inset 0 0 0 1px rgba(20,26,46,0.08)',
                              overflow: 'hidden',
                            }}
                          >
                            {logo ? (
                              <Box
                                component="img"
                                src={logo}
                                alt=""
                                aria-hidden="true"
                                loading="lazy"
                                onError={(e) => {
                                  e.currentTarget.style.display = 'none';
                                }}
                                sx={{ width: 34, height: 34, objectFit: 'contain', display: 'block' }}
                              />
                            ) : certIcons[cert.name] ? (
                              (() => {
                                const CertIcon = certIcons[cert.name];
                                return <CertIcon aria-hidden="true" sx={{ fontSize: 36, color: from }} />;
                              })()
                            ) : cert.name.startsWith('SQL') ? (
                              <Typography
                                aria-hidden="true"
                                sx={{
                                  fontWeight: 900,
                                  fontSize: 19,
                                  letterSpacing: 0.5,
                                  lineHeight: 1,
                                  color: '#336791',
                                  borderBottom: '3px solid #f59e0b',
                                  pb: 0.4,
                                }}
                              >
                                SQL
                              </Typography>
                            ) : (
                              <WorkspacePremiumIcon sx={{ fontSize: 30, color: from }} />
                            )}
                          </Box>
                        </Box>
                        <VerifiedIcon
                          aria-hidden="true"
                          sx={{
                            position: 'absolute',
                            right: -6,
                            bottom: -4,
                            fontSize: 24,
                            color: '#22c55e',
                            backgroundColor: dark ? '#0b1020' : '#fff',
                            borderRadius: '50%',
                          }}
                        />
                      </Box>
                      <Typography variant="subtitle1" sx={{ fontWeight: 800, lineHeight: 1.3 }}>
                        {cert.name}
                      </Typography>
                      <Typography variant="caption" color="text.secondary" sx={{ lineHeight: 1.4 }}>
                        {cert.issuer} · Verified credential
                      </Typography>
                      <Stack
                        className="cert-view"
                        direction="row"
                        spacing={0.5}
                        alignItems="center"
                        sx={{
                          mt: 0.75,
                          color: dark ? to : from,
                          opacity: { xs: 1, md: 0.55 },
                          transform: { xs: 'none', md: 'translateY(3px)' },
                          transition: 'opacity 0.3s ease, transform 0.3s ease',
                        }}
                      >
                        <Typography variant="caption" sx={{ fontWeight: 800, letterSpacing: 0.4 }}>
                          VIEW CERTIFICATE
                        </Typography>
                        <OpenInNewIcon sx={{ fontSize: 14 }} aria-hidden="true" />
                      </Stack>
                    </Box>
                  </Reveal>
                </Grid>
              );
            })}
          </Grid>
        </Box>
      </Reveal>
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
