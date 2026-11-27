# res-anik-site

Personal website for RES Anik (Rubayat E Shams Anik). Next.js (React), exported as a static site, English only for now.

## Edit content
All text, links and contact details live in `lib/site.js`. Set `visible: true` on a link when that channel is ready.

## Run locally
```
npm install
npm run dev        # http://localhost:3000
npm run build      # static output in /out
```

## Deploy (Cloudflare Pages)
- Build command: `npm run build`
- Build output directory: `out`
- Node version: 22 (set `NODE_VERSION=22`)
