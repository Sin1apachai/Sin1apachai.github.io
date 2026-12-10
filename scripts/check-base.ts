import { chromium } from '@playwright/test';
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  for (const route of [
    '',
    'projects/order-processing/',
    'th/experience/',
    'architecture/queue-pattern/',
  ]) {
    const response = await page.goto(`http://127.0.0.1:4174/portfolio/${route}`);
    if (response?.status() !== 200) throw new Error(`Invalid status for ${route}`);
    await page.reload();
    if (!(await page.locator('h1').textContent())) throw new Error('Missing rendered page');
    const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
    if (!canonical?.startsWith('https://sin1apachai.github.io/portfolio/'))
      throw new Error(`Incorrect canonical ${canonical}`);
  }
  for (const file of [
    'fonts/masthead.woff2',
    'resume/Chairoj_Lorpaiboon.pdf',
    'images/chairoj.webp',
    'sitemap.xml',
    'rss.xml',
  ]) {
    const response = await page.request.get(`http://127.0.0.1:4174/portfolio/${file}`);
    if (response.status() !== 200) throw new Error(`Missing base-path asset: ${file}`);
  }
  if (errors.length) throw new Error(errors.join('\n'));
  console.log(
    'PASS: /portfolio/ base path, 4 direct routes and refresh, canonical metadata, fonts, images, resume, sitemap and RSS.',
  );
} finally {
  await browser.close();
}
