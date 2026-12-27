import { getAllPosts } from '../lib/posts';
import { SITE_URL } from '../lib/site';

export const dynamic = 'force-static';

export default function sitemap() {
  const posts = getAllPosts();
  const latest = posts[0]?.updated || posts[0]?.date || '2026-12-27';
  return [
    { url: `${SITE_URL}/`, lastModified: latest, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE_URL}/about/`, lastModified: '2026-12-27', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_URL}/blog/`, lastModified: latest, changeFrequency: 'weekly', priority: 0.9 },
    ...posts.map((p) => ({ url: `${SITE_URL}/blog/${p.slug}/`, lastModified: p.updated || p.date, changeFrequency: 'monthly', priority: 0.7 })),
  ];
}
