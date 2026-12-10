// Mounts a Hairline figure (written in the hairline-create format) into a
// [data-figure] element. The figure file calls the global hairline({...}) and
// reads the global HL, as on the skill's bench; this host supplies both.
import { HL } from './kernel.js';

type Fig = {
  name: string; means: string; range: [number, number, number];
  mount: (ctx: { stage: HTMLElement; svg: SVGSVGElement; read: { textContent: string } }, value: number) => { destroy(): void };
};

const stage = document.querySelector<HTMLElement>('[data-figure]');
if (stage) {
  const g = globalThis as unknown as { HL: unknown; hairline: (f: Fig) => void };
  g.HL = HL;
  g.hairline = (fig) => {
    HL.inject(document);
    stage.setAttribute('data-hairline', fig.name);
    stage.setAttribute('role', 'img');
    stage.setAttribute('aria-label', stage.dataset.label || fig.means);
    const svg = HL.mk('svg', { viewBox: '0 0 400 320', 'aria-hidden': 'true' }, stage);
    const read = { textContent: 'rest' };
    fig.mount({ stage, svg, read }, fig.range[1]);
    stage.hidden = false;
  };
  import('./breadboard.js');
}
