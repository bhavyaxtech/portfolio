# Bhavya Sri Akkenapally — Portfolio

A premium, dark-themed CSE portfolio built with React, TypeScript, Tailwind CSS, and Framer Motion.

## Stack

- **Vite + React 18 + TypeScript** — fast dev server, simple static build, deploys anywhere (Vercel, Netlify, GitHub Pages).
- **Tailwind CSS** — design tokens (colors, fonts, shadows) defined once in `tailwind.config.ts`.
- **Framer Motion** — scroll reveals, the hero typing effect, magnetic buttons, and the ambient node-graph animation.
- **lucide-react** — icon set.

## Getting started

```bash
npm install
npm run dev       # local dev server
npm run build     # type-check + production build to /dist
npm run preview   # preview the production build locally
```

## Project structure

```
src/
  components/
    layout/     Navbar, Footer, ScrollProgressBar, BackToTop
    sections/   One component per page section (Hero, About, Experience, ...)
    ui/         Reusable primitives (Button, Badge, ProjectCard, Reveal, ...)
  data/         All real content lives here — edit these files to update the site
  hooks/        useActiveSection (nav highlighting), useScrollProgress
  lib/          Small utilities (cn, scrollToId)
  types/        Shared TypeScript types
public/
  images/projects/*.webp  Project screenshots (optimized WebP)
  og-image.png            Social share preview image
```

## Updating content

Everything text-based lives in `src/data/*.ts` — no need to touch components to update your bio,
experience, projects, skills, achievements, certifications, or education. Just edit the relevant
data file and the site re-renders automatically.

## Before you deploy

1. Replace `https://your-domain-here.com` in `index.html` (canonical + Open Graph tags) with your
   real deployed URL.
2. If you'd like your phone number visible on the Contact section, add it to
   `src/data/profile.ts` and render it in `src/components/sections/Contact.tsx` — it's left out by
   default to avoid exposing it publicly to bots/spam.
3. Regenerate `public/og-image.png` if you change your name/tagline (it's a static image, not
   generated at build time).

## Design notes

- **Palette**: near-black ink background with a blue → purple gradient as the single accent —
  deliberately no third accent color, to keep it disciplined rather than "rainbow AI startup."
- **Type**: Space Grotesk for headings (technical, geometric), Inter for body copy, JetBrains Mono
  for tags/stats/dates — a nod to the engineering subject matter without being a gimmick.
- **Signature visual**: the animated node-graph in the hero is modeled loosely on a
  retrieval/embedding graph — a deliberate callback to your actual RAG work, not generic particles.
- **GitHub section** embeds the same public `github-readme-stats` / `github-readme-activity-graph`
  image services your GitHub README already uses — no API token required, and it stays live.
- **Contact form** is a working mailto-based form (opens the visitor's email client pre-filled).
  If you'd rather have messages land in an inbox without opening the visitor's mail client, wire it
  up to Formspree or EmailJS — the form's `handleSubmit` in `Contact.tsx` is the only place to change.
