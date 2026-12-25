# ASCENRUNE — newsletter site

Vite + React 18 + TypeScript. One static page: the Prototype v0.1.0 Developer's Diary, laid out as a newsletter.

## Local development

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into ./dist
```

## Deploy to Render

1. Push this folder to GitHub (commit `package-lock.json`).
2. Render → **New → Blueprint**, pick the repo. It reads `render.yaml`.
   Manual alternative: **New → Static Site**, Build Command `npm ci && npm run build`, Publish Directory `dist`.

## Editing the issue

- All text lives in `src/devlog.ts` (intro, the 10 entries, sign-off). `**bold**` renders as an inverted highlight.
- To publish a new issue, replace the content of `INTRO`, `ENTRIES` and `OUTRO`.
- Russian text: `src/devlog.ru.ts`; interface labels: `src/i18n.ts`; artwork and captions: `src/Art.tsx`.
- Wordmark: `public/logo-wordmark.png`. The spider: `src/Spider.tsx`.
- Links to itch.io, X and Bluesky: top of `src/devlog.ts`.
