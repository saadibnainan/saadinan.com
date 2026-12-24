// The PlotaViz demo's pickers. The other charts load when the section comes near, and each chart draws
// itself when it is first seen or picked (CSS, site.css "Demo"; still under reduced motion).
import type { DemoSet } from '../lib/chart';

export function demo() {
  const root = document.querySelector<HTMLElement>('[data-demo]');
  if (!root) return;
  const q = <T extends HTMLElement>(s: string) => root.querySelector<T>(s)!;
  const words = JSON.parse(root.dataset.words!) as { types: Record<string, string>; kinds: Record<string, string> };
  const chart = q('[data-demo-chart]'), why = q('[data-demo-why]'), code = q('[data-demo-code]');
  const cols = q('[data-demo-cols]'), list = q('[data-demo-charts]'), copyBtn = q<HTMLButtonElement>('[data-demo-copy]');
  const el = (tag: string, cls = '', text = '') => { const e = document.createElement(tag); if (cls) e.className = cls; e.textContent = text; return e; };

  let loading: Promise<{ sets: DemoSet[]; draw: typeof import('../lib/chart').drawChart }> | null = null;
  const load = () => (loading ??= Promise.all([import('../data/plotaviz-demo.json'), import('../lib/chart')])
    .then(([d, c]) => ({ sets: d.default.sets as unknown as DemoSet[], draw: c.drawChart }))
    .catch((e) => { loading = null; throw e; }));
  const picked = (name: string) => Number(root.querySelector<HTMLInputElement>(`input[name="${name}"]:checked`)?.value ?? 0);

  const show = async (newFile: boolean) => {
    const { sets, draw } = await load();
    const set = sets[picked('demo-file')];
    if (newFile) {
      list.replaceChildren(...set.charts.map((c, i) => {
        const label = el('label', 'pick');
        const input = document.createElement('input');
        Object.assign(input, { type: 'radio', name: 'demo-chart', value: String(i), checked: i === 0 });
        label.append(input, el('span', '', words.kinds[c.chart]), el('span', 'pick-score', `${c.score}%`));
        return label;
      }));
    }
    const c = set.charts[picked('demo-chart')];
    cols.replaceChildren(...Object.entries(set.types).map(([name, type]) => {
      const li = el('li');
      li.toggleAttribute('data-on', c.uses.includes(name));
      li.append(el('span', '', name), ' ', el('span', 'demo-type', words.types[type]));
      return li;
    }));
    chart.innerHTML = draw(c); // our own exported data, escaped in chart.ts
    chart.setAttribute('aria-label', c.title);
    why.textContent = c.why;
    code.textContent = c.code;
    copyBtn.dataset.copy = c.code;
  };
  root.addEventListener('change', (e) => {
    const name = (e.target as HTMLInputElement).name;
    if (name === 'demo-file' || name === 'demo-chart') show(name === 'demo-file').catch(() => {});
  });
  root.querySelectorAll<HTMLElement>('[data-demo-pick]').forEach((f) => { f.hidden = false; });

  if (!('IntersectionObserver' in window)) { root.setAttribute('data-seen', ''); return; }
  const near = new IntersectionObserver(([e]) => { if (e.isIntersecting) { near.disconnect(); load().catch(() => {}); } }, { rootMargin: '600px 0px' });
  near.observe(root);
  const seen = new IntersectionObserver(([e]) => { if (e.isIntersecting) { seen.disconnect(); root.setAttribute('data-seen', ''); } }, { threshold: 0.35 });
  seen.observe(chart);
}
