// The signature: one PCB trace leaves the lower pad of the "n" in the nav mark, drops into the left gutter
// and runs down the page past a pad at every section, ending at the email address.
// It draws itself as you scroll; its head follows the scroll on a spring (physics, not an easing curve).
// Reduced motion: drawn in full, every pad lit. No JS: no trace, nothing lost.
import { reduced } from './env';
import { spring } from './spring';

type Pt = { x: number; y: number };
const NS = 'http://www.w3.org/2000/svg';

export function trace() {
  const board = document.querySelector<HTMLElement>('[data-board]');
  if (!board) return;
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('class', 'trace');
  svg.setAttribute('aria-hidden', 'true');
  const base = document.createElementNS(NS, 'path');
  base.setAttribute('class', 'trace-base');
  const live = document.createElementNS(NS, 'path');
  live.setAttribute('class', 'trace-live');
  const spark = document.createElementNS(NS, 'path');
  spark.setAttribute('class', 'trace-spark');
  // the experience list hangs on a branch of the same trace, one pad per entry
  const twig = document.createElementNS(NS, 'path'), twigLive = document.createElementNS(NS, 'path');
  twig.setAttribute('class', 'trace-base');
  twigLive.setAttribute('class', 'trace-live');
  svg.append(twig, twigLive, base, live, spark);
  board.prepend(svg);

  let pts: Pt[] = [];
  let cum: number[] = [];
  let total = 1;
  let pads: { el: SVGCircleElement; len: number }[] = [];
  let branch: { y0: number; run: number; len: number; pads: { el: SVGCircleElement; at: number }[] } | null = null;

  const build = () => {
    // 1 at the default root size; larger when the layout scales up (4K screens) or the reader's font size is larger
    const u = parseFloat(getComputedStyle(document.documentElement).fontSize) / 16 || 1;
    const b = board.getBoundingClientRect();
    const top = b.top + scrollY;
    const container = board.querySelector<HTMLElement>('.container');
    if (!container) return;
    const cs = getComputedStyle(container);
    const cRect = container.getBoundingClientRect();
    const railX = Math.round(cRect.left - b.left + parseFloat(cs.paddingLeft) / 2);
    const origin = document.getElementById('trace-origin');
    // While the nav is a capsule the mark sits elsewhere; the trace keeps leaving the mark's resting
    // place (its pad is at 48/64 of the mark, and the mark starts at the container's content edge).
    const mark = origin?.closest('svg');
    const oRect = origin?.getBoundingClientRect();
    const ox = !oRect ? railX
      : document.querySelector('.nav[data-capsule]') && mark
        ? cRect.left - b.left + parseFloat(cs.paddingLeft) + mark.getBoundingClientRect().width * 0.75
        : oRect.left + oRect.width / 2 - b.left;

    // The nav is transparent, so the trace starts at the pad itself, up in the nav, not at the board's top.
    // Measured at rest (the nav sits right above the board, the mark centred in it, its pad at 48/64), so
    // it holds while the nav is a capsule too.
    const nav = document.querySelector<HTMLElement>('.nav');
    const oy = nav && mark ? -nav.offsetHeight / 2 + mark.getBoundingClientRect().height * 0.25 : 0;

    // route: down from the logo pad, a 45° jog into the rail, then straight down
    const jog = Math.abs(ox - railX);
    pts = [{ x: ox, y: oy }, { x: ox, y: 24 * u }, { x: railX, y: 24 * u + jog }];
    const targets = [...board.querySelectorAll<HTMLElement>('[data-pad]')].map((el) => {
      // a sticky head that is stuck reports where it is stuck; its grid's top is where it belongs
      const r = getComputedStyle(el).position === 'sticky' ? el.parentElement!.getBoundingClientRect() : el.getBoundingClientRect();
      return Math.round(r.top + scrollY - top + Math.min(r.height / 2, 36 * u));
    });
    const end = board.querySelector<HTMLElement>('.close-address');
    let endY = targets[targets.length - 1] ?? b.height;
    let endX = railX;
    if (end) {
      const r = end.getBoundingClientRect();
      endY = Math.round(r.bottom + scrollY - top - 6);
      endX = Math.round(r.left - b.left - 10);
    }
    pts.push({ x: railX, y: endY });
    if (endX - railX > 4) pts.push({ x: endX, y: endY });

    cum = [0];
    for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y));
    total = cum[cum.length - 1] || 1;
    const d = 'M' + pts.map((p) => `${p.x} ${p.y}`).join('L');
    base.setAttribute('d', d);
    live.setAttribute('d', d);
    live.style.strokeDasharray = `${total}`;
    spark.setAttribute('d', d);

    pads.forEach((p) => p.el.remove());
    pads = [...targets.filter((y) => y < endY), endY].map((y, i, arr) => {
      const c = document.createElementNS(NS, 'circle');
      c.setAttribute('class', 'trace-pad');
      c.setAttribute('r', String((i === arr.length - 1 ? 6 : 5) * u));
      c.setAttribute('cx', String(i === arr.length - 1 ? (pts[pts.length - 1].x) : railX));
      c.setAttribute('cy', String(y));
      svg.append(c);
      return { el: c, len: lengthAtY(y) };
    });
    branch?.pads.forEach((p) => p.el.remove());
    branch = null;
    const list = board.querySelector<HTMLElement>('.exp-list');
    const lr = list?.getBoundingClientRect();
    const bx = lr ? Math.round(lr.left - b.left - 24 * u) : 0;
    if (list && lr && bx - railX > 120 * u) {
      const y0 = Math.round(lr.top + scrollY - top - 44 * u), c = 16 * u;
      const rows = [...list.children].map((el) => Math.round(el.getBoundingClientRect().top + scrollY - top + 15 * u));
      const run = bx - c - railX + c * Math.SQRT2;
      const bd = `M${railX} ${y0}H${bx - c}L${bx} ${y0 + c}V${rows[rows.length - 1]}`;
      const len = run + rows[rows.length - 1] - y0 - c;
      twig.setAttribute('d', bd);
      twigLive.setAttribute('d', bd);
      twigLive.style.strokeDasharray = `${len}`;
      branch = { y0, run, len, pads: rows.map((y, i) => {
        const el = document.createElementNS(NS, 'circle');
        el.setAttribute('class', i === 0 ? 'trace-pad trace-now' : 'trace-pad');
        el.setAttribute('r', String(5 * u)); el.setAttribute('cx', String(bx)); el.setAttribute('cy', String(y));
        svg.append(el);
        return { el, at: run + y - y0 - c };
      }) };
    } else { twig.removeAttribute('d'); twigLive.removeAttribute('d'); }
    // the end pad sits at the end of the path
    if (pads.length) pads[pads.length - 1].len = total;
  };

  // length along the path where it first reaches depth y (the path only ever goes down or sideways)
  const lengthAtY = (y: number) => {
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1], b = pts[i];
      if (y <= b.y && b.y !== a.y) return cum[i - 1] + (Math.hypot(b.x - a.x, b.y - a.y) * Math.max(0, y - a.y)) / (b.y - a.y);
      if (y <= b.y) return cum[i - 1];
    }
    return total;
  };

  const draw = (len: number) => {
    live.style.strokeDashoffset = `${Math.max(0, total - len)}`;
    for (const p of pads) p.el.toggleAttribute('data-lit', len >= p.len - 1);
    if (branch) {
      // the head's depth on the rail; the branch crosses quickly, then keeps pace with the head
      const past = pts[2].y + len - cum[2] - branch.y0, cross = 90;
      const on = Math.min(branch.len, past <= 0 ? 0 : past < cross ? (past / cross) * branch.run : branch.run + (past - cross) * 1.35);
      twigLive.style.strokeDashoffset = `${branch.len - on}`;
      for (const p of branch.pads) p.el.toggleAttribute('data-lit', on >= p.at - 1);
    }
  };
  const s = spring(draw, { stiffness: 120, damping: 22 });

  const target = () => {
    const top = board.getBoundingClientRect().top;
    // the trace's head rides at 62% of the viewport; at the bottom of the page it reaches the end
    const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
    return atEnd ? total : lengthAtY(innerHeight * 0.62 - top);
  };

  const refresh = () => {
    build();
    if (reduced()) { draw(total); return; }
    // the opening: from the top of the page the trace leaves the logo and runs to its place
    if (performance.now() < opening) s.to(target()); else s.set(target());
  };
  const opening = !reduced() && scrollY < 40 ? performance.now() + 1400 : 0;
  if (opening) s.set(0);
  refresh();

  // A signal: when the address is copied or the form is sent, a light runs the visible stretch of the trace
  // into its last pad.
  document.addEventListener('trace:pulse', () => {
    if (reduced() || !spark.animate) return;
    const len = 90, from = Math.max(0, total - innerHeight);
    spark.style.strokeDasharray = `${len} ${total + len}`;
    spark.animate([{ strokeDashoffset: len - from, opacity: 1 }, { strokeDashoffset: len - total, opacity: 1, offset: 0.85 }, { strokeDashoffset: -total, opacity: 0 }], { duration: 900, easing: 'cubic-bezier(0.65, 0, 0.35, 1)' });
    pads[pads.length - 1]?.el.animate([{ transform: 'scale(1)' }, { transform: 'scale(2.2)' }, { transform: 'scale(1)' }], { delay: 720, duration: 420, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' });
  });

  if (!reduced()) {
    let ticking = false;
    addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => { s.to(target()); ticking = false; });
    }, { passive: true });
  }
  let rt = 0;
  const later = () => { clearTimeout(rt); rt = window.setTimeout(refresh, 120); };
  new ResizeObserver(later).observe(board);
  addEventListener("resize", later);
  addEventListener("load", later);
  document.fonts?.ready.then(refresh);
}
