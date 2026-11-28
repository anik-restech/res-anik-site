// Single source of truth for the site. Edit here, not in the components.
// Set SITE_URL once the domain is live (used for sharing previews and search).
export const SITE_URL = 'https://res-anik.com';

export const site = {
  name: 'Rubayat E Shams Anik',
  brand: 'RES Anik',
  headline: 'Policy Analyst | Trade, Climate, SDGs and AI Governance | I also build AI tools on the side as a hobby',
  tagline: 'From policy analysis to working tool: I explain it, then I build it.',
  location: 'Dhaka, Bangladesh',
  email: 'anik.rubayat@gmail.com',
  whatsapp: { display: '+61 493 284 106', href: 'https://wa.me/61493284106' },
  photo: '/images/res-anik.jpg',
};

// visible: false hides a link until that channel has content.
export const links = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/res-anik/', note: 'Posts and updates', visible: true },
  { label: 'Substack', href: 'https://substack.com/@resanik', note: 'Longer essays', visible: true },
  { label: 'YouTube', href: 'http://www.youtube.com/@res_anik', note: 'Videos', visible: true },
  { label: 'X', href: 'https://x.com/RES_Anik', note: 'Short takes', visible: true },
  { label: 'Threads', href: 'https://www.threads.com/@res_anik', note: 'Short takes', visible: true },
  { label: 'GitHub', href: 'https://github.com/anik-restech', note: 'Code and tools', visible: true },
  { label: 'Instagram', href: 'https://www.instagram.com/res_anik/', note: 'Highlights', visible: false },
  { label: 'TikTok', href: 'https://www.tiktok.com/@res_anik', note: 'Highlights', visible: false },
];

export const focus = [
  {
    title: 'Trade and policy',
    text: 'Trade facilitation, trade agreements and the policy reforms that make rules work in practice.',
  },
  {
    title: 'Climate and the SDGs',
    text: 'Policy research on climate finance, energy transition and the Sustainable Development Goals.',
  },
  {
    title: 'AI governance and tools',
    text: 'How AI should be governed, and small working tools that show what it can do.',
  },
];

export const proof = [
  { big: '6+', small: 'years in policy, trade and research' },
  { big: 'G20 / G7', small: 'policy briefs and conferences since 2022' },
  { big: '10M+', small: 'viewers reached by a WHO-backed awareness campaign' },
  { big: '40+', small: 'institutions in the UN SDSN Bangladesh network I coordinated' },
];
