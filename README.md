# Pistora

The website at **pistora.se**: a static front page with a **PI hub** that links
to the apps on my home server. The server itself (a Raspberry Pi) lives in a
separate repo, `pistora-homelab`.

See [CLAUDE.md](CLAUDE.md) for the current status and [DECISIONS.md](DECISIONS.md)
for the history.

## Getting started

Needs Node.js 22+.

```bash
npm install
npm run dev      # http://localhost:3000
```

| Command | Does |
|---|---|
| `npm run dev` | Dev server |
| `npm run build` | Static build to `apps/web/out/` |
| `npm run lint` | Lint |
| `npm run typecheck` | Type-check |

## Deployment

A push to `main` builds the site and uploads it to pistora.se
([details](infra/ci-cd.md)).
