// The public navigation and sitemap list only the canonical pages.
const base = import.meta.env.BASE_URL;

export const sitePages = [
  { label: 'Home', href: base },
  { label: 'Services', href: `${base}services/` },
  { label: 'Our Work', href: `${base}our-work/` },
  { label: 'Contact Us', href: `${base}contact/` },
];
