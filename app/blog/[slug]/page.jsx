import { notFound } from 'next/navigation';
import { getAllPosts, getPost, formatDate } from '../../../lib/posts';
import { site, series, SITE_URL } from '../../../lib/site';
import { person, personId } from '../../../lib/schema';
import JsonLd from '../../../components/JsonLd';

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const url = `/blog/${post.slug}/`;
  const image = post.image || site.photo;
  return {
    title: post.seoTitle || post.title,
    description: post.description,
    alternates: { canonical: url },
    keywords: post.keywords,
    openGraph: {
      type: 'article', url, title: post.title, description: post.description,
      publishedTime: post.date, modifiedTime: post.updated || post.date, authors: [site.name], images: [image],
    },
    twitter: { card: 'summary_large_image', title: post.title, description: post.description, images: [image] },
  };
}

export default async function PostPage({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const url = `${SITE_URL}/blog/${post.slug}/`;
  const graph = [
    {
      '@type': 'BlogPosting',
      '@id': url + '#post',
      headline: post.title,
      description: post.description,
      datePublished: post.date,
      dateModified: post.updated || post.date,
      author: { '@id': personId },
      publisher: { '@id': personId },
      mainEntityOfPage: url,
      image: SITE_URL + (post.image || site.photo),
      inLanguage: 'en-GB',
      keywords: (post.keywords || []).join(', '),
      about: post.about || undefined,
    },
    person,
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL + '/' },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: SITE_URL + '/blog/' },
        { '@type': 'ListItem', position: 3, name: post.title, item: url },
      ],
    },
  ];
  if (post.faq.length) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: post.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    });
  }
  const related = getAllPosts().filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <article className="page post">
      <JsonLd data={{ '@context': 'https://schema.org', '@graph': graph }} />
      <nav className="crumbs" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/blog/">Blog</a></nav>
      <p className="meta">
        {post.series && <span className="series">{series[post.series] || post.series}</span>}
        <time dateTime={post.date}>{formatDate(post.date)}</time>
        <span>{post.readingMinutes} min read</span>
      </p>
      <h1>{post.title}</h1>

      {post.answer && (
        <aside className="answer" aria-label="Short answer">
          <p className="answer-label">Short answer</p>
          <p>{post.answer}</p>
        </aside>
      )}

      <div className="prose" dangerouslySetInnerHTML={{ __html: post.html }} />

      {post.faq.length > 0 && (
        <section className="faq">
          <h2>Frequently asked questions</h2>
          {post.faq.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </section>
      )}

      {post.sources.length > 0 && (
        <section className="sources">
          <h2>Sources</h2>
          <ol>
            {post.sources.map((s) => (
              <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.title}</a>{s.note ? `, ${s.note}` : ''}</li>
            ))}
          </ol>
        </section>
      )}

      <aside className="author">
        <img src={site.photo} alt={`Portrait of ${site.name}`} width="72" height="72" />
        <div>
          <p className="author-name"><a href="/about/">{site.name}</a></p>
          <p>{site.entityLine}</p>
        </div>
      </aside>

      {related.length > 0 && (
        <section className="related">
          <h2>Read next</h2>
          <ul>{related.map((p) => <li key={p.slug}><a href={`/blog/${p.slug}/`}>{p.title}</a></li>)}</ul>
        </section>
      )}
    </article>
  );
}
