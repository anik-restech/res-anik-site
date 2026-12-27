// Reads blog posts from content/posts/*.md at build time.
// Each file starts with a JSON block between two lines of three dashes, then the post in Markdown.
// Set "draft": true to keep a post off the live site.
import fs from 'node:fs';
import path from 'node:path';
import { markdownToHtml } from './markdown';

const DIR = path.join(process.cwd(), 'content', 'posts');

function parse(file) {
  const raw = fs.readFileSync(path.join(DIR, file), 'utf8');
  const m = raw.match(/^---\s*\n([\s\S]*?)\n---\s*\n([\s\S]*)$/);
  if (!m) throw new Error(`Post ${file} is missing its --- header block`);
  const meta = JSON.parse(m[1]);
  const body = m[2];
  const words = body.split(/\s+/).filter(Boolean).length;
  return {
    ...meta,
    slug: meta.slug || file.replace(/\.md$/, ''),
    html: markdownToHtml(body),
    readingMinutes: Math.max(1, Math.round(words / 220)),
    faq: meta.faq || [],
    sources: meta.sources || [],
  };
}

export function getAllPosts({ includeDrafts = false } = {}) {
  if (!fs.existsSync(DIR)) return [];
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith('.md') && f.toLowerCase() !== 'readme.md')
    .map(parse)
    .filter((p) => includeDrafts || !p.draft)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPost(slug) {
  return getAllPosts().find((p) => p.slug === slug);
}

export const formatDate = (iso) =>
  new Date(iso + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
