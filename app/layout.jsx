import './globals.css';
import { Inter, Manrope } from 'next/font/google';
import { site, SITE_URL } from '../lib/site';
import Header from '../components/Header';
import Footer from '../components/Footer';

const inter = Inter({ subsets: ['latin'], variable: '--font-body', display: 'swap' });
const manrope = Manrope({ subsets: ['latin'], weight: ['700', '800'], variable: '--font-head', display: 'swap' });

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
    <html lang="en-GB" className={`${inter.variable} ${manrope.variable}`}>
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
