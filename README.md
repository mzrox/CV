# Muhammad Muzammil Tahir · Online CV

**Live:** [cv-pi-olive.vercel.app](https://cv-pi-olive.vercel.app)

My personal CV and portfolio site: who I am, every project I've built (each with a preview and its own page), my
experience, education, certificates and skills, plus downloadable CV and AI portfolio PDFs.

![Preview](public/og.png)

## What's on it

- **Hero:** name, role, a typing line of what I build, a graduation photo with the gold medal, and a live voice-AI waveform.
- **About:** a short terminal-style summary.
- **Projects:** 46 projects in five groups (AI systems, open source, more engineering, client automation, creative)
  with a filter. Every project has a preview and a detail page at `/projects/<slug>`, with what it is, what I built,
  the stack and a link to the code when it's public. Previews are real screenshots where the project runs publicly,
  and illustrations of what the project does where the code or data are private.
- **Experience, education and certificates:** a timeline, the BSCS gold medal and 15 Coursera certificates.
- **Skills** grouped by purpose, and a **contact** section.

## Stack

Next.js (App Router, static generation) · React · TypeScript · hand-written CSS (no UI framework) · Inter and
JetBrains Mono via `next/font`. Deployed on Vercel; every push to `main` redeploys.

## Update the content

Everything is in one file: [`lib/data.ts`](lib/data.ts), which holds the profile, projects, experience, certificates
and skills.

- **Add a project:** add an entry to `projects`. For a screenshot, put a `.webp` in `public/shots/` and use
  `shot("name")`. For an illustration, use `art("slug")`, add the slug and a scene name to `artKinds`, and run
  `python3 tools/previews.py public/previews jobs.json` with a JSON of `{slug: scene}`.
- **New CV or portfolio:** replace the PDFs in `public/files/` (keep the file names).

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static production build
```

## Layout

```
app/page.tsx                    home page (hero, about, projects, experience, skills, contact)
app/projects/[slug]/page.tsx    project detail pages, statically generated
app/globals.css                 the whole visual system
components/                     nav, typing line, scroll reveal, previews, project grid
lib/data.ts                     all content
public/shots, public/previews   real screenshots and illustrations
public/files                    CV and AI portfolio PDFs
tools/previews.py               draws the illustration previews
```

© 2026 Muhammad Muzammil Tahir
