import './globals.css';
import { site, SITE_URL } from '../lib/site';
import Header from '../components/Header';
import Footer from '../components/Footer';

const title = `${site.name} (${site.brand}) | Trade, Policy and AI`;
const description =
  'Trade facilitation, policy reform and AI governance, explained in plain English, plus the tools I build. ' + site.tagline;

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: `%s | ${site.brand}` },
  description,
  alternates: { canonical: '/', types: { 'application/rss+xml': '/feed.xml' } },
  openGraph: { title, description, url: SITE_URL, siteName: site.brand, type: 'website', locale: 'en_GB', images: ['/images/res-anik.jpg'] },
  twitter: { card: 'summary_large_image', site: '@RES_Anik', creator: '@RES_Anik', title, description, images: ['/images/res-anik.jpg'] },
  authors: [{ name: site.name, url: SITE_URL }],
};

export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#0F2A44' };

export default function RootLayout({ children }) {
  return (
    <html lang="en-GB">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Manrope:wght@700;800&display=swap"
        />
      </head>
      <body>
        <div className="wrap">
          <a className="skip" href="#content">Skip to content</a>
          <Header />
          <main id="content">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
