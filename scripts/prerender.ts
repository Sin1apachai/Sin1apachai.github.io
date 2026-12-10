import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import type { Story, Language } from '../src/types/content';

const serverPath = pathToFileURL(path.resolve('.ssr/entry-server.js')).href;
const { render, headHtml, stories, absoluteUrl, localPath, storyPath } = (await import(
  serverPath
)) as {
  render: (path: string) => string;
  headHtml: (path: string) => string;
  stories: Story[];
  absoluteUrl: (path: string) => string;
  localPath: (path: string, lang: Language) => string;
  storyPath: (story: Story) => string;
};
const outDir = process.env.DIST_DIR || 'dist';
const template = await readFile(path.join(outDir, 'index.html'), 'utf8');
const sections = [
  '',
  'about',
  'experience',
  'technology',
  'projects',
  'architecture',
  'journal',
  'resume',
  'contact',
];
const routes = ['en', 'th']
  .flatMap((lang) => sections.map((section) => localPath(`/${section}`, lang as Language)))
  .concat(stories.map(storyPath));
const escapeXml = (s: string) =>
  s
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
for (const route of [...routes, '/404/']) {
  const html = template
    .replace('lang="en"', `lang="${route.startsWith('/th/') ? 'th' : 'en'}"`)
    .replace(
      '<!--app-head-->',
      headHtml(route) + (route === '/404/' ? '<meta name="robots" content="noindex">' : ''),
    )
    .replace('<!--app-html-->', render(route));
  // Privacy guard: public output must not include the excluded employment.
  if (/ascend|แอสเซนด์/i.test(html)) throw new Error(`Excluded employment found in ${route}`);
  const destination =
    route === '/404/' ? path.join(outDir, '404.html') : path.join(outDir, route, 'index.html');
  await mkdir(path.dirname(destination), { recursive: true });
  await writeFile(destination, html);
}
await writeFile(path.join(outDir, '.nojekyll'), '');
await writeFile(
  path.join(outDir, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${routes.map((route) => `<url><loc>${absoluteUrl(route)}</loc></url>`).join('')}</urlset>`,
);
await writeFile(
  path.join(outDir, 'robots.txt'),
  `User-agent: *\nAllow: /\nSitemap: ${absoluteUrl('/sitemap.xml')}\n`,
);
for (const language of ['en', 'th'] as const) {
  const feed = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>The Hall Times</title><link>${absoluteUrl(localPath('/journal', language))}</link><description>Engineering journal of Chairoj Lorpaiboon</description><language>${language}</language>${stories
    .filter((s) => s.kind === 'article' && s.language === language)
    .map(
      (s) =>
        `<item><title>${escapeXml(s.title)}</title><link>${absoluteUrl(storyPath(s))}</link><guid>${absoluteUrl(storyPath(s))}</guid><pubDate>${new Date(s.date).toUTCString()}</pubDate><description>${escapeXml(s.subtitle)}</description></item>`,
    )
    .join('')}</channel></rss>`;
  await writeFile(path.join(outDir, language === 'th' ? 'th/rss.xml' : 'rss.xml'), feed);
}
console.log(`Prerendered ${routes.length} pages, a 404 page, sitemap, and bilingual RSS feeds.`);
