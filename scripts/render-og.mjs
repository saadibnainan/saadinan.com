// Renders the link-preview pictures of the project pages (public/og-<slug>.jpg, 1200x630), so a project
// shared on LinkedIn or WhatsApp shows that project. Name and picture only: one file serves both languages.
// Run after changing a project picture: node scripts/render-og.mjs
import { readFile } from 'node:fs/promises';
import { chromium } from 'playwright';

const b64 = async (f) => (await readFile(f)).toString('base64');
const font = await b64('node_modules/@fontsource-variable/archivo/files/archivo-latin-standard-normal.woff2');
const mark = await b64('public/favicon.svg');
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const [slug, name, img] of [['plotaviz', 'PlotaViz', 'plotaviz-dark'], ['lecturex', 'LectureX', 'lecturex-week']]) {
  await page.setContent(`<style>
    @font-face { font-family: SG; font-weight: 100 900; font-stretch: 62% 125%; src: url(data:font/woff2;base64,${font}); }
    body { margin: 0; width: 1200px; height: 630px; overflow: hidden; background: #151310; color: #f0eee9; font: 700 78px/1 SG; font-stretch: 118%; letter-spacing: -0.03em; position: relative; }
    .n { position: absolute; left: 64px; top: 52px; } .m { position: absolute; right: 64px; top: 48px; width: 88px; }
    .t { position: absolute; left: 0; top: 196px; width: 64px; height: 6px; background: #d7442b; }
    .p { position: absolute; left: 64px; top: 172px; width: 1072px; border-radius: 16px; outline: 2px solid #3a3631; }
  </style><div class="n">${name}</div><img class="m" src="data:image/svg+xml;base64,${mark}"><div class="t"></div><img class="p" src="data:image/webp;base64,${await b64(`assets/work/${img}.webp`)}">`);
  await page.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].map((i) => i.decode())]));
  await page.screenshot({ path: `public/og-${slug}.jpg`, type: 'jpeg', quality: 86 });
  console.log(`og: public/og-${slug}.jpg`);
}
await browser.close();
