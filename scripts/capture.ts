import { chromium } from '@playwright/test';
import { writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import data from '../src/content/generated.json';
const output = path.resolve(process.env.OUTPUT_DIR || 'work/reports');
const browser = await chromium.launch();
try {
  await mkdir(output, { recursive: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  await page.goto('http://127.0.0.1:4173/');
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path.join(output, 'hall-times-desktop.png'), fullPage: true });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.screenshot({ path: path.join(output, 'hall-times-mobile.png'), fullPage: true });
  await page.goto('http://127.0.0.1:4173/th/');
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path.join(output, 'hall-times-thai-mobile.png'), fullPage: true });
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('http://127.0.0.1:4173/');
  await page.getByRole('button', { name: /Edition style/ }).click();
  await page.getByRole('menuitemradio', { name: 'Night edition' }).click();
  await page.screenshot({ path: path.join(output, 'hall-times-night.png'), fullPage: true });
  await page.getByRole('button', { name: /Edition style/ }).click();
  await page.getByRole('menuitemradio', { name: 'Classic newspaper' }).click();
  await page.getByRole('button', { name: /Edition style/ }).click();
  await page.screenshot({ path: path.join(output, 'hall-times-theme-menu.png') });
  await page.keyboard.press('Escape');
  const routes = [
    '',
    'about/',
    'experience/',
    'technology/',
    'projects/',
    'architecture/',
    'journal/',
    'resume/',
    'contact/',
    ...data
      .filter((s) => s.language === 'th')
      .map(
        (s) =>
          `${s.kind === 'project' ? 'projects' : s.kind === 'article' ? 'journal' : 'architecture'}/${s.slug}/`,
      ),
  ];
  let text = '';
  for (const route of routes) {
    await page.goto(`http://127.0.0.1:4173/th/${route}`);
    text += `\n\nPAGE /th/${route}\n${await page.locator('main').innerText()}`;
  }
  await writeFile('../rendered-th.txt', text);
} finally {
  await browser.close();
}
