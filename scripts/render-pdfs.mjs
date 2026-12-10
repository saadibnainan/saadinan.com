// Prints the CV pages in dist/ to A4 PDFs beside them, so the PDF never drifts
// from the site. Serves dist/ on a local port for the duration; needs Playwright's Chromium.
import {createServer} from 'node:http';
import {readFile, stat} from 'node:fs/promises';
import {extname, join, normalize} from 'node:path';
import {chromium} from 'playwright';

const root = 'dist';
const types = {'.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.woff2': 'font/woff2', '.woff': 'font/woff', '.avif': 'image/avif', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml'};
const server = createServer(async (req, res) => {
  let path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^(\.\.[/\\])+/, '');
  let file = join(root, path);
  try { if ((await stat(file)).isDirectory()) file = join(file, 'index.html'); res.writeHead(200, {'content-type': types[extname(file)] ?? 'application/octet-stream'}); res.end(await readFile(file)); }
  catch { res.writeHead(404); res.end(); }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch();
try {
  for (const [page, out] of [['/cv/', 'cv/Mohammad-Saad-Ibna-Inan-CV.pdf'], ['/de/cv/', 'cv/Mohammad-Saad-Ibna-Inan-Lebenslauf.pdf']]) {
    const tab = await browser.newPage();
    await tab.goto(base + page, {waitUntil: 'networkidle'});
    await tab.pdf({path: join(root, out), format: 'A4', printBackground: true, preferCSSPageSize: true});
    console.log(`PDF: ${out}`);
    await tab.close();
  }
} finally { await browser.close(); server.close(); }
