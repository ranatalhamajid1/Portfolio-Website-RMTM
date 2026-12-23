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
| Projects on the home page | `src/lib/projects.ts` |
| Case studies | `src/content/work/*.mdx` |
| Blog posts | `src/content/blog/*.mdx`, listed in `src/lib/posts.ts` |
| Project screenshots | `src/assets/work/` |
| "Try to break it" answers | `src/lib/attacks.ts` |
| Logo shape, shared by the SVG and the 3D padlock | `src/lib/padlock-geometry.ts` |
| Security headers and redirects | `next.config.ts` |

`Assets/` holds the original media. It is not part of the website: only files in `public/` are served.

## The padlock

The SVG padlock shows first. After the page has loaded, large screens with a mouse swap it for the
three.js version. Phones, people who prefer reduced motion, and browsers without WebGL keep the SVG.
