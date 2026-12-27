import { site, focus, proof, SITE_URL } from '../lib/site';
import { person, website } from '../lib/schema';
import { getAllPosts } from '../lib/posts';
import JsonLd from '../components/JsonLd';
import PostCard from '../components/PostCard';

export default function Home() {
  const posts = getAllPosts().slice(0, 3);
  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', '@graph': [person, website] }} />

      <section className="hero">
        <img className="portrait" src={site.photo} alt={`Portrait of ${site.name}`} width="300" height="300" />
        <div className="hero-text">
          <p className="eyebrow">{site.location}</p>
          <h1>{site.name}</h1>
          <p className="headline">{site.headline}</p>
          <p className="tagline">{site.tagline}</p>
          <div className="cta-row">
            <a className="btn primary" href="/blog/">Read the blog</a>
            <a className="btn" href="#contact">Get in touch</a>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>What I work on</h2>
        <ul className="focus-list">
          {focus.map((f) => (
            <li key={f.title}>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </li>
          ))}
        </ul>
        <ul className="proof">
          {proof.map((p) => (
            <li key={p.big}>
              <span className="big">{p.big}</span>
              <span className="small">{p.small}</span>
            </li>
          ))}
        </ul>
        <p><a className="text-link" href="/about/">More about me</a></p>
      </section>

      {posts.length > 0 && (
        <section className="section">
          <h2>Latest from the blog</h2>
          <ul className="post-list">
            {posts.map((p) => <PostCard key={p.slug} post={p} />)}
          </ul>
          <p><a className="text-link" href="/blog/">All posts</a></p>
        </section>
      )}

      <section id="build" className="section">
        <h2>What I build</h2>
        <p className="lead">
          Policy work is better when people can use it. I build small AI tools, from voice agents to simple calculators,
          to test ideas in practice.
        </p>
        <div className="card">
          <h3>Auna AI</h3>
          <p>An AI voice receptionist for businesses, starting with real estate. I founded and build it.</p>
        </div>
      </section>

      <section id="contact" className="section">
        <h2>Contact</h2>
        <p className="lead">For speaking, collaboration, research, or AI tools, write to me.</p>
        <div className="cta-row">
          <a className="btn primary" href={`mailto:${site.email}`}>{site.email}</a>
          <a className="btn" href={site.whatsapp.href} target="_blank" rel="noopener noreferrer">WhatsApp</a>
        </div>
      </section>
    </>
  );
}
