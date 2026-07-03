# Buxmate Help Centre

User documentation for [Buxmate](https://app.buxmate.com), built with [Fumadocs](https://fumadocs.dev).

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm run start
```

## Content

Docs live in `content/docs/` as MDX files. Navigation is controlled by `meta.json` in each folder.

| Section | Audience |
|---------|----------|
| Getting started | New organisers |
| Concepts | How Buxmate works |
| Organisers | Full feature guides |
| Guests | Invite link + guest hub |
| Support | FAQ, troubleshooting |

### Social preview image

Add a 1200×630 PNG at `public/og/og-image.png` for Open Graph and Twitter cards. Suggested copy: **Buxmate Help** with a short tagline (e.g. “Guides for organisers and guests”). The marketing site OG image lives in **buxmate-site**, not here.

## Deploy

Deploy to Vercel like the main app. Set `NEXT_PUBLIC_SITE_URL` to your help centre domain (e.g. `https://help.buxmate.com`).
