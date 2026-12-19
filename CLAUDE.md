# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

# Pistora – Project Overview & Status

> This document is the living source of truth for the project. Update it
> whenever we make a decision or wrap up a phase, so work can be picked back
> up at any time without losing context. Full decision history lives in
> [DECISIONS.md](DECISIONS.md); ops/DNS notes in `infra/`.

## What lives where

- **`pistora.se`** (this repo, `apps/web`): public static pages. The front page
  has two buttons: the **PI hub** (`/hub`), which links to the apps on the
  Raspberry Pi, and **Links** (`/links`), which links to other sites.
  No login, no API, no data.
- **The Raspberry Pi apps** (`photos.`, `status.`, `adblock.`, `led.`,
  `docker.`, `files.`, `auth.pistora.se`): the separate repo **`pistora-homelab`**,
  with its own DECISIONS.md. Login for them is Authelia at `auth.pistora.se`.
- **`joel.pistora.se`**: Joel's personal site, `site/joel/` in this repo, on
  Cloudflare Workers.

The earlier storage product (file browser, accounts, sharing, Fastify API at
`api.pistora.se`) was removed on 2026-12-19; see DECISIONS.md. It is still in
the git history (last in commit `8534a04`).

## Commands

Run from the repo root (npm workspaces).

| Task | Command |
|---|---|
| Dev server (`localhost:3000`) | `npm run dev` |
| Production build (static, to `apps/web/out/`) | `npm run build` |
| Lint | `npm run lint` |
| Type-check | `npm run typecheck` |
| Install / refresh deps | `npm install` |

## Codebase structure

- **`apps/web`**: Next.js 15 App Router (React 19, TS, Tailwind v4), exported as
  a static site (`output: "export"`, `trailingSlash: true`).
  - `src/app/page.tsx`: front page (PI hub and Links buttons, footer).
  - `src/app/hub/page.tsx`: the PI hub. **To add or change an app button, edit
    the `apps` list there.**
  - `src/app/links/page.tsx`: links to other sites (the `links` list there).
  - `src/app/layout.tsx`: fonts (Big Shoulders for uppercase headings, JetBrains
    Mono for everything else), theme colour, `HomeButton` (top-left house icon,
    hidden on `/`).
  - `src/app/styles/globals.css`: Tailwind v4 and the "Fog & Steel" colour
    tokens, light and dark. Headings get their font, weight 400 and uppercase
    from a base rule, so don't put `font-semibold` on them. See DECISIONS.md →
    "Visual identity".
  - `public/web.config`: IIS settings shipped with every build: HTTPS redirect,
    redirects from the old file app's addresses, 404 page, MIME types.
- **`site/`**: hand-written static pages, not part of the npm build.
  `site/joel/` = `joel.pistora.se` (+ `wrangler.jsonc`).
- **`infra/`**: ops notes: `ci-cd.md`, DNS inventory and the Cloudflare migration.

## Hosting and deploy

- Website and email are at **Hostek** (Windows/IIS `91.189.42.160`); DNS is at
  Cloudflare. The root domain stays at Hostek so the front page works when the
  Pi is down.
- **A push to `main` deploys to the live site** (`.github/workflows/ci-deploy.yml`):
  typecheck, lint, build, then FTPS upload of `apps/web/out/` and a check that
  pistora.se answers. PRs only run the checks. Manual run: Actions → CI / Deploy
  → Run workflow (`dry_run` is on by default).
- The upload never deletes anything on the server, so pages removed here stay in
  `wwwroot/` until removed by hand.
- Next.js `15.5.25`: `npm audit` shows items that only a major bump to Next 16
  clears; do it deliberately (`next lint` is also removed there).

## joel.pistora.se

- [x] **Phase 6 v1 – joel.pistora.se placeholder: live.** Joel's personal
      site, on its own subdomain, separate from the storage product. v1 scope
      deliberately minimal — a placeholder page (`site/joel/index.html`):
      photo, name, mailto + LinkedIn/Instagram/Spotify links, no
      framework/build step, hosted on **Cloudflare Workers (static assets)**
      (not Hostek, and not Cloudflare Pages — Cloudflare moved Pages to
      maintenance mode during 2026, all new investment goes to Workers, so
      this was set up on Workers from the start to avoid a future migration;
      `site/joel/wrangler.jsonc` is the minimal, no-npm-deps config), with a
      visual identity of its own distinct from "Fog & Steel". Confirmed live
      2026-09-15: Worker connected to the repo (Git-connected, root
      `site/joel`, auto-deploys on push), custom domain `joel.pistora.se`
      resolving and serving over HTTPS, all four links verified. Page redesigned
      same day to a full-bleed photo hero (name + links overlaid at the bottom
      over a dark gradient scrim), then again to art-directed responsive
      photos — separate landscape (`cats-landscape.jpg`, ≥700px viewports) and
      portrait (`cats-portrait.jpg`, narrower) crops swapped via a
      `background-image` media query, both hotlinked from Cloudflare R2
      (`assets.joel.pistora.se`), not committed to git; the earlier small
      cropped `site/joel/photo.jpg` was deleted.
      **Caution:** the very first upload to that R2 bucket was the raw
      iPhone original, GPS EXIF intact, briefly public before being replaced —
      **any future photo swap must strip EXIF/GPS before upload**, the R2
      object itself is the last line of defense, there's no server-side
      stripping in front of it. **Remaining (not blocking, future work):** the
      full portfolio (About, Projects, Work experience) — not started, no
      content/design decided.

## Background on the developer (relevant to how we work together)

- ~1 year of fullstack experience (frontend + backend)
- Some prior experience self-hosting a server (self-rated 3/5)
- Wants hands-on practice with Claude Code
