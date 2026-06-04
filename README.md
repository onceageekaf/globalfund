# Market-Shaping Readiness Command Centre

A manufacturability-first portfolio demo for NextGen Market Shaping — React, Tailwind CSS, Webpack, and Express.

## Requirements

- Node.js 18+ (see `.nvmrc`)

## Quick start

```bash
npm install
npm run dev          # Development: http://localhost:3000
```

## Production

```bash
npm run build        # Output → dist/
npm start            # Serves dist/ with security headers & compression
```

Or build and start in one step:

```bash
npm run preview
```

### Health check

```bash
curl http://localhost:3000/health
# {"status":"ok","env":"production"}
```

## Vercel

The app deploys as a **static SPA** from `dist/` (see `vercel.json`). Vercel runs `npm run build` automatically; do not set the output directory to `public`.

```bash
# Optional: deploy from CLI
npx vercel
```

## Docker

```bash
docker build -t market-shaping-cc .
docker run -p 3000:3000 market-shaping-cc
```

## Environment variables

| Variable   | Default     | Description        |
| ---------- | ----------- | ------------------ |
| `PORT`     | `3000`      | HTTP port          |
| `HOST`     | `0.0.0.0`   | Bind address       |
| `NODE_ENV` | —           | Set to `production` for `npm start` |

Copy `.env.example` to `.env` if your host injects env files.

## Project structure

```
client/src/          React UI, data, utilities
client/public/       HTML template
server/
  createApp.js       Express app (dev webpack / prod static)
  index.js           Server entry
scripts/ensure-build.js
dist/                Production build (generated)
```

The original standalone demo is kept as `market-shaping-readiness-command-centre.html` for reference.

## Deployment notes

- Run `npm run build` before `npm start` (enforced by `prestart`).
- Hashed assets under `dist/assets/` are cached for one year; `index.html` is not cached.
- Helmet CSP allows embedding [cephla.com](https://www.cephla.com/) in the vendor preview modal.
- Bind `0.0.0.0` by default so containers and PaaS hosts work without extra config.

## Scripts

| Script      | Purpose                              |
| ----------- | ------------------------------------ |
| `npm run dev`     | Webpack HMR + Express dev server |
| `npm run build`   | Minified production bundle       |
| `npm start`       | Production static server         |
| `npm run preview` | Build then start                 |
