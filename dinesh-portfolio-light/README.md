# K. Dinesh — Biomedical Engineering Portfolio (Light / Premium SaaS Edition)

A light, elegant portfolio in the style of Apple, Linear, Stripe, and Notion — built with React,
Vite, Tailwind CSS, Framer Motion, and React Router.

## Design system

| Token | Value |
|---|---|
| Background | `#F8FAFC` |
| Surface | `#FFFFFF` |
| Primary text | `#0F172A` |
| Secondary text | `#475569` |
| Accent | `#2563EB` |
| Success | `#10B981` |
| Border | `#E2E8F0` |
| Hover | `#EFF6FF` |
| Headings | Sora |
| Body | Inter |
| Numbers/stats | Manrope |
| Card radius | 16px |
| Card style | Soft shadow only — no glassmorphism, no neon |

All tokens live in `tailwind.config.js`, so palette or type-scale changes only need to happen in
one place.

## Getting started

```bash
npm install
npm run dev
```

## Build for production

```bash
npm run build
npm run preview
```

## Before you deploy — 4 things to update

1. **Contact form (EmailJS)** — in `src/components/Contact.jsx`, replace `EMAILJS_SERVICE_ID`,
   `EMAILJS_TEMPLATE_ID`, and `EMAILJS_PUBLIC_KEY` with your own from
   [emailjs.com](https://www.emailjs.com). Your template needs `user_name`, `user_email`,
   `subject`, and `message` fields.
2. **LinkedIn / GitHub / WhatsApp** — these aren't listed on your resume, so
   `src/data/portfolio.js` has placeholder URLs (`profile.linkedin`, `profile.github`,
   `profile.whatsapp`). Swap in your real ones.
3. **Canonical URL & OG image** — `index.html` and `public/sitemap.xml` use a placeholder domain
   (`kdinesh-portfolio.example.com`). Update both once you have a real domain, and drop a real
   `og-image.png` (1200×630) into `public/`.
4. **Portrait** — the hero currently shows a monogram placeholder card (no photo was provided).
   Swap in a real headshot in `src/components/Hero.jsx` when you have one.

## A note on content

Every fact on this site — summary, CGPA, skills, project descriptions, training, leadership — is
pulled directly from your resume in `src/data/portfolio.js`. Nothing was invented. Your resume
doesn't list any certifications, so the Certificates section ships with an honest empty state
instead of fabricated entries — add real ones to the `certificates` array once you have them and
the section will render them automatically.

## Folder structure

```
src/
  components/   Reusable UI: Navbar, Hero, About, Skills, Projects, Timeline,
                Certificates, Resume, Contact, Footer, Toast, BackToTop, etc.
  data/         portfolio.js — single source of truth for all resume content
  pages/        Home.jsx (the whole site) and NotFound.jsx (404, via React Router)
  App.jsx       Router + page-transition shell
  main.jsx      Entry point
  index.css     Tailwind base + card/utility classes
public/
  K_Dinesh_ATS_Resume.pdf
  favicon.svg, robots.txt, sitemap.xml
```

## Deploying

Any static host works — Vercel (`vercel`, auto-detects Vite), Netlify (build `npm run build`,
publish `dist`), or GitHub Pages (push the `dist/` folder to a `gh-pages` branch).
