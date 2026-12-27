import { site, links } from '../lib/site';

export default function Footer() {
  return (
    <footer className="footer">
      <p className="footer-links">
        {links.filter((l) => l.visible).map((l) => (
          <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer me">{l.label}</a>
        ))}
        <a href="/feed.xml">RSS</a>
      </p>
      <p>© {new Date().getFullYear()} {site.name}. Views are my own.</p>
    </footer>
  );
}
