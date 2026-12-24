// The two pointer effects the owner picked ("crafted, restrained"): primary buttons lean up to 6px toward the
// pointer, and the hero avatar tilts at most 1.5° (its head turns in avatar.ts). Both ride springs, release on leave, and exist only for a
// fine pointer with full motion; touch and reduced motion get still controls.
import { reduced, finePointer } from './env';
import { spring } from './spring';

export function magnetic() {
  if (reduced() || !finePointer()) return;
  document.querySelectorAll<HTMLElement>('.btn-primary').forEach((el) => {
    let tx = 0, ty = 0;
    const paint = () => { el.style.transform = tx || ty ? `translate(${tx}px, ${ty}px)` : ''; };
    const sx = spring((v) => { tx = v; paint(); }, { stiffness: 300, damping: 20 });
    const sy = spring((v) => { ty = v; paint(); }, { stiffness: 300, damping: 20 });
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
      const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
      sx.to(Math.max(-1, Math.min(1, dx)) * 6);
      sy.to(Math.max(-1, Math.min(1, dy)) * 4);
    });
    el.addEventListener('pointerleave', () => { sx.to(0); sy.to(0); });
  });

  const hero = document.querySelector<HTMLElement>('.hero');
  const fig = document.querySelector<HTMLElement>('.hero-stand');
  if (!hero || !fig) return;
  let rx = 0, ry = 0;
  const paint = () => { fig.style.transform = `perspective(1200px) rotateX(${rx}deg) rotateY(${ry}deg)`; };
  const srx = spring((v) => { rx = v; paint(); }, { stiffness: 120, damping: 18 });
  const sry = spring((v) => { ry = v; paint(); }, { stiffness: 120, damping: 18 });
  hero.addEventListener('pointermove', (e) => {
    const r = hero.getBoundingClientRect();
    sry.to(((e.clientX - r.left) / r.width - 0.5) * 3);   // ±1.5°
    srx.to(-((e.clientY - r.top) / r.height - 0.5) * 2);  // ±1°
  });
  hero.addEventListener('pointerleave', () => { srx.to(0); sry.to(0); });
}
