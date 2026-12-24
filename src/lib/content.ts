// The one door to the copy: everything the site says comes from content/*.json.
import en from '../../content/profile.en.json';
import de from '../../content/profile.de.json';
import work from '../../content/work.json';
import cases from '../../content/cases.json';
import site from '../../content/site.json';
import media from '../data/media.json';

export type Lang = 'en' | 'de';
export const langs: Lang[] = ['en', 'de'];

export const profile = (lang: Lang) => (lang === 'de' ? de : en);
export const copy = (lang: Lang) => site[lang];
export { work, cases };

/** Path in a language: '/work/plotaviz/' -> '/de/work/plotaviz/'. Privacy has its own German slug. */
export function localPath(lang: Lang, path: string): string {
  if (lang === 'en') return path;
  if (path === '/privacy/') return '/de/datenschutz/';
  return '/de' + path;
}

export const cvPdf = {
  en: '/cv/Mohammad-Saad-Ibna-Inan-CV.pdf',
  de: '/cv/Mohammad-Saad-Ibna-Inan-Lebenslauf.pdf',
} as const;

type MediaEntry = { mp4: string; webm: string; avif: string; webp: string; width: number; height: number };
const MEDIA_BASE = (import.meta.env.PUBLIC_MEDIA_BASE ?? '/media').replace(/\/$/, '');
export const mediaOrigin = MEDIA_BASE.startsWith('http') ? new URL(MEDIA_BASE).origin : '';

/** The encoded loop for a project, or null when there is none. */
export function loop(slug: string) {
  const m = (media as Record<string, MediaEntry>)[slug.toLowerCase()];
  if (!m) return null;
  const u = (f: string) => `${MEDIA_BASE}/${f}`;
  return { mp4: u(m.mp4), webm: u(m.webm), avif: u(m.avif), webp: u(m.webp), width: m.width, height: m.height };
}

/** "find-repo" → "findrepo": the key of a project's pictures, loop and card. */
export const slugOf = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, '');

export const lead = work.lead;
export const index = work.index;
