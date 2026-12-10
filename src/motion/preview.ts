// "More work": pointing at a row (hover or keyboard focus) brings its plate up in the sticky pane.
// The plate rises on a spring; its loop plays only while it is the one shown.
import { reduced, finePointer } from './env';
import { spring } from './spring';

export function preview() {
  const list = document.querySelector('.more-list');
  const stage = document.querySelector<HTMLElement>('.more-stage');
  if (!list || !stage || getComputedStyle(stage.parentElement!).display === 'none') return;
  const rows = [...list.querySelectorAll<HTMLElement>('[data-preview]')];
  const plates = new Map([...stage.querySelectorAll<HTMLElement>('[data-plate]')].map((p) => [p.dataset.plate!, p]));
  let current = [...plates.values()].find((p) => p.hasAttribute('data-active'))?.dataset.plate ?? rows[0]?.dataset.preview;
  rows.find((r) => r.dataset.preview === current)?.setAttribute('data-active', '');
  const s = spring((y) => { const p = current ? plates.get(current) : null; if (p) p.style.transform = `translateY(${y}px)`; });

  const show = (slug: string) => {
    if (slug === current) return;
    const prev = current ? plates.get(current) : null;
    if (prev) { prev.removeAttribute('data-active'); prev.style.transform = ''; prev.querySelector('video')?.pause(); }
    rows.forEach((r) => r.toggleAttribute('data-active', r.dataset.preview === slug));
    current = slug;
    const next = plates.get(slug);
    if (!next) return;
    next.setAttribute('data-active', '');
    const v = next.querySelector('video');
    if (v && !reduced()) v.play().catch(() => {});
    if (!reduced()) { s.set(18); s.to(0); }
  };

  for (const r of rows) {
    if (finePointer()) r.addEventListener('pointerenter', () => show(r.dataset.preview!));
    r.addEventListener('focusin', () => show(r.dataset.preview!));
  }
  // pause the pane's loop when the section leaves the screen
  new IntersectionObserver(([e]) => {
    const v = current ? plates.get(current)?.querySelector('video') : null;
    if (!v) return;
    if (e.isIntersecting && !reduced()) v.play().catch(() => {}); else v.pause();
  }, { threshold: 0.2 }).observe(stage);
}
