# Sudarshan Shelke — AI/ML & Generative AI Portfolio

A modern, futuristic, dark-first portfolio website built with **React.js (JavaScript / `.jsx`)**, **Vite**, **Tailwind CSS**, **Framer Motion**, **GSAP**, and **Lucide React**.

*(Pure JavaScript / React.js — no TypeScript and no Angular.)*

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Required Assets & Optional Configuration

To avoid fabricating any personal files, URLs, or fake form submissions, three optional slots are left cleanly configurable:

1. **Actual Resume PDF**
   - Place your real resume PDF at:
     `public/resume.pdf`
   - Clicking **Download Resume** checks the `Content-Type` header for `application/pdf` before triggering a download. Until the file is added, an honest notice modal is displayed with an option to request the resume via email.

2. **LinkedIn Profile URL (optional)**
   - Set `VITE_LINKEDIN_URL` in `.env` (or update `PROFILE.linkedin` inside `src/data/portfolio.js`).
   - LinkedIn icon links appear automatically across the Hero, Contact, and Footer sections once configured.

3. **Contact Form Backend Endpoint (optional)**
   - Set `VITE_CONTACT_ENDPOINT` in `.env` to a real form backend (e.g., Formspree, Web3Forms, or your own API endpoint) that accepts JSON `POST` requests (`{ name, email, subject, message }`).
   - Without an endpoint configured, submitting the validated form transparently opens a pre-filled `mailto:` draft to `sudarshanshelke2011@gmail.com`.

## Features

- Ambient neural-network canvas with fine architectural grid & pointer interactivity
- Interactive holographic Neural Core hero visual with 3D mouse-responsive parallax
- Animated About section with counter & engineering philosophy strip
- Filterable Technical Skills dashboard (6 categories, zero fake proficiency bars)
- Featured Projects grid with bespoke architectural SVG visuals & keyboard-accessible Detail Modal (Esc to close)
- GSAP ScrollTrigger animated Experience timeline rail
- Education credential card, AWS Academy certification, and ICNIEE / ICRACE publications
- Local knowledge-base floating widget: **Sudarshan's AI Portfolio Assistant** (no external LLM required)
- Desktop custom cursor & magnetic buttons (automatically respects touch devices and `prefers-reduced-motion`)
- Ready for zero-config deployment on **Vercel** (`vercel.json` included)
