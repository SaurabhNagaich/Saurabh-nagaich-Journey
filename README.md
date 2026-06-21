# The Authorization Cut — Saurabh Nagaich

A cinematic, fully autoplaying "life journey" portfolio. It plays like a short
film: ten scenes run end‑to‑end on their own timer, each pairing a Three.js
3D environment with a documentary‑style lower‑third caption pulled from
Saurabh's real résumé data. You can pause, scrub, skip forward/back, or
restart — but nothing requires scrolling or clicking to advance.

## Stack

React 18 · Vite · Tailwind CSS · Framer Motion (all 2D caption/UI animation)
· Three.js via @react-three/fiber + @react-three/drei (the 3D scenes) · GSAP
(drives the trophy's entrance and idle rotation in the Achievements scene —
a classic GSAP‑animating‑Three.js‑object pattern).

## Run it locally

```bash
npm install
npm run dev
```

Then open the printed local URL. Click **"▶ Begin the film"** to start
(autoplay needs that first click — browsers require a user gesture before
they'll let audio/heavy WebGL content start moving on its own).

## Build & deploy to GitHub Pages

```bash
npm run build      # outputs to dist/
npm run deploy      # publishes dist/ to the gh-pages branch, via the gh-pages package
```

`vite.config.js` uses `base: './'` (relative paths), so the build also works
if you just drag the `dist/` folder onto any static host, or open
`dist/index.html` directly.

## How the film is structured

- **`src/director/DirectorContext.jsx`** — the timeline engine. It owns which
  scene is active, how far into that scene we are (0–1 "scene progress"),
  play/pause state, and exposes `next` / `prev` / `restart` / `seekToOverall`.
  It's a plain `requestAnimationFrame` loop — no scroll listeners anywhere.
- **`src/data/profile.js`** — every fact shown anywhere in the film
  (education, roles, projects, achievements, skills, goals) plus the
  `SCENES` manifest that gives each phase its on-screen duration in ms.
  This is the only file you need to edit to update content.
- **`src/scenes/<name>/<Name>3D.jsx`** — the Three.js content for that scene,
  built from small reusable primitives in `src/components/world/` (a generic
  particle field, glow towers, office buildings, a trophy, an abstract
  "Beacon" figure standing in for the protagonist, etc).
- **`src/scenes/<name>/<Name>2D.jsx`** — the caption/data overlay for that
  scene, built from `src/components/overlay/` primitives (`CaptionCard`,
  `DataChip`, the achievement title card, etc).
- **`src/App.jsx`** — mounts a single persistent `<Canvas>` (swapping 3D
  content per scene without remounting the WebGL context) plus the 2D
  overlay, the letterbox bars, the film-grain layer, the scene-change
  "slate" flash, and the bottom transport (scrubber + play/pause/skip).

## Design notes

- **No literal character or building photos were used.** No usable profile
  photo was supplied, so the protagonist is represented consistently as an
  abstract glowing figure (`Beacon.jsx`) rather than a fabricated likeness.
  Buildings, towers, and stages are deliberately stylized geometric set
  pieces, not attempts at photoreal renders.
- **No compensation or personal/marital data appears anywhere** in this
  public site — only résumé/LinkedIn professional content was used.
- The visual language is "cinema," not "generic tech portfolio": letterboxed
  frame, a timecode/film‑strip scrubber instead of a plain progress bar, and
  a scene‑slate flash as the one signature transition.

## Known limitation — please verify the build

This project was hand-written in an environment without network access, so
`npm install` / `npm run build` could **not** be run here to confirm it
compiles cleanly. Every file passed a JSX/syntax check and an import‑path
resolution check, and the React Three Fiber / drei / Framer Motion / GSAP
APIs used are all stable, well‑documented APIs — but please run
`npm install && npm run dev` yourself as the first real check, and treat any
console errors as the next thing to fix rather than expecting a guaranteed
zero‑bug build.

## Performance note

Ten Three.js scenes is a lot for low-end phones. If it chugs on a particular
device, the easiest first lever is lowering `count` in the various
`ParticleField` calls inside each `*3D.jsx` file.
