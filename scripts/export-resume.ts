import { chromium } from '@playwright/test';
import { mkdir } from 'node:fs/promises';
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  await page.goto(`${process.env.PREVIEW_URL || 'http://127.0.0.1:4173'}/resume/`, {
    waitUntil: 'networkidle',
  });
  await page.evaluate(() => document.fonts.ready);
  const text = await page.locator('main').innerText();
  if (/ascend|แอสเซนด์|TPSO|Spend Dashboard|atomic job claiming/i.test(text))
    throw new Error('Excluded employment remains in the resume.');
  await page.emulateMedia({ media: 'print' });
  await mkdir('public/resume', { recursive: true });
  await page.pdf({
    path: 'public/resume/Chairoj_Lorpaiboon.pdf',
    format: 'A4',
    preferCSSPageSize: true,
    printBackground: true,
    tagged: true,
  });
  console.log('Exported the public resume from the reviewed public profile data.');
} finally {
  await browser.close();
}
