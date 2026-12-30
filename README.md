# Muhammad Muzammil Tahir · Online CV

**Live:** [cv-pi-olive.vercel.app](https://cv-pi-olive.vercel.app)

My personal CV and portfolio site: who I am, every project I've built (each with a preview and its own page), my
experience, education, certificates and skills, plus downloadable CV and AI portfolio PDFs.

![Preview](public/og.png)

## What's on it

- **Boot intro** on the first visit and one **particle field** (Three.js) behind the whole page that changes form as you
  scroll: a sphere, a voice orb, a neural network, a galaxy, a medal star and "hi.". Particles part around the cursor,
  ripple on click and drop to lower quality on slow machines. Smooth scrolling (Lenis) and scroll-driven motion (GSAP):
  a pinned horizontal showcase of the AI systems, a statement that lights up word by word, and a timeline that draws
  itself. A holographic photo card with a live Lahore clock. Reduced-motion users get a still version.
- **About:** a short terminal-style summary.
- **Projects:** 46 projects in five groups (AI systems, open source, more engineering, client automation, creative)
  with a filter. Every project has a detail page at `/projects/<slug>` with a gallery (filmstrip, captions and a
  full-screen viewer with keys, swipe and zoom), what it is, what I built, the stack and a link to the code when it's
  public. 30 projects show 3–5 real screenshots each, taken from the running apps.
  Where an app needs a private back end, it was run locally against a demo API with made-up data (fictional businesses,
  example.com addresses), so no client data appears. Projects with no interface (automations, plugins, scripts) use
  illustrations of what they do.
- **Experience, education and certificates:** a timeline, the BSCS gold medal and 15 Coursera certificates.
- **Skills** grouped by purpose, and a **contact** section.

## Stack

Next.js (App Router, static generation) · React · TypeScript · hand-written CSS · Three.js · GSAP · Lenis · Inter and
JetBrains Mono via `next/font`. Deployed on Vercel; every push to `main` redeploys.

## Update the content

Everything is in one file: [`lib/data.ts`](lib/data.ts), which holds the profile, projects, experience, certificates
and skills.

- **Add a project:** add an entry to `projects`. For screenshots, put `1.png … 5.png` and a `captions.json` list in
  `~/.cache/cv-shots/out2/<slug>/` and run `python3 tools/shots.py`; it writes the full, mid and thumbnail images to
  `public/shots/` and the list to `lib/shots.ts`. For an illustration, use `art("slug")`, add the slug and a scene name to `artKinds`, and run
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
components/                     nav, 3D hero field, motion, boot intro, scramble text, typing line, previews, project grid
lib/data.ts                     all content
public/shots, public/previews   real screenshots and illustrations
public/files                    CV and AI portfolio PDFs
tools/previews.py               draws the illustration previews
tools/shots.py                  turns screenshot sets into site images and lib/shots.ts
```

© 2026 Muhammad Muzammil Tahir
