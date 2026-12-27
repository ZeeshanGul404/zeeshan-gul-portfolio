# Zeeshan Gul — Portfolio

Personal portfolio of **Zeeshan Gul**, frontend developer from Pakistan working with React, Next.js and TypeScript, and exploring cybersecurity & AI.

**Live demo:**  https://zeeshan-gul-portfolio.vercel.app

## What's inside

- **Hero** — intro, role, quick stats (4 live projects, 3 Next.js apps, 225+ GitHub contributions) and calls to action
- **About** — background and direction: web development + cybersecurity + AI
- **Skills** — grouped into Frontend, Backend & Tools, and Exploring
- **Projects** — four finished, live projects with demo and source links:
  - [Shop Inventory & Billing System](https://shop-inventory-billing-system.vercel.app) — stock, billing/receipts, udhaar khata and reports for small Pakistani shops (Next.js, TypeScript, Supabase)
  - [RateCheck PK](https://ratecheck-pk-smoky.vercel.app) — live USD, crypto and gold-per-tola rates in PKR, with converter, charts and price alerts
  - [WebSec Checker](https://website-security-checker-dun.vercel.app) — HTTPS/security-header scanner with a 0–100 score, grade and plain-language fixes
  - [PhishGuard](https://zeeshangul404.github.io/phishing-link-checker/) — phishing link checker with red-flag analysis and an awareness quiz
- **Education** — Saylani Mass IT Training (Web Development Course, ongoing), Matriculation (completed), self-directed learning
- **Contact** — email and GitHub

## Design

Dark premium theme (deep navy/black with an emerald–teal accent), glassy cards, subtle gradient glows and grid, reveal-on-scroll animations that respect `prefers-reduced-motion`, fully responsive mobile-first layout, and accessible landmarks, labels and focus states. No external images; system fonts only.

## Tech stack

- [Next.js](https://nextjs.org) (App Router) + TypeScript
- [Tailwind CSS](https://tailwindcss.com) v4
- No database, no environment variables, no API keys — fully static-friendly
- Security headers configured in `next.config.ts` (strict CSP in production; `unsafe-eval` allowed only in development for React's dev overlay)

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

Production build:

```bash
npm run build
npm start
```

## Contact

- Email: zeeshangul.work@gmail.com
- GitHub: https://github.com/ZeeshanGul404
