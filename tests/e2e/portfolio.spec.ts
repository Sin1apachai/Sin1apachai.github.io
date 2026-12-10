import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import type { Story } from '../../src/types/content';
import { experiences } from '../../src/content/experience';
const stories = JSON.parse(await readFile('src/content/generated.json', 'utf8')) as Story[];
const getStories = (kind: Story['kind'], language: Story['language']) =>
  stories.filter((story) => story.kind === kind && story.language === language);

test('public career and stories omit employer names, and portraits stay in color', async ({
  page,
}) => {
  const employerNames =
    /Pimrypie|Blue Mink|TOA Paint|True Digital|Allianz|Trinityroots|Ascend|Megapaint|Fix & Build|TrueVisions/i;
  for (const route of [
    './',
    'experience/',
    'projects/',
    'projects/order-processing/',
    'projects/cloud-migration/',
    'projects/business-integration/',
    'architecture/queue-pattern/',
    'journal/operations-before-software/',
    'th/',
    'th/experience/',
    'th/projects/',
    'th/projects/order-processing/',
    'th/architecture/queue-pattern/',
    'th/journal/operations-before-software/',
  ]) {
    await page.goto(route);
    expect(await page.locator('main').innerText(), route).not.toMatch(employerNames);
  }
  await page.goto('./');
  expect(await page.locator('.lead-portrait').evaluate((img) => getComputedStyle(img).filter)).toBe(
    'none',
  );
  await page.getByRole('button', { name: /Edition style/ }).click();
  await expect(page.getByRole('menu')).toBeVisible();
  await page.keyboard.press('End');
  await page.keyboard.press('Enter');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'night');
  expect(
    await page.locator('.lead-portrait').evaluate((img) => getComputedStyle(img).opacity),
  ).toBe('1');
});

for (const width of [375, 390, 768, 1024, 1440, 1920]) {
  test(`front page fits ${width}px in both languages`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.setViewportSize({ width, height: 1000 });
    for (const route of ['./', 'th/']) {
      await page.goto(route);
      await page.evaluate(() => document.fonts.ready);
      await expect(page.locator('h1')).toBeVisible();
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),
      ).toBe(true);
      expect(await page.locator('body').innerText()).not.toMatch(/ascend|แอสเซนด์/i);
    }
    expect(errors).toEqual([]);
  });
}
test('navigation, saved themes, language and mobile menu', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('./');
  await page.getByRole('button', { name: 'Sections', exact: true }).click();
  await page
    .getByRole('navigation', { name: 'Main navigation' })
    .getByRole('link', { name: 'Experience', exact: true })
    .click();
  await expect(page.locator('h1')).toHaveText('Career Chronicle');
  await expect(page.locator('.experience-entry')).toHaveCount(experiences.length);
  for (const theme of ['modern', 'night', 'classic']) {
    await page.getByRole('button', { name: /Edition style/ }).click();
    await page
      .getByRole('menuitemradio', {
        name:
          theme === 'night'
            ? 'Night edition'
            : theme === 'modern'
              ? 'Modern newspaper'
              : 'Classic newspaper',
        exact: true,
      })
      .click();
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
  }
  await page.getByRole('button', { name: 'Language: EN / ไทย' }).click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'th');
  await expect(page.locator('h1')).toHaveText('เส้นทางการทำงาน');
  await page.goto('./');
  await expect(page).toHaveURL(/\/th\/$/);
});
test('search, tags, article rendering, share, related links and refresh', async ({
  page,
  context,
}) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('projects/');
  await page.getByRole('searchbox').fill('Kafka');
  await expect(page.locator('.story-list article')).toHaveCount(1);
  await page.getByRole('button', { name: 'Go', exact: true }).click();
  await page.locator('.story-list h3 a').click();
  await page.reload();
  await expect(page.locator('h1')).toHaveText('From 10 to 1,000+ orders. In three minutes.');
  await expect(page.locator('.table-of-contents a')).toHaveCount(5);
  await page.getByRole('button', { name: 'Share article' }).click();
  await expect(page.getByRole('status')).toHaveText('Link copied');
  await expect(page.locator('.related-reading article')).toHaveCount(
    Math.min(3, getStories('project', 'en').length - 1),
  );
  await page.goto('journal/');
  await page.getByRole('searchbox').fill('no-such-story');
  await expect(page.getByText('No stories match this search.')).toBeVisible();
  await page.getByRole('button', { name: 'Clear filters' }).click();
  await expect(page.locator('.story-list article')).toHaveCount(getStories('article', 'en').length);
});
test('diagram expands with keyboard dismissal and loads Mermaid on demand', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('architecture/queue-pattern/');
  await page.getByRole('button', { name: 'Expand diagram' }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).not.toBeVisible();
  await page.getByRole('button', { name: 'Sequence (Mermaid)' }).click();
  await expect(page.locator('.diagram-content .mermaid-container svg')).toBeVisible();
  expect(errors).toEqual([]);
});
for (const route of [
  './',
  'about/',
  'experience/',
  'technology/',
  'projects/',
  'architecture/queue-pattern/',
  'journal/operations-before-software/',
  'resume/',
  'contact/',
  'th/',
]) {
  test(`accessible and responsive ${route}`, async ({ page }) => {
    await page.goto(route);
    await page.evaluate(() => document.fonts.ready);
    const scan = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(scan.violations.map((v) => ({ id: v.id, nodes: v.nodes.map((n) => n.target) }))).toEqual(
      [],
    );
    await page.setViewportSize({ width: 375, height: 812 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(
      true,
    );
  });
}
test('all generated pages contain HTML, correct metadata and working internal links', async ({
  request,
  baseURL,
}) => {
  const files = await readdir('dist', { recursive: true });
  const documents = files.filter((f) => f.endsWith('index.html'));
  expect(documents.length).toBe(18 + stories.length);
  const paths = new Set<string>();
  for (const document of documents) {
    const html = await readFile(path.join('dist', document), 'utf8');
    expect(html).toContain('<h1');
    expect(html).toContain('rel="canonical"');
    expect(html).not.toMatch(/ascend|แอสเซนด์/i);
    for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      if (match[1].startsWith('/') && !match[1].startsWith('//'))
        paths.add(match[1].split('#')[0].replaceAll('&amp;', '&'));
    }
  }
  for (const pathname of paths) {
    const response = await request.get(new URL(pathname, baseURL).href);
    expect(response.status(), pathname).toBe(200);
    if (pathname.endsWith('.pdf')) expect(response.headers()['content-type']).toContain('pdf');
  }
  const feed = await request.get(new URL('rss.xml', baseURL).href);
  expect(await feed.text()).toContain('<rss');
});
test('resume print hides site chrome; unknown route has a recovery link', async ({ page }) => {
  await page.goto('resume/');
  await page.emulateMedia({ media: 'print' });
  await expect(page.locator('.newspaper-header')).toBeHidden();
  await expect(page.locator('.newspaper-footer')).toBeHidden();
  await expect(page.locator('.resume-identity')).toBeVisible();
  await page.emulateMedia({ media: 'screen' });
  await page.goto('missing-story/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('This page missed the press.');
  await page.getByRole('link', { name: 'Return to the front page' }).click();
  await expect(page.locator('h1')).toHaveText('Building systems that solve real problems.');
});
