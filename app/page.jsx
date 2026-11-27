import { site, links, focus, proof, SITE_URL } from '../lib/site';

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  alternateName: site.brand,
  jobTitle: 'Policy Analyst',
  description: site.headline,
  url: SITE_URL,
  image: SITE_URL + site.photo,
  email: 'mailto:' + site.email,
  address: { '@type': 'PostalAddress', addressLocality: 'Dhaka', addressCountry: 'BD' },
  knowsAbout: ['Trade facilitation', 'Trade policy', 'Climate policy', 'Sustainable Development Goals', 'AI governance'],
  sameAs: links.filter((l) => l.visible).map((l) => l.href),
};

export default function Home() {
  const visibleLinks = links.filter((l) => l.visible);
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />

      <header className="topbar">
        <span className="brand">{site.brand}</span>
        <nav aria-label="Primary">
          <a href="#about">About</a>
          <a href="#build">Build</a>
          <a href="#find-me">Find me</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section className="hero">
        <img className="portrait" src={site.photo} alt={`Portrait of ${site.name}`} width="360" height="360" />
        <div className="hero-text">
          <p className="eyebrow">{site.location}</p>
          <h1>{site.name}</h1>
          <p className="headline">{site.headline}</p>
          <p className="tagline">{site.tagline}</p>
          <div className="cta-row">
            <a className="btn primary" href="#contact">Get in touch</a>
            <a className="btn" href="#find-me">Follow my work</a>
          </div>
        </div>
      </section>

      <section id="about" className="section">
        <h2>About</h2>
        <div className="about-grid">
          <div className="prose">
            <p>
              I'm a policy analyst based in Dhaka with more than six years of experience across trade, climate, the
              SDGs and AI governance. I currently serve as Senior Portfolio Manager, Trade Facilitation at TRACE
              Consulting.
            </p>
            <p>
              Earlier work includes G20 and G7 policy briefs and international conferences with IPAG, coordinating the
              UN SDSN national network in Bangladesh, and a WHO-backed antibiotic-awareness campaign that reached more
              than ten million viewers.
            </p>
            <p>
              Alongside policy work, I build AI tools as a hobby, including Auna AI, an AI voice receptionist for
              businesses. I write and post about what I learn on the way.
            </p>
          </div>
          <ul className="focus-list">
            {focus.map((f) => (
              <li key={f.title}>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </li>
            ))}
          </ul>
        </div>
        <ul className="proof">
          {proof.map((p) => (
            <li key={p.big}>
              <span className="big">{p.big}</span>
              <span className="small">{p.small}</span>
            </li>
          ))}
        </ul>
      </section>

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

      <section id="find-me" className="section">
        <h2>Find me</h2>
        <ul className="link-grid">
          {visibleLinks.map((l) => (
            <li key={l.label}>
              <a href={l.href} target="_blank" rel="noopener noreferrer me">
                <span className="link-label">{l.label}</span>
                <span className="link-note">{l.note}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section id="contact" className="section">
        <h2>Contact</h2>
        <p className="lead">For speaking, collaboration, research, or AI tools, write to me.</p>
        <div className="cta-row">
          <a className="btn primary" href={`mailto:${site.email}`}>{site.email}</a>
          <a className="btn" href={site.whatsapp.href} target="_blank" rel="noopener noreferrer">WhatsApp</a>
        </div>
      </section>

      <footer className="footer">
        <p>© {new Date().getFullYear()} {site.name}. Views are my own.</p>
      </footer>
    </main>
  );
}
