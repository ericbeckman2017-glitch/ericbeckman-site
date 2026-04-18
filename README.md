# Personal Site

A fast, static personal website with a file-based content system. Drop a markdown file in `/content`, commit, and it's live.

Built with Next.js 14 (App Router), Tailwind CSS, and gray-matter + remark for markdown parsing. Deployed on Vercel.

---

## Quick start (local)

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Deploy to Vercel

1. Push this repo to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Accept the defaults — Vercel auto-detects Next.js. No env vars needed.
4. Click **Deploy**. You'll have a live URL in under 60 seconds.
5. (Optional) Add a custom domain in the Vercel dashboard.

Every push to the `main` branch triggers a redeploy. PRs get preview URLs automatically.

---

## Publishing workflow

The whole site is driven by markdown files in `/content`. To publish new content:

1. Create a file in the right folder:
   - `/content/blog/my-post.md`
   - `/content/podcasts/my-episode.md`
   - `/content/playbooks/my-playbook.md`
2. Add frontmatter at the top (see below).
3. Write the body in markdown.
4. `git commit` + `git push`.
5. Vercel deploys automatically. Your post is live.

The filename becomes the URL slug. `my-post.md` → `/blog/my-post`.

### Frontmatter format

```md
---
title: "My Post Title"
date: "2026-04-18"
type: "blog"           # blog | podcasts | playbooks
tags: ["operations", "sales"]
summary: "One-line description used on index pages and for SEO."
---

Body content in markdown starts here. You can use ## headings,
**bold**, *italic*, [links](https://example.com), lists, code blocks,
blockquotes, tables — any GFM.
```

### Playbook-specific fields

```md
status: "available"    # available | draft | coming-soon
category: "Operations"
```

### Podcast-specific fields

```md
duration: "42 min"
audioUrl: "https://cdn.example.com/episode-01.mp3"   # optional audio player
```

---

## Project structure

```
/app
  /blog/[slug]        — dynamic blog post routes
  /blog               — blog index
  /podcasts/[slug]
  /podcasts
  /playbooks/[slug]
  /playbooks
  /about              — static about page
  /connect            — contact / booking page
  page.tsx            — homepage (long-scroll, all sections)
  layout.tsx          — root layout with nav + footer
  globals.css         — editorial typography + design tokens

/components
  Nav.tsx             — sticky nav, mobile hamburger
  Footer.tsx
  ContentCard.tsx     — shared index row
  ArticleLayout.tsx   — shared post/episode/playbook detail layout

/content
  /blog               — .md files become /blog/[slug] pages
  /podcasts
  /playbooks
  /updates            — (reserved for future)

/lib
  content.ts          — reads markdown, parses frontmatter, renders HTML
```

---

## Editing the homepage

The homepage (`app/page.tsx`) has the hero, proof bar, "how I think", work, playbooks preview, routines, writing preview, and CTA. To update copy, edit the arrays at the top of that file:

- `PROOF_STATS` — the five credibility numbers
- `INSIGHTS` — "how I think" statements
- `WORK` — work/project cards
- `PLAYBOOKS` — playbook teasers (make sure `slug` matches a file in `/content/playbooks`)
- `ROUTINE` — daily time blocks
- `PRINCIPLES` — operating principles

---

## Design tokens

Colors and fonts live in `tailwind.config.js` and are referenced everywhere via semantic names:

- `paper` (#f6f5f1) — background
- `ink` (#1a1a1a) — primary text
- `muted` (#6b6b68) — secondary text
- `hairline` (#d9d7d1) — borders and dividers
- `accent` (#b94a2e) — single accent color, used sparingly

Typography:
- **Display/headings** — Newsreader (serif, editorial)
- **Body** — DM Sans
- **Eyebrows, metadata, code** — JetBrains Mono

To change the accent color or swap fonts, edit `tailwind.config.js` and the Google Fonts import at the top of `app/globals.css`.

---

## Scripts

```bash
npm run dev      # local dev server on :3000
npm run build    # production build
npm run start    # serve the production build
npm run lint     # next lint
```

---

## Contact info placeholders

Before going live, swap these placeholders for your real links:

- `app/connect/page.tsx` — Cal.com URL, email address, LinkedIn, X
- `components/Footer.tsx` — email address, LinkedIn URL
- `app/layout.tsx` — site title, description, OG metadata

Search for `example.com`, `your-handle`, and `hello@` to find them all.
