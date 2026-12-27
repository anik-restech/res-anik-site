import { site, nav } from '../lib/site';

export default function Header() {
  return (
    <header className="topbar">
      <a className="brand" href="/">{site.brand}</a>
      <nav aria-label="Primary">
        {nav.filter((n) => n.href !== '/').map((n) => (
          <a key={n.href} href={n.href}>{n.label}</a>
        ))}
      </nav>
    </header>
  );
}
