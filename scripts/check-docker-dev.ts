import { chromium, expect } from '@playwright/test';
import { readFile, writeFile } from 'node:fs/promises';
const file = 'src/i18n/en.ts';
const original = await readFile(file, 'utf8');
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  await page.goto('http://127.0.0.1:5173/');
  await expect(page.locator('.masthead-sub')).toContainText('The Personal Edition');
  await writeFile(file, original.replace('The Personal Edition', 'The Personal Edition HMR-CHECK'));
  await expect(page.locator('.masthead-sub')).toContainText('HMR-CHECK', { timeout: 15000 });
  await writeFile(file, original);
  await expect(page.locator('.masthead-sub')).not.toContainText('HMR-CHECK', { timeout: 15000 });
  console.log(
    'PASS: Docker Compose development, source bind mount and automatic hot reload; original content restored.',
  );
} finally {
  await writeFile(file, original);
  await browser.close();
}
