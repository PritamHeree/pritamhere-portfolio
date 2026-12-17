# Portfolio Maintenance & Deployment Guide

All portfolio content lives in typed data files inside `src/data/` so you never need to edit page layouts to update your details.

## 1. Update Personal Information & Availability
Edit `src/data/profile.ts`:
- Update `availability.status` (shown in the top navbar pill).
- Update `aboutIntro`, `interests`, `academicPeriod`, and `socials`.
- To replace your portrait photo, replace `public/images/debabrata-pritam-studio.jpg` and update `photo.width` / `photo.height` in `src/data/profile.ts`.

## 2. Update Skills & Frameworks
Edit `src/data/skills.ts`:
- Add or update categories under `skillCategories` keeping only tools you actively use.

## 3. Update Research Interests & Studies
Edit `src/data/research.ts`:
- Update `researchInterests` and `researchStudies`, or add confirmed peer-reviewed publications when verified (never label unpublished drafts as accepted).

## 4. Update Series Sections (Premiere Intro, Viewer Profiles, Seasons, Top Picks, Skill Evidence)
Edit `src/data/series.ts`:
- Update `viewerProfiles`, `seriesSeasons`, `topPicks`, `skillEvidence`, and `introSlides`.

## 3. Add or Update Projects (Including Urochithi.me)
Edit `src/data/projects.ts`:
- Update the `urochithi-me` entry with verified problem statement, architecture, features, technologies, and results once live (and set `isPendingRelease: false`).
- Add real screenshots into `public/images/projects/<filename>.png` and attach `screenshot: { src: "/images/projects/<filename>.png", alt: "...", caption: "..." }`.
- Append additional projects to the `projects` array following the `Project` type; they automatically appear in the homepage showcase (`DualPolarityShowcase`), `/projects`, `/sitemap.xml`, and `/projects/<slug>`.

## 4. Add Experience, Hackathons & Certifications
- Education & Experience: edit `src/data/experience.ts`.
- Hackathons, Kaggle, Contests & Certifications: add entries to `achievements` in `src/data/achievements.ts`.

## 5. Publish Blog Articles
Edit `src/data/blog.ts`:
- Add new entries to `blogPosts`.
- Keep `published: false` while drafting; change to `published: true` when ready to appear on `/blog`, `/blog/<slug>`, and `/sitemap.xml`.

## 6. Upload Your CV
Replace `public/resume/Debabrata_Pritam_CV.pdf` with your finalized PDF resume (keep the filename or update `profile.resume` in `src/data/profile.ts`).

## 7. Enable Live Contact Form Email Delivery
By default, `/api/contact` validates inputs and provides a pre-filled `mailto:` fallback without faking delivery. To send emails directly from the server, add **either** of the following in `.env.local` (or your hosting dashboard):
- **Formspree**:
  ```env
  FORMSPREE_ENDPOINT=https://formspree.io/f/your-form-id
  ```
- **Resend**:
  ```env
  RESEND_API_KEY=re_xxxxxxxxx
  CONTACT_TO_EMAIL=pritamdebabrata@gmail.com
  RESEND_FROM_EMAIL=Portfolio <onboarding@resend.dev>
  ```

## 8. Local Verification & Deployment
Run locally:
```bash
npm install
npm run dev
```

Verify before deploying:
```bash
npm test
npm run typecheck
npm run lint
npm run build
npm run start
```

Deploy to **Vercel** (recommended for full Next.js SSR + `/api/contact` support):
1. Push this repository to GitHub.
2. Import the repository in [vercel.com](https://vercel.com).
3. Add optional environment variables (`FORMSPREE_ENDPOINT` or `RESEND_API_KEY`) in Project Settings.
4. Connect your custom domain (`urochithi.me` or a portfolio subdomain) via DNS records in Vercel.
