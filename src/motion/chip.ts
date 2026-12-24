// "What I work with" as a chip: picking a skill lights its pin and routes a trace to every project that uses it;
// pointing at a project lights the skills it uses. The same facts are in the text (screen readers, no JS).
import { reduced } from './env';

const NS = 'http://www.w3.org/2000/svg';

export function chip() {
  const root = document.querySelector<HTMLElement>('[data-chip]');
  const svg = root?.querySelector<SVGSVGElement>('.chip-wires');
  if (!root || !svg) return;
  const pins = [...root.querySelectorAll<HTMLButtonElement>('[data-uses]')];
  const dies = [...root.querySelectorAll<HTMLElement>('[data-die]')];
  const uses = (p: HTMLElement) => p.dataset.uses!.split('|');
  let picked: HTMLElement | null = pins[0] ?? null, shown: HTMLElement | null = null;

  const wire = (pin: HTMLElement, die: HTMLElement, lane: number) => {
    const o = root.getBoundingClientRect(), a = pin.getBoundingClientRect(), b = die.getBoundingClientRect();
    const left = a.left < b.left;
    const x1 = (left ? a.right + 14 : a.left - 14) - o.left, y1 = a.top + a.height / 2 - o.top;
    const x2 = (left ? b.left : b.right) - o.left, y2 = b.top + b.height / 2 - o.top;
    const dir = left ? 1 : -1, dy = y2 - y1, run = Math.abs(x2 - x1);
    // board routing: straight out of the pin, a 45° bend each side of a vertical run, straight into the project
    const c = Math.min(10, Math.abs(dy) / 2), up = Math.sign(dy) || 1;
    const vx = x1 + dir * Math.max(c, run - 18 - lane * 9);
    const path = document.createElementNS(NS, 'path');
    path.setAttribute('d', `M${x1} ${y1}H${vx - dir * c}L${vx} ${y1 + up * c}V${y2 - up * c}L${vx + dir * c} ${y2}H${x2}`);
    svg.append(path);
    if (reduced()) return;
    const len = path.getTotalLength();
    path.style.strokeDasharray = `${len}`;
    path.animate([{ strokeDashoffset: len }, { strokeDashoffset: 0 }], { duration: 420, delay: lane * 50, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', fill: 'backwards' });
  };

  const show = (el: HTMLElement | null, force = false) => {
    if (el === shown && !force) return;
    shown = el;
    const pair: [HTMLElement, HTMLElement][] = [];
    if (el) for (const p of pins) for (const d of dies) if ((p === el || d === el) && uses(p).includes(d.dataset.die!)) pair.push([p, d]);
    pins.forEach((p) => p.toggleAttribute('data-on', p === el || pair.some(([a]) => a === p)));
    dies.forEach((d) => d.toggleAttribute('data-on', d === el || pair.some(([, b]) => b === d)));
    svg.replaceChildren();
    if (getComputedStyle(svg).display !== 'none') pair.forEach(([p, d], i) => wire(p, d, i));
  };
  const pick = (p: HTMLElement) => {
    picked = p;
    pins.forEach((q) => q.setAttribute('aria-pressed', String(q === p)));
    show(p);
  };

  for (const el of [...pins, ...dies]) {
    el.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') show(el); });
    el.addEventListener('focus', () => { if (el.matches(':focus-visible')) show(el); });
    el.addEventListener('blur', () => show(picked));
  }
  pins.forEach((p) => p.addEventListener('click', () => pick(p)));
  root.addEventListener('pointerleave', () => show(picked));
  new ResizeObserver(() => { if (shown) show(shown, true); }).observe(root);
  // the first skill lights itself as the section arrives, so the chip explains what it does
  const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); if (!shown && picked) pick(picked); } }, { threshold: 0.35 });
  io.observe(root);
}
