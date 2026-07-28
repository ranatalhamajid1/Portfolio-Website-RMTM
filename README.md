# Rana G. — Portfolio

Built with Next.js 15, React 19, TypeScript and Tailwind CSS v4.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Production build

```bash
npm run build
npm run start
```

This project was built and verified with a clean `npm run build` before delivery.

## Contact form → email delivery

The contact form posts to `src/app/api/contact/route.ts`. Right now it validates input and
logs submissions server-side (visible in your terminal / hosting provider's logs) so nothing
is silently lost — but it doesn't send you an email yet.

To wire up real email delivery with [Resend](https://resend.com):

1. `npm install resend`
2. Create a Resend account, verify a sending domain, and grab an API key
3. Copy `.env.example` to `.env.local` and set `RESEND_API_KEY`
4. In `src/app/api/contact/route.ts`, uncomment the Resend block and update the `from`/`to`
   addresses

## Photo & project screenshots

The hero photo and 5 project screenshots are hot-linked directly from your existing
`talhamajid.me` (e.g. `https://talhamajid.me/Assets/talha.jpg`). This was the fastest way to
ship real images instead of placeholders, but it means **this site currently depends on
talhamajid.me staying online** — if that domain ever goes down or those files move, the
images break here too. Worth downloading copies into `public/` and switching the `image`/
`photo` fields in `src/lib/data.ts` to local paths (`/projects/spectraops.png` etc.) once you
have a moment, so this site is fully independent.

## Open items to reconcile (not blocking, just flagged)

- **Certifications naming** differs slightly between what you typed in chat and what's live
  on talhamajid.me (e.g. "TryHackMe Offensive Security Intro" vs "TryHackMe — Top Learner").
  `src/lib/data.ts` currently uses the talhamajid.me naming — sanity-check it's current.
- **Capxa role title**: chat said "Frontend Shopify Developer", talhamajid.me says "Web
  Development & Operations Intern" for the same 2024 stint — currently using the latter.
- A few "featured" projects (AI DevSecOps Security Hub, Collaborative Document Editor) don't
  have a repo/live link yet — add them in `src/lib/data.ts` whenever they're ready, the card
  UI already supports either or both being present.

## Resume

Drop your PDF resume at `public/resume.pdf` — the "Download Resume" buttons already link there.

## Editing content

All real content (name, projects, experience, skills, certifications, social links) lives in
one place: `src/lib/data.ts`. Edit that file to update anything on the site — no need to touch
components for text changes.

## GitHub stats

`src/components/GithubStats.tsx` fetches live, real data client-side from the public GitHub
API for `ranatalhamajid1` (repos, stars, followers). No API key needed for this — GitHub's
public API is unauthenticated but rate-limited (60 requests/hour per visitor IP), which is
fine for portfolio traffic. If you want higher limits or private-repo stats later, you'd add
a server-side route with a GitHub personal access token.

## Deploying

Easiest path is [Vercel](https://vercel.com) (same team that built Next.js):

```bash
npm i -g vercel
vercel
```

Or push this repo to GitHub and import it directly in the Vercel dashboard — it auto-detects
Next.js and needs zero config.

## Structure

```
src/
  app/
    layout.tsx        — fonts, metadata, providers
    page.tsx           — assembles all sections
    api/contact/       — contact form endpoint
    globals.css        — design tokens (colors, easing) + Tailwind import
  components/          — one component per section
  lib/data.ts           — all real content — edit here
```
