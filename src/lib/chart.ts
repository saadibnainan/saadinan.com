// Draws one exported PlotaViz chart (src/data/plotaviz-demo.json) as HTML. Pure strings, so the build renders
// the first chart into the page and the browser redraws the others with the same code.
// The marks stretch with their box (non-scaling strokes); the labels are HTML, so they stay readable on phones.
export type Mark = { k: 'line' | 'dots' | 'bar' | 'box' | 'area' | 'rule'; s: number; d: string };
export type Chart = {
  chart: string; score: number; uses: string[]; why: string; code: string; title: string; x: string; y: string;
  xt: [number, string][]; yt: [number, string][]; legend: [number, string][]; marks: Mark[];
};
export type DemoSet = { file: string; types: Record<string, string>; charts: Chart[] };

export const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

export function drawChart(c: Chart): string {
  const trend = c.legend.find(([, label]) => label === 'trend')?.[0];
  const cls = (s: number) => (s < 0 || s === trend ? 'dc-n' : `dc-s${s}`);
  const legend = c.legend.map(([s, label]) => `<li class="${cls(s)}">${esc(label)}</li>`).join('');
  const yt = c.yt.map(([at, label]) => `<i class="dc-g" style="top:${at}%"></i><span class="dc-y" style="top:${at}%">${esc(label)}</span>`).join('');
  const xt = c.xt.map(([at, label], i) => `<span class="dc-x${c.xt.length > 4 && i % (c.xt.length > 7 ? 4 : 2) ? ' dc-alt' : ''}" style="left:${at}%">${esc(label)}</span>`).join('');
  const marks = c.marks.map((m) => `<path class="dc-${m.k} ${cls(m.s)}" d="${m.d}"/>`).join('');
  return `<p class="dc-title">${esc(c.title)}</p>`
    + (legend ? `<ul class="dc-legend" role="list">${legend}</ul>` : '')
    + `<div class="dc-plot dc-as-${c.chart}">${yt}${xt}<svg class="dc-marks" viewBox="0 0 1000 600" preserveAspectRatio="none">${marks}</svg></div>`
    + `<p class="dc-axes"><span>${esc(c.y)}</span><span>${esc(c.x)}</span></p>`;
}
