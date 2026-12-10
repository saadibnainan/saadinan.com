// Muted loops play only while on screen and the tab is visible; under reduced motion they wait for the button.
import { reduced } from './env';

export function loops() {
  const figs = [...document.querySelectorAll<HTMLElement>('[data-loop]')];
  if (!figs.length) return;
  const state = new Map<HTMLVideoElement, { user: 'play' | 'pause' | null; visible: boolean }>();

  const sync = (fig: HTMLElement, v: HTMLVideoElement) => {
    const btn = fig.querySelector<HTMLButtonElement>('[data-loop-toggle]');
    const playing = !v.paused;
    fig.toggleAttribute('data-playing', playing);
    if (btn) btn.setAttribute('aria-label', playing ? btn.dataset.pause! : btn.dataset.play!);
  };
  const want = (v: HTMLVideoElement) => {
    const s = state.get(v)!;
    if (document.hidden || !s.visible) return false;
    if (s.user) return s.user === 'play';
    return !reduced();
  };
  const apply = (_fig: HTMLElement, v: HTMLVideoElement) => {
    if (want(v)) v.play().catch(() => {}); else v.pause();
  };

  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      const fig = e.target as HTMLElement;
      const v = fig.querySelector('video')!;
      state.get(v)!.visible = e.isIntersecting;
      apply(fig, v);
    }
  }, { threshold: 0.35 });

  for (const fig of figs) {
    const v = fig.querySelector('video');
    if (!v) continue;
    state.set(v, { user: null, visible: false });
    const btn = fig.querySelector<HTMLButtonElement>('[data-loop-toggle]');
    if (btn) {
      btn.hidden = false;
      btn.addEventListener('click', () => {
        const s = state.get(v)!;
        s.user = v.paused ? 'play' : 'pause';
        apply(fig, v);
      });
    }
    v.addEventListener('play', () => sync(fig, v));
    v.addEventListener('pause', () => sync(fig, v));
    io.observe(fig);
  }
  document.addEventListener('visibilitychange', () => {
    for (const fig of figs) { const v = fig.querySelector('video'); if (v) apply(fig, v); }
  });
}
