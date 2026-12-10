// React Router's prerendered pages carry inline <script> blocks (hydration context
// and route manifest). The site's CSP allows no inline script, so this step hashes
// each page's inline scripts and writes a per-page CSP into build/client/_headers.
import {readFileSync, writeFileSync, readdirSync, statSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {join, relative, sep} from 'node:path';

const root = 'build/client';
const headersPath = join(root, '_headers');
const template = readFileSync(headersPath, 'utf8');
const cspLine = template.split('\n').find((l) => l.trim().startsWith('Content-Security-Policy:'));
if (!cspLine) throw new Error('no Content-Security-Policy line in _headers');
const baseCsp = cspLine.trim().slice('Content-Security-Policy:'.length).trim();

const pages = [];
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (name.endsWith('.html')) pages.push(p);
  }
};
walk(root);

const blocks = [];
for (const file of pages) {
  const html = readFileSync(file, 'utf8');
  const hashes = [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)]
    .map((m) => `'sha256-${createHash('sha256').update(m[1]).digest('base64')}'`);
  const rel = '/' + relative(root, file).split(sep).join('/');
  const route = rel.endsWith('/index.html') ? rel.slice(0, -'index.html'.length) : rel.replace(/\.html$/, '');
  const csp = baseCsp.replace("script-src 'self'", `script-src 'self' ${hashes.join(' ')}`);
  blocks.push(`${route}\n  Content-Security-Policy: ${csp}`);
  console.log(`${route}: ${hashes.length} inline script(s) hashed`);
}
// The catch-all CSP would stack with a per-page one (two CSPs both apply), so it is dropped.
const withoutCsp = template.split('\n').filter((l) => l !== cspLine).join('\n');
writeFileSync(headersPath, withoutCsp.trimEnd() + '\n\n# Per-page CSP with hashes of React Router inline scripts (scripts/csp-hashes.mjs).\n' + blocks.join('\n') + '\n');
