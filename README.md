# Ananya Rajput — Portfolio

Next.js 14 (App Router) · TypeScript · Tailwind · Framer Motion · React Three Fiber.

## Run
    npm install
    npm run dev          # http://localhost:3000
    npm run build && npm start

## Edit content
All content lives in `src/data/` (profile, projects, skills, experience, achievements). Project pages are generated from `projects.ts`.
To add a project: add an entry to `projects.ts`, a visual in `src/components/visuals/index.tsx`, and its grid size in `src/sections/Projects.tsx`.

## Environment variables (see `.env.example`)
- `NEXT_PUBLIC_SITE_URL` – canonical URL / sitemap / Open Graph.
- `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` – enable the contact form (server-side only). Without them the form tells visitors the message was NOT sent and links to email.
- `GITHUB_TOKEN` (optional) – higher GitHub API rate limit.

GitHub repos and LeetCode stats are fetched server-side and revalidated hourly; if the APIs are unreachable the page shows a labelled snapshot / self-reported figure.

## Resume
`public/Ananya_Rajput_Resume.pdf` is your own resume (copied from `D:\Resume\ANANYA__RAJPUT.pdf`). When you update your resume, copy the new PDF over this file with the same name.
(`scripts/make-resume.js` is an old generator; running it would overwrite your real resume.)
