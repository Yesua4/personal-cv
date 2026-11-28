# Joshua M. Molid | Personal CV Website

A responsive, animated personal CV website for Joshua M. Molid, a full-stack developer and Fourth-year BSIT student at Davao del Norte State College.

**Student name:** Joshua M. Molid
**Live site (Vercel):** https://personal-cv-kohl.vercel.app/
**GitHub:** https://github.com/Yesua4/personal-cv

## Technologies
Next.js (App Router), React, TypeScript, CSS, Google Fonts via `next/font`. Deployed on Vercel.

## Features
- Sections: profile, about, education, tech stack, projects, GitHub, experience, achievements, contact
- Grouped tech stack, filterable project cards, typing hero card, scroll-aware navigation, loading screen
- Responsive for mobile, tablet, and desktop; reduced-motion support

## Structure
```
src/data/cv.ts        all CV content (profile, tech stack, projects, experience...)
src/app/page.tsx      page layout and sections
src/app/layout.tsx    fonts and page metadata
src/app/globals.css   design tokens, layout, animations
src/components/       interactive parts (nav, loader, typing card, reveal, project filters)
public/assets/        profile photo and project screenshots (public/assets/projects/)
```

To update the CV, edit `src/data/cv.ts`. Project counts in the intro and achievements update automatically.

## Run locally
```
npm install
npm run dev
```
Then open http://localhost:3000.
