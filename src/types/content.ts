export type Language = 'en' | 'th';
export type Localized = Record<Language, string>;
export type Theme = 'classic' | 'modern' | 'night';
export interface Experience {
  id: string;
  company: string;
  roles: { title: string; period: Localized; contract?: boolean; points: Localized[] }[];
  technologies: string[];
  projectSlugs?: string[];
}
export interface Story {
  slug: string;
  language: Language;
  kind: 'project' | 'article' | 'architecture';
  title: string;
  subtitle: string;
  anonymousSubtitle?: string;
  date: string;
  category: string;
  tags: string[];
  status: string;
  featured?: boolean;
  repository?: string;
  diagram?: string;
  html: string;
  readingMinutes: number;
  toc: { id: string; text: string }[];
}
