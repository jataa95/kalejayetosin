# Tosin Kalejaye — portfolio

Portfolio site for Tosin Kalejaye (b. 1992), Nigerian painter and textile artist.

Built with Next.js 16 (App Router), as a single static page.

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build && npm start
```

Deploys to Vercel with no extra configuration.

## Content

- **Artworks** are in `lib/works.ts`: title, year, medium, size, category, note and image views.
  To add a work, put its images in `assets/works/`, import them at the top of `lib/works.ts`, and add an entry to `works`.
- **Images** in `assets/works/` are imported statically. Next.js serves them resized with blur placeholders.
- **Studio video** is `public/studio.mp4`, with the poster image `public/studio-poster.jpg`.
- **Page copy** (hero, about, studio, exhibitions, contact) is in `app/page.tsx`. Styles are in `app/globals.css`.
