// Prints the CV pages in dist/ to A4 PDFs beside them, so the PDF never drifts from the site,
// and fails if either PDF runs past one page or carries a Type 3 font. Serves dist/ on a local port; needs Playwright's Chromium.
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { chromium } from 'playwright';

const root = 'dist';
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.woff2': 'font/woff2', '.woff': 'font/woff', '.avif': 'image/avif', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml' };
const server = createServer(async (req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^(\.\.[/\\])+/, '');
  let file = join(root, path);
  try {
    if ((await stat(file)).isDirectory()) file = join(file, 'index.html');
    res.writeHead(200, { 'content-type': types[extname(file)] ?? 'application/octet-stream' });
    res.end(await readFile(file));
  } catch { res.writeHead(404); res.end(); }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch();
let bad = false;
try {
  for (const [page, out] of [['/cv/', 'cv/Mohammad-Saad-Ibna-Inan-CV.pdf'], ['/de/cv/', 'cv/Mohammad-Saad-Ibna-Inan-Lebenslauf.pdf']]) {
    const tab = await browser.newPage();
    await tab.goto(base + page, { waitUntil: 'networkidle' });
    await tab.emulateMedia({ media: 'print' });
    // tagged: a structure tree, so parsers read headings and lists in order; outline: bookmarks per section.
    const buf = await tab.pdf({ path: join(root, out), format: 'A4', printBackground: true, preferCSSPageSize: true, tagged: true, outline: true });
    const pages = (buf.toString('latin1').match(/\/Type\s*\/Page[^s]/g) ?? []).length;
    console.log(`PDF: ${out} (${pages} page${pages === 1 ? '' : 's'})`);
    if (pages !== 1) bad = true;
    // ATS parsers read Type 3 fonts badly; Chromium emits one for faked bold or italic (a weight not loaded).
    if (/\/Subtype\s*\/Type3/.test(buf.toString('latin1'))) { console.error(`render-pdfs: ${out} has a Type 3 font (a faked weight? load it)`); bad = true; }
    await tab.close();
  }
} finally { await browser.close(); server.close(); }
if (bad) { console.error('render-pdfs: a CV runs past one A4 page'); process.exit(1); }
