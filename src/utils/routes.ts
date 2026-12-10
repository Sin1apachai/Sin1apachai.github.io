import type { Language, Story } from '../types/content';
export const sections = [
  'about',
  'experience',
  'technology',
  'projects',
  'architecture',
  'journal',
  'resume',
  'contact',
] as const;
export const languageOf = (path: string): Language => (/^\/th(?:\/|$)/.test(path) ? 'th' : 'en');
export const stripLanguage = (path: string) => path.replace(/^\/th(?=\/|$)/, '') || '/';
export const localPath = (path: string, lang: Language) =>
  `${lang === 'th' ? '/th' : ''}${path === '/' ? '/' : `/${path.replace(/^\/+|\/+$/g, '')}/`}`;
export const storyPath = (story: Pick<Story, 'kind' | 'slug' | 'language'>) =>
  localPath(
    `/${story.kind === 'article' ? 'journal' : story.kind === 'project' ? 'projects' : 'architecture'}/${story.slug}`,
    story.language,
  );
export const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;
export const siteOrigin = import.meta.env.VITE_SITE_URL || 'https://sin1apachai.github.io';
export const absoluteUrl = (path: string) =>
  `${siteOrigin.replace(/\/$/, '')}${import.meta.env.BASE_URL.replace(/\/$/, '')}${path}`;
export const dateLabel = (date: string, lang: Language) =>
  new Intl.DateTimeFormat(lang === 'th' ? 'th-TH-u-ca-gregory' : 'en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Asia/Bangkok',
  }).format(new Date(date));
