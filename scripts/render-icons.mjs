// Renders the home-screen icons (iOS apple-touch-icon, Android/PWA manifest icons) from one SVG.
// Opaque, full-bleed square: iOS and Android round the corners themselves, and iOS fills transparent
// pixels with black. Dark tile, light glyph: iOS 18+ dark and tinted home screens recolour web icons
// and turned the old light tile black, which hid its black "n". Run: node scripts/render-icons.mjs
import sharp from 'sharp';

const svg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" fill="#141312"/>
  <path d="M16 48V22H32a8 8 0 0 1 8 8V48" fill="none" stroke="#F0EEE9" stroke-width="7" stroke-linejoin="round"/>
  <circle cx="48" cy="48" r="4" fill="#D9472B"/><circle cx="16" cy="14" r="4" fill="#D9472B"/>
</svg>`);
for (const [file, size] of [['public/apple-touch-icon.png', 180], ['public/icon-192.png', 192], ['public/icon-512.png', 512]]) {
  await sharp(svg, { density: (72 * size) / 64 }).resize(size, size).flatten({ background: '#141312' }).png().toFile(file);
  console.log(`icon: ${file} (${size}px)`);
}
