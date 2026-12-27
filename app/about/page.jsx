import { site, focus, links, SITE_URL } from '../../lib/site';
import { person, website } from '../../lib/schema';
import JsonLd from '../../components/JsonLd';

export const metadata = {
  title: 'About Rubayat E Shams Anik',
  description:
    'Rubayat E Shams Anik (RES Anik) is a trade and policy analyst with 6+ years in trade facilitation, policy research and AI governance.',
  alternates: { canonical: '/about/' },
};

export default function About() {
  const profile = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: SITE_URL + '/about/',
    name: 'About ' + site.name,
    mainEntity: person,
    isPartOf: website,
    dateModified: '2026-12-27',
  };
  return (
    <article className="page">
      <JsonLd data={profile} />
      <h1>About Rubayat E Shams Anik</h1>
      <p className="answer">{site.entityLine} He is based in Dhaka, Bangladesh, and writes here about how trade rules work in practice and how AI can help, or get in the way.</p>

      <div className="prose">
        <h2>What I do</h2>
        <p>
          I'm a policy analyst with more than six years of experience across trade, climate, the SDGs and AI
          governance. I currently serve as Senior Portfolio Manager, Trade Facilitation at TRACE Consulting.
        </p>
        <p>
          Earlier work includes G20 and G7 policy briefs and international conferences with IPAG, coordinating the UN
          SDSN national network in Bangladesh, and a WHO-backed antibiotic-awareness campaign that reached more than ten
          million viewers.
        </p>
        <p>
          Alongside policy work, I build AI tools, including Auna AI, an AI voice receptionist for businesses. I write
          and post about what I learn on the way.
        </p>

        <h2>Topics I cover</h2>
        <ul>
          {focus.map((f) => <li key={f.title}><strong>{f.title}:</strong> {f.text}</li>)}
        </ul>

        <h2>Where to find me</h2>
        <ul>
          {links.filter((l) => l.visible).map((l) => (
            <li key={l.label}><a href={l.href} target="_blank" rel="noopener noreferrer me">{l.label}</a>: {l.note}</li>
          ))}
        </ul>

        <h2>Get in touch</h2>
        <p>For speaking, collaboration, research or AI tools, email <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
        <p className="muted">Views on this site are my own and not those of any employer or client.</p>
      </div>
    </article>
  );
}
