# Madhav Semwal — Portfolio

Developer portfolio built with Next.js 16, React 19, TypeScript, Tailwind CSS v4, and [`vinext`](https://github.com/cloudflare/vinext) for deployment on **Cloudflare Workers**.

**Live:** [madhav.madhavsemwal9.workers.dev](https://madhav.madhavsemwal9.workers.dev)

## Features

- **Config-driven identity:** Personal details, links, handles, and bios live in [`portfolio.config.ts`](portfolio.config.ts).
- **Typed content data:** Experience, projects, skills, and education live in [`src/data/`](src/data).
- **Live GitHub activity graph:** Powered by `/api/github` (uses `GITHUB_TOKEN` when configured).
- **⌘K Command Palette**, light/dark theme toggle, interactive career timeline (`/experience`), project detail pages (`/projects/[slug]`), and a contact form (`/contact`).
- **Cloudflare Workers ready:** Uses `vinext` + `workers-cache` with observability logs and traces enabled in [`cloudflare.config.ts`](cloudflare.config.ts).

## Quick Start

```bash
npm install
npm run dev:vinext   # http://localhost:3001 (vinext / Vite)
# or
npm run dev          # http://localhost:3000 (Next.js)
```

For the live GitHub contribution heatmap, add a token to `.env.local` (never commit it):

```env
GITHUB_TOKEN=github_pat_...
```

## Replacing Project Screenshots

Place screenshots in `public/project-image/` using a **1.6 aspect ratio (`1280×800`)** so the card frame does not crop them:

| Project | File |
|---|---|
| AuthSphere | `public/project-image/authsphere.png` |
| AICOMM | `public/project-image/aicomm.png` |
| Syncra | `public/project-image/syncra.png` |
| MyGit | `public/project-image/mygit.png` |
| Go File Organizer | `public/project-image/go-file-organizer.png` |
| RepoSensei | `public/project-image/reposensei.png` |

## Scripts

| Command | Description |
|---|---|
| `npm run dev:vinext` | Start `vinext` dev server (port 3001) |
| `npm run build:vinext` | Build Cloudflare Workers production bundle |
| `npm run start:vinext` | Preview the built Worker locally |
| `npm run deploy:vinext` | Deploy to Cloudflare Workers |
| `npm run dev` | Start standard Next.js dev server |
| `npm run build` | Standard Next.js production build |
| `npm run typecheck` | Run `tsc --noEmit` |
| `npm run lint` | Run ESLint |

## Deploying to Cloudflare Workers

- **CLI (requires Node.js `>=22.19.0`):**
  ```bash
  npx cf auth login
  npm run deploy:vinext
  ```
- **Cloudflare Workers Builds (Git):**
  - Build command: `npm run build:vinext`
  - Deploy command: `npm run deploy:vinext`
  - Add `GITHUB_TOKEN` under **Settings → Variables and Secrets** for the live GitHub activity graph.

## Credits & License

Layout & architecture adapted from [Paras-ydv/portfolio](https://github.com/Paras-ydv/portfolio) (MIT — see [LICENSE](LICENSE)). All personal content, projects, experience, and resume belong to Madhav Semwal.
