import { getAllPosts } from '../../lib/posts';
import { site, SITE_URL } from '../../lib/site';
import { personId } from '../../lib/schema';
import PostCard from '../../components/PostCard';
import JsonLd from '../../components/JsonLd';

export const metadata = {
  title: 'Blog: trade facilitation, policy and AI explained',
  description:
    'Plain-English guides to trade facilitation, customs, single windows and AI governance by Rubayat E Shams Anik (RES Anik).',
  alternates: { canonical: '/blog/' },
};

export default function Blog() {
  const posts = getAllPosts();
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    url: SITE_URL + '/blog/',
    name: `${site.brand} blog`,
    author: { '@id': personId },
    blogPost: posts.map((p) => ({ '@type': 'BlogPosting', headline: p.title, url: `${SITE_URL}/blog/${p.slug}/`, datePublished: p.date })),
  };
  return (
    <section className="page">
      <JsonLd data={data} />
      <h1>Blog</h1>
      <p className="lead">
        Plain-English guides to trade facilitation, customs and AI in policy. Each post starts with a short answer, then
        goes deeper, with sources.
      </p>
      {posts.length === 0 ? <p>New posts are on the way.</p> : (
        <ul className="post-list">{posts.map((p) => <PostCard key={p.slug} post={p} />)}</ul>
      )}
    </section>
  );
}
