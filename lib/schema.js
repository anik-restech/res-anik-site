// Structured data (schema.org) shared by pages, so Google and AI tools can tell who RES is.
import { site, links, SITE_URL } from './site';

export const personId = SITE_URL + '/#person';

export const person = {
  '@type': 'Person',
  '@id': personId,
  name: site.name,
  alternateName: site.brand,
  jobTitle: site.jobTitle,
  description: site.entityLine,
  url: SITE_URL + '/',
  image: SITE_URL + site.photo,
  address: { '@type': 'PostalAddress', addressLocality: 'Dhaka', addressCountry: 'BD' },
  knowsAbout: site.knowsAbout,
  sameAs: links.filter((l) => l.visible).map((l) => l.href),
};

export const website = {
  '@type': 'WebSite',
  '@id': SITE_URL + '/#website',
  url: SITE_URL + '/',
  name: site.brand,
  publisher: { '@id': personId },
  inLanguage: 'en-GB',
};
