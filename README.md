# Srikanth Reddy — Cinematic Portfolio

A personal portfolio featuring a sticky video hero with a Three.js bokeh
particle atmosphere, GSAP entrance choreography, and scroll-revealed sections.

## Stack

- **Next.js** (App Router, static export) + **React 19**
- **Three.js** — floating teal/violet/soft-blue/white bokeh field with additive
  blending, sine-wave float, mouse parallax, and full GPU-resource disposal
- **GSAP** — masked hero reveal + ScrollTrigger section entrances
- **CSS Modules** — glassmorphism controls, cinematic gradients, fully responsive

## Getting started

```bash
npm install
npm run dev                  # http://localhost:3000
npm run build && npm start   # production static export
```

## Features

| Area             | Details |
| ---------------- | ------- |
| Video hero       | Fullscreen sticky hero; foreground video + blurred ambient duplicate; dark cinematic gradient + vignette + grain overlays; autoplay, loop, inline, mute/unmute |
| Controls         | Glassmorphism play/pause + mute/unmute; auto-hiding "Tap for sound" badge |
| Three.js layer   | Transparent additive bokeh, depth-aware sizing, slow float, smoothed mouse parallax, DPR-capped, pauses when tab hidden, disposes on unmount |
| Content          | Uppercase tagline, stacked first/last name (gradient last name), role + subtitle, social links |
| Interactions     | Animated scroll indicator that smooth-scrolls to the About section |
| Resilience       | Stage reveal is CSS-driven via `[data-ready]` (never gets stuck hidden); video-load has a safety-net fallback; `prefers-reduced-motion` respected |

## Sections

The page is a single-page portfolio sourced from
[`constants/portfolio.js`](constants/portfolio.js):

1. **Hero** — cinematic video intro
2. **About** — intro + stat cards (CGPA, projects, internship, languages)
3. **Experience** — Generative AI internship
4. **Projects** — 3 glassmorphism cards (medical imaging, RAG study platform, resume feedback)
5. **Skills** — grouped chips (Languages / AI & ML / Generative AI / Web & Backend / Tools & Deployment)
6. **Education** — vertical timeline, certifications, and positions of responsibility
7. **Contact** — email CTA + social links + footer

Each section reveals on scroll via GSAP **ScrollTrigger**
([`hooks/useReveal.js`](hooks/useReveal.js)) and stays visible when reduced motion
is preferred.

## Customize

- **All text/data** — [`constants/portfolio.js`](constants/portfolio.js)
  (`profile`, `hero`, `about`, `experience`, `projects`, `skills`, `education`,
  `certifications`, `positions`).
- **Asset paths** — [`constants/assets.js`](constants/assets.js) and
  [`public/media/hero.mp4`](public/media/hero.mp4).
- **Theme colors** — CSS variables in [`app/globals.css`](app/globals.css)
  (`--accent`, `--accent-2`, `--accent-blue`, `--bg`).
- **Particles** — particle counts, palette weights, and float speed in
  [`components/ui/CinematicLayer.jsx`](components/ui/CinematicLayer.jsx).

## Structure

```text
app/
  globals.css                # theme tokens & base styles
  layout.js                  # metadata, viewport
  page.js                    # composes hero + portfolio sections
  page.module.css            # content sheet over sticky hero
components/
  hero/                      # VideoIntro, HeroControls, ScrollIndicator, entrance hook
  sections/                  # About, Experience, Projects, Skills, Education, Contact
  ui/                        # Section, SectionHeader, CinematicLayer, ExternalLink, MediaIcons
constants/
  assets.js                  # media & document path constants
  portfolio.js               # résumé-driven portfolio data
hooks/
  useReveal.js               # GSAP ScrollTrigger reveal hook
utils/
  assetPath.js               # basePath-aware public asset helper
public/
  media/hero.mp4             # hero background & foreground video
```
