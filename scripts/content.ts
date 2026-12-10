import { readdir, readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import matter from 'gray-matter';
import { Marked } from 'marked';
import sanitizeHtml from 'sanitize-html';
import hljs from 'highlight.js/lib/core';
import sql from 'highlight.js/lib/languages/sql';
import javascript from 'highlight.js/lib/languages/javascript';
import python from 'highlight.js/lib/languages/python';
import type { Story } from '../src/types/content';

hljs.registerLanguage('sql', sql);
hljs.registerLanguage('javascript', javascript);
hljs.registerLanguage('python', python);
const stories: Story[] = [];
for (const [folder, kind] of [
  ['projects', 'project'],
  ['articles', 'article'],
  ['architecture', 'architecture'],
] as const) {
  const dir = path.resolve('src/content', folder);
  await mkdir(dir, { recursive: true });
  for (const file of (await readdir(dir)).filter((x) => x.endsWith('.md')).sort()) {
    const { data, content } = matter(await readFile(path.join(dir, file), 'utf8'));
    if (data.draft) continue;
    for (const key of ['slug', 'language', 'title', 'subtitle', 'date', 'category', 'status']) {
      if (typeof data[key] !== 'string' || !data[key]) throw new Error(`${file}: invalid ${key}`);
    }
    if (
      !['en', 'th'].includes(data.language) ||
      !/^[a-z0-9-]+$/.test(data.slug) ||
      !Array.isArray(data.tags) ||
      data.tags.some((tag: unknown) => typeof tag !== 'string') ||
      Number.isNaN(Date.parse(data.date))
    )
      throw new Error(`Invalid content metadata: ${file}`);
    if (data.repository && !/^https:\/\/github.com\//.test(data.repository))
      throw new Error(`Invalid repository URL: ${file}`);
    const toc: Story['toc'] = [];
    const usedIds = new Set<string>();
    const renderer = new Marked({
      renderer: {
        heading({ tokens, depth }) {
          const text = this.parser.parseInline(tokens);
          let id = text
            .replace(/<[^>]*>/g, '')
            .toLowerCase()
            .replace(/[^\p{L}\p{N}]+/gu, '-')
            .replace(/^-|-$/g, '');
          const base = id;
          let i = 1;
          while (usedIds.has(id)) id = `${base}-${i++}`;
          usedIds.add(id);
          if (depth === 2) toc.push({ id, text: text.replace(/<[^>]*>/g, '') });
          return `<h${depth} id="${id}">${text}</h${depth}>`;
        },
        code({ text, lang }) {
          const escaped = text
            .replaceAll('&', '&amp;')
            .replaceAll('<', '&lt;')
            .replaceAll('>', '&gt;');
          return `<pre><code class="hljs language-${lang || 'text'}">${lang && hljs.getLanguage(lang) ? hljs.highlight(text, { language: lang }).value : escaped}</code></pre>`;
        },
      },
    });
    const html = sanitizeHtml(await renderer.parse(content), {
      allowedTags: [...sanitizeHtml.defaults.allowedTags, 'img'],
      allowedAttributes: {
        ...sanitizeHtml.defaults.allowedAttributes,
        '*': ['id', 'class'],
        img: ['src', 'alt', 'width', 'height', 'loading'],
      },
    });
    const readingMinutes = Math.max(
      1,
      Math.ceil(content.split(/\s+/).length / (data.language === 'th' ? 90 : 220)),
    );
    stories.push({ ...data, kind, html, toc, readingMinutes } as Story);
  }
}
const ids = stories.map((s) => `${s.kind}/${s.language}/${s.slug}`);
if (new Set(ids).size !== ids.length) throw new Error('Duplicate story slug');
for (const story of stories)
  if (
    !stories.some(
      (s) => s.kind === story.kind && s.slug === story.slug && s.language !== story.language,
    )
  )
    throw new Error(`Missing translation for ${story.slug}`);
await writeFile(
  'src/content/generated.json',
  JSON.stringify(
    stories.sort((a, b) => b.date.localeCompare(a.date)),
    null,
    2,
  ),
);
console.log(`Validated and compiled ${stories.length} Markdown documents.`);
