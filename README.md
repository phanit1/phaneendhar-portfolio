# Thota Phaneendhar — Portfolio

Personal portfolio website built with **React + Material UI (MUI)** and **Vite**.

Full Stack Developer in Hyderabad — React.js, Node.js, Python FastAPI, and AI/RAG integration.

## Tech stack

- React 18 + Vite
- Material UI (`@mui/material`, `@mui/icons-material`) with Emotion
- Dark theme with violet → cyan gradient accents

## Run locally

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

## Build

```bash
npm run build
npm run preview   # preview the production build locally
```

The production output is written to `dist/`.

## Deploy on Vercel

This repo is ready for Vercel with zero extra configuration — Vercel auto-detects Vite
(build command `npm run build`, output directory `dist`).

**Option 1 — GitHub import (recommended):**

1. Push this repository to GitHub.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Keep the detected Vite settings and click **Deploy**.
4. Every push to the production branch then deploys automatically.

**Option 2 — Vercel CLI:**

```bash
npm install -g vercel
vercel        # preview deployment
vercel --prod # production deployment
```

## Project structure

```
├── index.html
├── public/
│   └── Thota_Phaneendhar_Resume.pdf   # downloadable resume
├── src/
│   ├── main.jsx                       # entry point + MUI ThemeProvider
│   ├── App.jsx                        # page composition + footer
│   ├── theme.js                       # dark MUI theme
│   ├── data.js                        # all portfolio content
│   └── components/
│       ├── Header.jsx                 # AppBar + mobile drawer
│       ├── Hero.jsx                   # intro, CTAs, stats
│       ├── Section.jsx                # section wrapper
│       └── Sections.jsx               # About, Skills, Experience, Projects,
│                                      # Education, Contact
├── package.json
└── vite.config.js
```

To update content, edit `src/data.js`. To update the resume, replace
`public/Thota_Phaneendhar_Resume.pdf` (keep the same filename).

## Contact

- Email: tphaneendhar1@gmail.com
- GitHub: https://github.com/phanit1
- LinkedIn: https://www.linkedin.com/in/phaneendhar-thota
