import { SITE_URL } from '../lib/site';

export const dynamic = 'force-static';

// Search engines and AI assistants are all welcome to read the site, so it can be found and cited.
export default function robots() {
  return {
    rules: [{ userAgent: '*', allow: '/' }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
