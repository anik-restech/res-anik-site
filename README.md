# res-anik-site

Personal website for RES Anik (Rubayat E Shams Anik). Next.js (React), exported as a static site, English only for now.

## Edit content
All text, links and contact details live in `lib/site.js`. Set `visible: true` on a link when that channel is ready.

## Blog
Posts live in `content/posts/` as Markdown files. See `content/posts/README.md`. Each post page gets its own title, description, canonical link, share tags and structured data (BlogPosting, FAQPage, BreadcrumbList, Person). The build also writes `sitemap.xml`, `robots.txt` and an RSS feed at `/feed.xml`.

## Run locally
```
npm install
npm run dev        # http://localhost:3000
npm run build      # static output in /out
```

## Deploy (Cloudflare Workers, static assets)
Cloudflare now steers new projects to Workers, which serves this static export for free.
- Connect this GitHub repo in the Cloudflare dashboard (Compute > Workers > Create > Import a repository)
- Build command: `npm run build`
- Deploy command: `npx wrangler deploy` (reads `wrangler.jsonc`, which serves the `out` folder)
- Build variable: `NODE_VERSION` = `22`
