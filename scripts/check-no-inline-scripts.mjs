// The site's CSP (public/_headers, one policy for every path, 404 included) allows no
// inline script. Fail the build if any page carries one, instead of hashing it.
import {readFileSync, readdirSync, statSync} from 'node:fs';
import {join} from 'node:path';
const bad = [];
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (name.endsWith('.html')) {
      const html = readFileSync(p, 'utf8');
      const inline = [...html.matchAll(/<script(?![^>]*\bsrc=)(?![^>]*type="application\/ld\+json")[^>]*>/g)];
      if (inline.length) bad.push(`${p}: ${inline.length} inline script(s)`);
    }
  }
};
walk('dist');
if (bad.length) { console.error('Inline scripts break the CSP:\n' + bad.join('\n')); process.exit(1); }
console.log('No inline scripts: the single CSP in _headers covers every page.');
