import lighthouse from 'lighthouse';
import { launch } from 'chrome-launcher';
import { chromium } from '@playwright/test';
import { writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
const output = path.resolve(process.env.OUTPUT_DIR || 'work/reports');
await mkdir(output, { recursive: true });
const chrome = await launch({
  chromePath: chromium.executablePath(),
  chromeFlags: ['--headless', '--no-sandbox', '--disable-gpu'],
});
try {
  const results = [];
  for (const mode of ['mobile', 'desktop'] as const) {
    const result = await lighthouse('http://127.0.0.1:4173/', {
      port: chrome.port,
      output: 'html',
      logLevel: 'error',
      onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
      ...(mode === 'desktop' ? { preset: 'desktop' as const } : {}),
    });
    if (!result) throw new Error('No Lighthouse result');
    await writeFile(path.join(output, `lighthouse-${mode}.html`), result.report as string);
    const scores = Object.fromEntries(
      Object.entries(result.lhr.categories).map(([key, value]) => [
        key,
        Math.round((value.score || 0) * 100),
      ]),
    );
    const failed = Object.values(result.lhr.audits)
      .filter((a) => a.score !== null && a.score < 1)
      .map((a) => ({ id: a.id, title: a.title, score: a.score, displayValue: a.displayValue }));
    results.push({ mode, scores, failed });
    console.log(JSON.stringify({ mode, scores, failed }));
  }
  await writeFile(path.join(output, 'lighthouse-results.json'), JSON.stringify(results, null, 2));
} finally {
  await chrome.kill();
}
