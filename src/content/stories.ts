import data from './generated.json';
import type { Language, Story } from '../types/content';
export const stories = data as Story[];
export const getStories = (kind: Story['kind'], language: Language) =>
  stories.filter((s) => s.kind === kind && s.language === language);
export function filterStories(items: Story[], search: string, category: string, tag: string) {
  const query = search.trim().toLocaleLowerCase();
  return items.filter(
    (s) =>
      (!category || s.category === category) &&
      (!tag || s.tags.includes(tag)) &&
      `${s.title} ${s.subtitle} ${s.tags.join(' ')} ${s.html.replace(/<[^>]*>/g, ' ')}`
        .toLocaleLowerCase()
        .includes(query),
  );
}
