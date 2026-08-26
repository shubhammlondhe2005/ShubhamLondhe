# Shubham Londhe — Portfolio

Personal portfolio site for Shubham Londhe, Aspiring AI/ML Engineer.
Built with Next.js (App Router), TypeScript, Tailwind CSS, and Framer Motion.

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm run build
npm start
```

## Content

All profile, education, skills, project, certification, and achievement data
lives in `src/data/portfolio.ts` — edit that file to update the site's content.
The resume PDF and profile photo are in `public/resume/` and `public/images/`.

## Deployment (Vercel)

This project needs no environment variables. Push to GitHub, then import the
repository at vercel.com/new, or deploy from the CLI with `vercel --prod`.
