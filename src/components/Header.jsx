import { useEffect, useState } from 'react';
import {
  AppBar,
  Box,
  Button,
  Container,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Toolbar,
  Typography,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import DownloadIcon from '@mui/icons-material/Download';
import { profile } from '../data.js';
import { gradient } from '../theme.js';

const links = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        backgroundColor: scrolled ? 'rgba(11, 16, 32, 0.94)' : 'rgba(11, 16, 32, 0.55)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid',
        borderColor: scrolled ? 'rgba(139, 92, 246, 0.35)' : 'divider',
        boxShadow: scrolled ? '0 12px 32px -18px rgba(0, 0, 0, 0.8)' : 'none',
        transition: 'background-color 0.35s ease, border-color 0.35s ease, box-shadow 0.35s ease',
      }}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ minHeight: 68 }}>
          <Typography
            component="a"
            href="#top"
            variant="h6"
            sx={{
              color: 'text.primary',
              textDecoration: 'none',
              fontWeight: 800,
              mr: 'auto',
            }}
          >
            Thota{' '}
            <Box
              component="span"
              sx={{
                background: gradient,
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent',
              }}
            >
              Phaneendhar
            </Box>
          </Typography>

          <Box component="nav" aria-label="Primary" sx={{ display: { xs: 'none', md: 'flex' }, gap: 0.5, alignItems: 'center' }}>
            {links.map((link) => (
              <Button
                key={link.href}
                href={link.href}
                color="inherit"
                sx={{
                  color: 'text.secondary',
                  position: 'relative',
                  '&::after': {
                    content: '""',
                    position: 'absolute',
                    left: 12,
                    right: 12,
                    bottom: 6,
                    height: 2,
                    borderRadius: 999,
                    background: gradient,
                    transform: 'scaleX(0)',
                    transformOrigin: 'left',
                    transition: 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
                  },
                  '&:hover': { color: 'text.primary', transform: 'none' },
                  '&:hover::after': { transform: 'scaleX(1)' },
                }}
              >
                {link.label}
              </Button>
            ))}
            <Button
              href={profile.resume}
              variant="contained"
              startIcon={<DownloadIcon />}
              sx={{ ml: 1, background: gradient, color: '#0b1020', '&:hover': { background: gradient, opacity: 0.92 } }}
            >
              Resume
            </Button>
          </Box>

          <IconButton
            aria-label="Open navigation menu"
            onClick={() => setOpen(true)}
            sx={{ display: { xs: 'inline-flex', md: 'none' }, color: 'text.primary' }}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </Container>

      <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
        <Box sx={{ width: 260, p: 2 }} role="presentation">
          <Typography variant="h6" sx={{ px: 2, py: 1 }}>
            Menu
          </Typography>
          <List>
            {links.map((link) => (
              <ListItem key={link.href} disablePadding>
                <ListItemButton component="a" href={link.href} onClick={() => setOpen(false)}>
                  <ListItemText primary={link.label} />
                </ListItemButton>
              </ListItem>
            ))}
            <ListItem disablePadding>
              <ListItemButton component="a" href={profile.resume} onClick={() => setOpen(false)}>
                <ListItemText primary="Download Resume" />
              </ListItemButton>
            </ListItem>
          </List>
        </Box>
      </Drawer>
    </AppBar>
  );
}
