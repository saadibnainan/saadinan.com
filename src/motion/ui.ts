// Small controls: theme switch, nav hairline and capsule on scroll, copy buttons.
export function themeToggle() {
  const btn = document.querySelector<HTMLButtonElement>('[data-theme-toggle]');
  if (!btn) return;
  const root = document.documentElement;
  const label = () => { btn.setAttribute('aria-label', root.dataset.theme === 'dark' ? btn.dataset.labelLight! : btn.dataset.labelDark!); };
  label();
  btn.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('theme', root.dataset.theme); } catch {}
    document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')?.setAttribute('content', root.dataset.theme === 'light' ? '#f0eee9' : '#151310');
    label();
    document.dispatchEvent(new CustomEvent('themechange'));
  });
}

// From the first scroll the bar lifts into a floating capsule (like secondpostcode.com): the same nav, restyled,
// so there is never a second copy of the links. data-settled marks that it has been a capsule once, so
// the bar's return animation plays on the way back up but not on first load.
export function navScroll() {
  const nav = document.querySelector<HTMLElement>('.nav');
  if (!nav) return;
  let ticking = false;
  const update = () => {
    const y = window.scrollY;
    nav.toggleAttribute('data-scrolled', y > 8);
    const cap = y > 8; // the bar is transparent, so content must never slide under it: capsule from the first scroll
    if (cap !== nav.hasAttribute('data-capsule')) {
      nav.toggleAttribute('data-capsule', cap);
      if (cap) nav.setAttribute('data-settled', '');
    }
    ticking = false;
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  update();
}

export function copyButtons() {
  document.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach((btn) => {
    const original = btn.textContent;
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.copy!);
        btn.textContent = btn.dataset.done ?? original;
        setTimeout(() => { btn.textContent = original; }, 2000);
      } catch {
        // The browser refused: select the text so a long-press or Ctrl+C finishes the job.
        const target = btn.dataset.select ? document.querySelector(btn.dataset.select) : null;
        if (target) { const r = document.createRange(); r.selectNodeContents(target); const s = getSelection(); s?.removeAllRanges(); s?.addRange(r); }
      }
    });
  });
}
