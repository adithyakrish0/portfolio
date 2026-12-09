# Adithyakrishnan — portfolio

One-page portfolio for an AI automation and AI agent developer. Built with Next.js 14 (App Router),
TypeScript and Tailwind CSS. Static export, no backend, no database, no API keys, no trackers.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck  # strict TypeScript check
npm run build      # static site in ./out
```

## Edit your content

All content lives in two files. You do not need to touch components.

### `lib/projects.ts`

Each project is one object in the `projects` array. Copy, remove or reorder objects freely; the page
renders whatever is in the array.

| Field     | What it does                                                                 |
| --------- | ---------------------------------------------------------------------------- |
| `slug`    | Unique key for the card.                                                     |
| `title`   | Card heading.                                                                |
| `problem` | One line: the problem it solves.                                             |
| `bullets` | Exactly three short feature lines.                                           |
| `stack`   | Tech badges, for example `["Next.js", "Supabase", "Gemini"]`.                 |
| `liveUrl` | Live demo link. Leave `""` to show a disabled "Coming soon" button.           |
| `repoUrl` | GitHub link. Leave `""` to show a disabled button.                            |
| `media`   | `null` shows the placeholder video slot. Set a video or GIF to fill it.       |

To add a demo video, put the file in `public/demos/` and set:

```ts
media: {
  type: "video",
  src: "/demos/lakeview.mp4",
  poster: "/demos/lakeview.png",
  alt: "Clinic dashboard: upload a CSV, then charts and an AI summary appear",
}
```

For a GIF, use `type: "gif"` with `src` and `alt` (no poster).

### `lib/profile.ts`

| Field        | What it does                                                          |
| ------------ | --------------------------------------------------------------------- |
| `name`       | Your name, in the header and hero.                                    |
| `pitch`      | The one-line pitch of what you build.                                 |
| `email`      | TODO: your email. Used by the "Email me" button and the contact list. |
| `linkedinUrl`| TODO: your LinkedIn URL.                                              |
| `githubUrl`  | Your GitHub profile.                                                  |
| `resumeUrl`  | TODO: add `public/resume.pdf`, then set this to `"/resume.pdf"`. Empty shows a disabled button. |
| `siteUrl`    | TODO: your deployed URL. Used for Open Graph, sitemap and canonical links. |
| `skills`     | Skill groups.                                                         |
| `principles` | The three "How I work" points.                                        |

## Deploy to Vercel

1. Push this repo to GitHub.
2. In Vercel: **Add New → Project → Import** the repo.
3. Framework preset is detected as Next.js. Keep the default build settings. No environment
   variables are needed.
4. Deploy. Then set `siteUrl` in `lib/profile.ts` to the Vercel URL and push again, so the
   Open Graph and sitemap URLs are correct.

### Any other static host

`npm run build` writes a fully static site to `out/` (Next.js `output: "export"`). Upload that folder
to Netlify, Cloudflare Pages, GitHub Pages or any file host.

## Notes

- Theme follows the OS setting on first visit, then remembers the toggle choice in `localStorage`.
- Motion respects `prefers-reduced-motion`.
- Open Graph image, favicon, sitemap and robots.txt are generated at build time.
- No analytics, no cookies, no third-party scripts.
