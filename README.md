# Tickmind AI (rebuild)

A static rebuild of the Tickmind AI signals app: Signals (home), Analyze, News, History, Profile and Settings, built with Next.js (App Router) and Tailwind CSS.

## Build

```
pnpm install
pnpm build
```

This writes static files to `out/` — `out/index.html` for the home page and `out/<route>/index.html` for each other page (`/analyze`, `/news`, `/history`, `/profile`, `/settings`).

## Serve

Serve the `out/` folder with any static web server, for example:

```
pnpm dlx serve out
```

Opening `out/index.html` directly from disk will not work correctly (the app needs to be served over HTTP), so always use a static server.
