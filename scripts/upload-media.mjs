// Uploads media-out/ to the R2 bucket behind media.saadinan.com with an immutable cache header.
// File names carry a content hash (scripts/encode-media.sh), so a changed file is a new object.
// Usage: npm run media:upload   (needs `wrangler login`; bucket from R2_BUCKET or saadinan-media)
import { readdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const bucket = process.env.R2_BUCKET ?? 'saadinan-media';
const types = { mp4: 'video/mp4', webm: 'video/webm', avif: 'image/avif', webp: 'image/webp' };
for (const f of readdirSync('media-out')) {
  const ext = f.split('.').pop();
  if (!types[ext]) continue;
  console.log(`put ${bucket}/${f}`);
  execFileSync('npx', ['wrangler', 'r2', 'object', 'put', `${bucket}/${f}`, '--file', `media-out/${f}`, '--content-type', types[ext], '--cache-control', 'public, max-age=31536000, immutable', '--remote'], { stdio: 'inherit' });
}
