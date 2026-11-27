import './globals.css';
import { site, SITE_URL } from '../lib/site';

const title = `${site.brand} | Policy Analyst: Trade, Climate, SDGs and AI Governance`;
const description = site.tagline + ' Trade, climate, SDGs and AI governance, from Dhaka.';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  alternates: { canonical: '/' },
  openGraph: { title, description, url: SITE_URL, siteName: site.brand, type: 'website', images: ['/images/res-anik.jpg'] },
  twitter: { card: 'summary', title, description, images: ['/images/res-anik.jpg'] },
};

export const viewport = { width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
