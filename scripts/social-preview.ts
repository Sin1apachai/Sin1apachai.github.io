import { chromium } from '@playwright/test';
import { profile } from '../src/content/profile';
const browser = await chromium.launch();
try {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    deviceScaleFactor: 1,
  });
  await page.goto('http://127.0.0.1:4173/');
  await page.setContent(`<!doctype html><html><head><style>
  @font-face{font-family:Masthead;src:url('http://127.0.0.1:4173/fonts/masthead.woff2')}
  @font-face{font-family:Headline;src:url('http://127.0.0.1:4173/fonts/playfair-display.woff2')}
  @font-face{font-family:Inter;src:url('http://127.0.0.1:4173/fonts/inter.woff2')}
  *{box-sizing:border-box}body{margin:0;background:#f5f0e5;color:#181818}.social{width:1200px;height:630px;padding:35px 55px}.masthead{text-align:center;font:86px/1.1 Masthead;margin:0;padding-bottom:20px;border-bottom:5px double #181818}.content{display:flex;gap:42px;align-items:center;padding-top:32px}.copy{flex:1}.label{font:600 13px Inter;letter-spacing:2px;color:#174536}.headline{font:650 58px/1.12 Headline;margin:16px 0 24px;letter-spacing:-1.7px}.name{font:18px Inter;margin:0}.title{font:14px Inter;color:#625e56;margin-top:10px}img{width:230px;height:270px;object-fit:cover;border-bottom:4px solid #174536}.foot{border-top:1px solid #181818;margin-top:30px;padding-top:14px;font:12px Inter;letter-spacing:1.8px;display:flex;justify-content:space-between}
  </style></head><body><div class="social"><p class="masthead">The Hall Times</p><div class="content"><div class="copy"><p class="label">INDEPENDENT ENGINEERING JOURNAL</p><h1 class="headline">Building systems that<br>solve real problems.</h1><p class="name">${profile.name}</p><p class="title">${profile.title.en} · ${profile.specialty.en}</p></div><img src="http://127.0.0.1:4173/images/chairoj.webp" alt="${profile.name}"></div><div class="foot"><span>ENGINEERING · ARCHITECTURE · INNOVATION</span><span>${profile.location.en.toUpperCase()}</span></div></div></body></html>`);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: 'public/images/social-preview.png' });
} finally {
  await browser.close();
}
