import en from '../../content/profile.en.json';
import de from '../../content/profile.de.json';
import ogImage from '../../assets/avatar/avatar-flat-cutout.png?w=1200&format=png';

export type Lang = 'en' | 'de';
export const profiles = {en, de} as const;
export const SITE = 'https://saadinan.com';
export const homePath = (lang: Lang) => (lang === 'en' ? '/' : '/de/');
export const otherLang = (lang: Lang): Lang => (lang === 'en' ? 'de' : 'en');
export const cvPath = (lang: Lang) =>
  lang === 'en' ? '/cv/Saad-Inan-CV-EN.pdf' : '/cv/Saad-Inan-Lebenslauf-DE.pdf';

export function metaFor(lang: Lang) {
  const p = profiles[lang];
  const url = SITE + homePath(lang);
  return [
    {title: p.meta.title},
    {name: 'description', content: p.meta.description},
    {property: 'og:type', content: 'profile'},
    {property: 'og:title', content: p.meta.title},
    {property: 'og:description', content: p.meta.description},
    {property: 'og:url', content: url},
    {property: 'og:image', content: SITE + ogImage},
    {property: 'og:locale', content: lang === 'en' ? 'en_GB' : 'de_DE'},
    {name: 'twitter:card', content: 'summary_large_image'},
    {tagName: 'link', rel: 'canonical', href: url},
    {tagName: 'link', rel: 'alternate', hrefLang: 'en', href: SITE + '/'},
    {tagName: 'link', rel: 'alternate', hrefLang: 'de', href: SITE + '/de/'},
    {tagName: 'link', rel: 'alternate', hrefLang: 'x-default', href: SITE + '/'},
  ];
}
