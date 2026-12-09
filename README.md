# MetaLink — React + Tailwind ISP Website

A responsive ISP website starter inspired by common sections on WorldLink Nepal's public website, built with **original MetaLink branding** and **illustrative business information**. This is not affiliated with WorldLink.

## Requirements
- Node.js 20.19+ (or 22.12+)
- npm

## Quick start
```bash
npm install
npm run dev
```
Open the URL printed by Vite (typically http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```
The static output is generated in `dist/`. Deploy it to a host configured to serve `index.html` for unknown paths (SPA history fallback). For example, on Netlify include a `_redirects` fallback or on Nginx use `try_files $uri $uri/ /index.html`.

## Pages
- `/` Homepage: promotional hero, coverage inquiry demo, value propositions, plans, Wi-Fi and business highlights, CTA.
- `/plans` Residential plans with monthly/annual selector.
- `/business` Business solution overview.
- `/services` Service overview.
- `/about` About/vision.
- `/support` Accessible FAQ accordion.
- `/contact` Browser-only inquiry form that **copies** text to clipboard; **no server submission**.

## Folder structure
```
metalink/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Brand.jsx
│   │   ├── Coverage.jsx
│   │   ├── Footer.jsx
│   │   ├── Header.jsx
│   │   ├── PlanCards.jsx
│   │   └── SectionHeading.jsx
│   ├── data/
│   │   └── site.js
│   ├── pages/
│   │   ├── Home.jsx
│   │   └── InnerPages.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── .gitignore
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```

## Required before going live
1. Replace temporary company name and provide verified company/legal details, logo, address, and contact channels.
2. Replace sample package speed/prices/features (`src/data/site.js`) with real approved tariff plans, taxes and legal terms.
3. Implement real backend/API integrations for coverage availability, customer inquiries, customer account login, renewals, payment, plan purchases and support tickets.
4. Add actual legal pages (Terms, Privacy Policy, Fair Usage Policy), as applicable. Review local legal and privacy obligations.
5. Configure hosting, TLS, email/domain, anti-spam, analytics consent, monitoring, and automated tests.
6. Replace promotional claims with substantiated service details. The current website does not guarantee any coverage, speed, or response SLA.
7. Test in supported browsers and devices; audit accessibility and performance before launch.

## Notes
- Style and layout inspired by public ISP design conventions; no WorldLink logos, copyrighted photographs, or proprietary source assets were reused.
- Google Fonts (Inter) is loaded remotely with system-font fallback. Self-host if offline operation or tighter privacy requirements apply.
- This is a polished **frontend starter**, not a finished commercial backend or operational ISP.
