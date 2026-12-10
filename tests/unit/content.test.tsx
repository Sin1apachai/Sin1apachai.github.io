import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { experiences } from '../../src/content/experience';
import { stories, filterStories, getStories } from '../../src/content/stories';
import { profile } from '../../src/content/profile';
import { languageOf, localPath, stripLanguage, storyPath } from '../../src/utils/routes';
import App from '../../src/app/App';

describe('public content boundaries', () => {
  it('publishes complete retained roles without excluded employment', () => {
    expect(experiences.length).toBeGreaterThan(0);
    expect(
      experiences.every(
        (e) =>
          e.company &&
          e.roles.length &&
          e.roles.every((r) => r.title && r.period.en && r.period.th),
      ),
    ).toBe(true);
    expect(JSON.stringify({ experiences, stories, profile })).not.toMatch(
      /ascend|แอสเซนด์|TPSO|Spend Dashboard|atomic job claiming/i,
    );
  });
  it('has a matching translation and unique route for every published story', () => {
    expect(new Set(stories.map(storyPath)).size).toBe(stories.length);
    for (const s of stories)
      expect(
        stories.some(
          (other) =>
            other.slug === s.slug && other.kind === s.kind && other.language !== s.language,
        ),
      ).toBe(true);
  });
  it('keeps unverified projects unpublished', () => {
    expect(stories.some((s) => s.slug === 'lumena-erp')).toBe(false);
  });
  it('filters by text, category, and tag together', () => {
    const results = filterStories(
      getStories('project', 'en'),
      '  kafka  ',
      'Business systems',
      'Go',
    );
    expect(results.map((s) => s.slug)).toEqual(['order-processing']);
    expect(filterStories(stories, 'xyz-does-not-exist', '', '')).toEqual([]);
  });
  it('normalizes routes without duplicating language prefixes', () => {
    expect(languageOf('/th/journal/a/')).toBe('th');
    expect(languageOf('/thoughts/')).toBe('en');
    expect(localPath(stripLanguage('/th/projects/'), 'en')).toBe('/projects/');
    expect(localPath('/', 'th')).toBe('/th/');
  });
});
describe('visitor controls', () => {
  it('switches language and updates the document language', () => {
    render(
      <MemoryRouter initialEntries={['/about/']}>
        <App />
      </MemoryRouter>,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Language: EN / ไทย' }));
    expect(screen.getByRole('heading', { level: 1, name: 'รู้จักผู้เขียน' })).toBeInTheDocument();
    expect(document.documentElement.lang).toBe('th');
    expect(localStorage.getItem('hall-language')).toBe('th');
  });
  it('persists the selected theme', () => {
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>,
    );
    fireEvent.click(screen.getByRole('button', { name: /Edition style/ }));
    fireEvent.click(screen.getByRole('menuitemradio', { name: 'Night edition' }));
    expect(document.documentElement.dataset.theme).toBe('night');
    expect(localStorage.getItem('hall-theme')).toBe('night');
  });
  it('shows a useful empty search state and clears it', () => {
    render(
      <MemoryRouter initialEntries={['/journal/']}>
        <App />
      </MemoryRouter>,
    );
    fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'unfindable' } });
    expect(screen.getByText('No stories match this search.')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Clear filters' }));
    expect(screen.queryByText('No stories match this search.')).not.toBeInTheDocument();
  });
});
