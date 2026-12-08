# Srikanth Reddy — Cinematic Portfolio

A premium, Apple-level cinematic hero section built around an AI-generated
talking-head video, with a Three.js bokeh particle atmosphere and GSAP entrance
choreography.

## Stack

- **Next.js** (App Router) + **React 19**
- **Three.js** — floating teal/violet/soft-blue/white bokeh field with additive blending,
  sine-wave float, mouse parallax, and full GPU-resource disposal
- **GSAP** — masked name reveal + staggered content entrance
- **CSS Modules** — glassmorphism controls, cinematic gradients, fully responsive

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # production
```

## Features

| Area            | Details |
| --------------- | ------- |
| Video hero      | Fullscreen sticky hero; foreground video + blurred ambient duplicate; dark cinematic gradient + vignette + grain overlays; autoplay, loop, inline, mute/unmute |
| Controls        | Glassmorphism play/pause + mute/unmute; auto-hiding “Tap for sound” badge |
| Three.js layer  | Transparent additive bokeh, depth-aware sizing, slow float, smoothed mouse parallax, DPR-capped, pauses when tab hidden, disposes on unmount |
| Content         | Uppercase tagline, stacked first/last name (gradient last name), role + subtitle, social links |
| Interactions    | Animated scroll indicator that smooth-scrolls to the next section |
| Resilience      | Stage reveal is CSS-driven via `[data-ready]` (can never get stuck hidden); video-load has a safety-net fallback; `prefers-reduced-motion` respected |

## Customize

- **Content** — edit the props passed to `<VideoIntro>` in [`app/page.js`](app/page.js).
- **Video** — replace [`public/media/hero.mp4`](public/media/hero.mp4).
- **Theme colors** — CSS variables in [`app/globals.css`](app/globals.css)
  (`--accent`, `--accent-2`, `--accent-blue`, `--bg`).
- **Particles** — tune `COUNT`, palette `weights`, and float speed in
  [`components/CinematicLayer/CinematicLayer.jsx`](components/CinematicLayer/CinematicLayer.jsx).

## Sections

The page is a full one-page portfolio, all content sourced from the résumé in
[`lib/content.js`](lib/content.js):

1. **Hero** — cinematic video intro
2. **About** — intro + animated stat cards (CGPA, projects, internship, languages)
3. **Experience** — Generative AI internship
4. **Projects** — 3 glassmorphism cards (medical imaging, RAG study platform, resume feedback)
5. **Skills** — grouped chips (Languages / AI & ML / Generative AI / Web & Backend / Tools & Deployment)
6. **Education** — vertical timeline, certifications, and positions of responsibility
7. **Contact** — email CTA + social links + footer

Each section reveals on scroll via GSAP **ScrollTrigger** (`lib/useReveal.js`),
and is fail-safe: if JS/motion is unavailable, content stays visible.

## Customize

- **All text/data** — [`lib/content.js`](lib/content.js) (profile, about, experience, projects, skills, education, certifications, positions).
- **Hero props** — `<VideoIntro>` in [`app/page.js`](app/page.js).
- **Video** — replace [`public/media/hero.mp4`](public/media/hero.mp4).
- **Theme colors** — CSS variables in [`app/globals.css`](app/globals.css).

## Structure

```
app/
  layout.js          # metadata, fonts, viewport
  page.js            # composes hero + all sections
  globals.css        # theme tokens
components/
  VideoIntro/        # hero component + CSS module
  CinematicLayer/    # Three.js particle field
  sections/          # About, Experience, Projects, Skills, Education, Contact
lib/
  content.js         # all résumé-driven content
  useReveal.js       # GSAP ScrollTrigger reveal hook
public/media/hero.mp4
```
