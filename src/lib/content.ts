import en from '../../content/profile.en.json';
import de from '../../content/profile.de.json';

export type Lang = 'en' | 'de';
export const profiles = { en, de } as const;
export const homePath = (lang: Lang) => (lang === 'en' ? '/' : '/de/');
export const otherLang = (lang: Lang): Lang => (lang === 'en' ? 'de' : 'en');
export const cvPath = (lang: Lang) =>
  lang === 'en' ? '/cv/Saad-Inan-CV-EN.pdf' : '/cv/Saad-Inan-Lebenslauf-DE.pdf';
