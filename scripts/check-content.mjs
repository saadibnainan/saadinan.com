// Fails the build when dist/ breaks a handbook rule (CONTENT.md §1): a phone number, the retired address,
// a name the site never uses ("Saad Inan"), a page without its twin in the other language, or a noindex
// state that disagrees with the Impressum address. Private strings that must never ship (the home address)
// go one per line in .banned.local, which is gitignored so the check itself never publishes them.
import { readdir, readFile } from 'node:fs/promises';
import { join, relative } from 'node:path';

const root = 'dist';
const files = [];
async function walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) await walk(p); else if (p.endsWith('.html')) files.push(p);
  }
}
await walk(root);
const problems = [];
const banned = await readFile('.banned.local', 'utf8').then((t) => t.split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#'))).catch(() => []);
const address = await readFile('.address.local', 'utf8').then((t) => t.split('\n').map((l) => l.trim()).filter(Boolean)).catch(() => []);
const headers = await readFile(join(root, '_headers'), 'utf8');
const noindexAll = /^\/\*\s*\n(?:[ \t]+.*\n)*?[ \t]+X-Robots-Tag:\s*noindex/m.test(headers);
if (!address.length && !noindexAll) problems.push('.address.local is missing, so the Impressum would ship without its address');
if (address.length && noindexAll) problems.push('_headers: the Impressum address is in; remove the X-Robots-Tag: noindex line under /*');
const impressum = ['/impressum/', '/de/impressum/'];
for (const p of impressum) if (!headers.includes(`\n${p}*\n  X-Robots-Tag: noindex`)) problems.push(`_headers: ${p}* must stay noindex, it shows the home address`);
const manifest = await readFile(join(root, 'site.webmanifest'), 'utf8');
if (/Saad Inan/.test(manifest)) problems.push('site.webmanifest: "Saad Inan" (the site says Inan, or the full name)');
const pages = new Set(files.map((f) => '/' + relative(root, f).replace(/index\.html$/, '').replace(/\\/g, '/')));
const twinOf = (p) => {
  if (p === '/privacy/') return '/de/datenschutz/';
  if (p === '/de/datenschutz/') return '/privacy/';
  return p.startsWith('/de/') ? p.slice(3) : '/de' + p;
};
for (const f of files) {
  const html = await readFile(f, 'utf8');
  const text = html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '').replace(/<[^>]+>/g, ' ');
  const page = '/' + relative(root, f).replace(/index\.html$/, '');
  if (/contact@saadibnainan\.tech/i.test(html)) problems.push(`${page}: the retired address contact@saadibnainan.tech`);
  for (const b of banned) if (!impressum.includes(page) && html.toLowerCase().includes(b.toLowerCase())) problems.push(`${page}: a string from .banned.local (private; only the Impressum may show the address)`);
  if (/\bSaad Inan\b/.test(text)) problems.push(`${page}: "Saad Inan" (the site says Inan, or the full name)`);
  if (/href="tel:/i.test(html) || /(\+\d{1,3}[\s.-]?)?\(?\d{2,5}\)?[\s.-]\d{3,4}[\s.-]\d{3,5}/.test(text)) problems.push(`${page}: looks like a phone number`);
  if (page !== '/404.html' && !twinOf(page).endsWith('.html') && !pages.has(twinOf(page))) problems.push(`${page}: no twin page at ${twinOf(page)}`);
}
if (problems.length) { console.error('check-content failed:\n  ' + problems.join('\n  ')); process.exit(1); }
console.log(`check-content: ${files.length} pages clean`);
