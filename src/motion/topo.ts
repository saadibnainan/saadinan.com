// Hero contour map: an animated topographic field drawn with marching squares on a canvas.
// Vanilla port of PrequelUI Animate "TopographicLines" (MIT, https://prequeluianimate.terravidhal.me),
// same port as secondpostcode.com's topo.js, typed and on this site's tokens: minor lines in ink,
// every fifth line in the signal brick. The terrain breathes slowly; a mouse raises a local peak and a
// tap or click sends out a ripple. Paused off screen and in background tabs; reduced motion draws one still frame.
// No JS: no canvas, nothing lost.
import { reduced } from './env';

const CELL = 15, LEVELS = 13, SCALE = 170;
type Ripple = { x: number; y: number; start: number };

// One marching-squares cell: corners a (top-left), b (top-right), c (bottom-right), d (bottom-left).
function contour(p: Path2D, x: number, y: number, s: number, a: number, b: number, c: number, d: number, lv: number) {
  const at = (f: number, t: number) => (f === t ? 0.5 : (lv - f) / (t - f));
  const seg = (m: number[], n: number[]) => { p.moveTo(m[0], m[1]); p.lineTo(n[0], n[1]); };
  const T = () => [x + at(a, b) * s, y], R = () => [x + s, y + at(b, c) * s];
  const B = () => [x + at(d, c) * s, y + s], L = () => [x, y + at(a, d) * s];
  const code = (a > lv ? 8 : 0) | (b > lv ? 4 : 0) | (c > lv ? 2 : 0) | (d > lv ? 1 : 0);
  switch (code) {
    case 0: case 15: return;
    case 1: case 14: return seg(L(), B());
    case 2: case 13: return seg(B(), R());
    case 3: case 12: return seg(L(), R());
    case 4: case 11: return seg(T(), R());
    case 6: case 9: return seg(T(), B());
    case 7: case 8: return seg(L(), T());
    default: // saddle (5, 10): the centre value decides which pair joins
      if ((code === 5) === (a + b + c + d) / 4 > lv) { seg(L(), T()); seg(B(), R()); }
      else { seg(L(), B()); seg(T(), R()); }
  }
}

export function topo() {
  const host = document.querySelector<HTMLElement>('[data-topo]');
  if (!host) return;
  const canvas = document.createElement('canvas');
  canvas.className = 'topo';
  canvas.setAttribute('aria-hidden', 'true');
  host.prepend(canvas);
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  const pointer = { x: 0, y: 0, sx: 0, sy: 0, raise: 0, target: 0, placed: false };
  let ripples: Ripple[] = [], time = 0, inView = true, frame = 0, w = 0, h = 0, dpr = 1;
  let field = new Float32Array(0), fade: CanvasGradient | null = null;
  let ink = '#f0eee9', signal = '#d9472b';
  const readColors = () => {
    const cs = getComputedStyle(host);
    ink = cs.getPropertyValue('--color-ink').trim() || ink;
    signal = cs.getPropertyValue('--color-signal').trim() || signal;
  };

  const draw = () => {
    if (w < 2 || h < 2) return;
    const cols = Math.ceil(w / CELL) + 1, rows = Math.ceil(h / CELL) + 1;
    if (field.length !== cols * rows) field = new Float32Array(cols * rows); // reused across frames
    const tz = time * 0.00008, reach = Math.hypot(w, h) * 0.8;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = c * CELL, y = r * CELL, nx = x / SCALE, ny = y / SCALE;
        let v = (Math.sin(nx * 1.7 + tz) * 0.55 + Math.sin(ny * 2.1 - tz * 0.8) * 0.45
          + Math.sin((nx + ny) * 1.15 + tz * 0.55) * 0.3 + Math.sin(nx * 3.1 - ny * 2.3 + tz * 1.3) * 0.18) / 1.48;
        if (pointer.raise > 0.001) v += pointer.raise * 0.95 * Math.exp(-Math.hypot(x - pointer.sx, y - pointer.sy) / 105);
        for (const rp of ripples) {
          const pr = Math.min(1, Math.max(0, (time - rp.start) / 2600));
          if (pr >= 1) continue;
          const dist = Math.hypot(x - rp.x, y - rp.y) - pr * reach;
          v += 0.72 * (1 - pr) * Math.cos((dist / 58) * 1.8) * Math.exp(-(dist * dist) / 6728);
        }
        field[r * cols + c] = v;
      }
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    // Each cell once: only the levels that actually cross it (was: every cell tested for all 27 levels).
    const step = 1.8 / LEVELS, minor = new Path2D(), major = new Path2D();
    for (let r = 0; r < rows - 1; r++) {
      for (let c = 0; c < cols - 1; c++) {
        const a = field[r * cols + c], b = field[r * cols + c + 1], cc = field[(r + 1) * cols + c + 1], d = field[(r + 1) * cols + c];
        const lo = Math.max(-LEVELS, Math.ceil(Math.min(a, b, cc, d) / step));
        const hi = Math.min(LEVELS, Math.floor(Math.max(a, b, cc, d) / step));
        for (let li = lo; li <= hi; li++) contour(li % 5 === 0 ? major : minor, c * CELL, r * CELL, CELL, a, b, cc, d, li * step);
      }
    }
    ctx.lineCap = ctx.lineJoin = 'round';
    ctx.strokeStyle = ink; ctx.globalAlpha = 0.13; ctx.lineWidth = 1; ctx.stroke(minor);
    ctx.strokeStyle = signal; ctx.globalAlpha = 0.45; ctx.lineWidth = 1.4; ctx.stroke(major);
    ctx.globalAlpha = 1;
    // Fade toward the hero's foot, in the canvas (a CSS mask re-composites the whole canvas every frame).
    ctx.globalCompositeOperation = 'destination-out';
    ctx.fillStyle = fade ??= (() => { const g = ctx.createLinearGradient(0, h * 0.55, 0, h); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,1)'); return g; })();
    ctx.fillRect(0, h * 0.55, w, h * 0.45);
    ctx.globalCompositeOperation = 'source-over';
  };

  // The canvas reaches up behind the nav, beyond the host's box: measure the canvas itself.
  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    w = rect.width; h = rect.height;
    // Faint 1px lines need no more than ~4 million backing pixels; caps the cost on 4K screens.
    dpr = Math.max(1, Math.min(devicePixelRatio || 1, 2, Math.sqrt(4e6 / Math.max(1, w * h))));
    fade = null;
    const cw = Math.max(1, Math.round(w * dpr)), ch = Math.max(1, Math.round(h * dpr));
    if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch; }
    draw();
  };

  const playing = () => inView && !document.hidden && !reduced();
  let last = 0, waited = 0;
  const tick = (now: number) => {
    const delta = Math.min(64, now - last); last = now; waited += delta;
    if (waited >= 33) { // ~30 fps is plenty for slow terrain
      time += waited; waited = 0;
      pointer.sx += (pointer.x - pointer.sx) * 0.14;
      pointer.sy += (pointer.y - pointer.sy) * 0.14;
      pointer.raise += (pointer.target - pointer.raise) * 0.09;
      ripples = ripples.filter((rp) => time - rp.start < 2700);
      draw();
    }
    frame = requestAnimationFrame(tick);
  };
  const sync = () => {
    cancelAnimationFrame(frame); frame = 0;
    if (playing()) { last = performance.now(); frame = requestAnimationFrame(tick); } else draw();
  };

  const local = (e: MouseEvent) => { const r = canvas.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  host.addEventListener('pointermove', (e) => {
    if (reduced() || !fine.matches) return; // touch scrolling should not drag a peak around
    const { x, y } = local(e);
    if (!pointer.placed) { pointer.sx = x; pointer.sy = y; pointer.placed = true; }
    pointer.x = x; pointer.y = y; pointer.target = 1;
  });
  host.addEventListener('pointerleave', () => { pointer.target = 0; });
  // A tap or click, never pointerdown: on a phone every swipe that starts on the hero is a pointerdown.
  host.addEventListener('click', (e) => {
    if (reduced() || (e.target as Element).closest('a, button')) return;
    const { x, y } = local(e);
    ripples = [...ripples.slice(-3), { x, y, start: time }];
  });

  readColors();
  new ResizeObserver(resize).observe(host);
  new IntersectionObserver(([en]) => { inView = en.isIntersecting; sync(); }).observe(host);
  document.addEventListener('visibilitychange', sync);
  document.addEventListener('themechange', () => { readColors(); draw(); });
  matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', sync);
  resize();
  // the opening: one ripple leaves the logo as the map spreads out from it (CSS, .topo)
  const mark = document.getElementById('trace-origin')?.getBoundingClientRect(), at = canvas.getBoundingClientRect();
  if (mark && scrollY < 40 && !reduced()) ripples = [{ x: mark.left - at.left, y: mark.top - at.top, start: 0 }];
  sync();
}
