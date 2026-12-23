# talhamajid.me

Portfolio of Talha Majid. Next.js (App Router), TypeScript, Tailwind CSS 4 and MDX. Every page is static.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000. For the production version, run `npm run build` and then `npm run start`.

## Where things are

| What | Where |
| --- | --- |
| Links, site title and description | `src/lib/site.ts` |
| Projects, their facts and layers | `src/lib/projects.ts` |
| Case studies | `src/content/work/*.mdx` |
| Blog posts | `src/content/blog/*.mdx`, listed in `src/lib/posts.ts` |
| Project screenshots | `src/assets/work/` |
| Skills | `src/components/home/skills.tsx` |
| Certificates and roles | `src/lib/proof.ts` |
| Resume | `public/Assets/cvs/Talha-Majid-Resume.pdf` |
| Video on the home page | `public/video/` |
| "Try to break it" answers | `src/lib/attacks.ts` |
| Colours, spacing, motion speeds for both themes | `src/styles/tokens.css` |
| The layered app in the hero | `src/components/app-stack.tsx`, `src/styles/stack.css` |
| Security headers and redirects | `next.config.ts` |

`Assets/` holds the original media. It is not part of the website: only files in `public/` are served.

## Design

An app is shown as four sheets: interface, logic, security and data. Thin type is the surface, heavy
type is the base, and things move like sheets. The 3D is plain CSS, without WebGL. Movement that
follows the scroll uses CSS scroll timelines; browsers without them show the finished state, and so
does everyone who prefers reduced motion.

The theme follows the system on the first visit and is remembered after the visitor changes it.
