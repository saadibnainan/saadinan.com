import en from '../../content/profile.en.json';
import de from '../../content/profile.de.json';

export type Lang = 'en' | 'de';
export const profiles = { en, de } as const;
export const homePath = (lang: Lang) => (lang === 'en' ? '/' : '/de/');
export const otherLang = (lang: Lang): Lang => (lang === 'en' ? 'de' : 'en');
/** The PDF, rendered from the CV page at build time (scripts/render-pdfs.mjs). */
export const cvPath = (lang: Lang) =>
  lang === 'en' ? '/cv/Mohammad-Saad-Ibna-Inan-CV.pdf' : '/cv/Mohammad-Saad-Ibna-Inan-Lebenslauf.pdf';
export const cvPagePath = (lang: Lang) => `${homePath(lang)}cv/`;
export const casePath = (lang: Lang, slug: string) => `${homePath(lang)}work/${slug}/`;
export const legalPaths = {
  impressum: { en: '/impressum/', de: '/de/impressum/' },
  privacy: { en: '/privacy/', de: '/de/datenschutz/' },
} as const;

/** schema.org Person for the homepage. */
export const personLd = (lang: Lang) => ({
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Mohammad Saad Ibna Inan',
  alternateName: 'Inan',
  url: 'https://saadinan.com/',
  email: 'mailto:hi@saadinan.com',
  jobTitle: lang === 'en' ? 'Infotronic Systems Engineering student' : 'Student der Infotronic Systems Engineering',
  affiliation: { '@type': 'CollegeOrUniversity', name: 'Hochschule Rhein-Waal', url: 'https://www.hochschule-rhein-waal.de/' },
  address: { '@type': 'PostalAddress', addressLocality: 'Kamp-Lintfort', addressRegion: 'NRW', addressCountry: 'DE' },
  knowsLanguage: ['en', 'de'],
  sameAs: [profiles.en.links.github, profiles.en.links.linkedin],
});
