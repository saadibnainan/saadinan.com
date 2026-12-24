// Small controls: theme switch, the capsule nav on scroll, copy buttons.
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

// The bar scrolls away with the page; once it is fully out of view the same row is pinned as a floating
// capsule (like secondpostcode.com), so there is never a second copy of the links and nothing reshapes in
// view. A 24px band between "off" and "on" stops it flickering when the scroll rests near the edge.
export function navScroll() {
  const nav = document.querySelector<HTMLElement>('.nav');
  if (!nav) return;
  let ticking = false;
  let barH = nav.offsetHeight;
  const update = () => {
    const y = window.scrollY;
    const on = nav.hasAttribute('data-capsule');
    if (!on) barH = nav.offsetHeight;
    const want = on ? y > barH : y > barH + 24;
    if (want !== on) {
      if (want) nav.style.setProperty('--nav-hold', `${barH}px`);
      nav.toggleAttribute('data-capsule', want);
    }
    ticking = false;
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener('resize', () => { if (!nav.hasAttribute('data-capsule')) barH = nav.offsetHeight; }, { passive: true });
  update();
}

export function copyButtons() {
  document.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach((btn) => {
    const original = btn.textContent;
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.copy!);
        btn.textContent = btn.dataset.done ?? original;
        if ('pulse' in btn.dataset) document.dispatchEvent(new CustomEvent('trace:pulse'));
        setTimeout(() => { btn.textContent = original; }, 2000);
      } catch {
        // The browser refused: select the text so a long-press or Ctrl+C finishes the job.
        const target = btn.dataset.select ? document.querySelector(btn.dataset.select) : null;
        if (target) { const r = document.createRange(); r.selectNodeContents(target); const s = getSelection(); s?.removeAllRanges(); s?.addRange(r); }
      }
    });
  });
}
