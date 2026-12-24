// Contact form: checks fields in place, loads Turnstile only once someone starts filling in the form
// (so browsing the site loads nothing from Cloudflare's challenge host), then posts by fetch.
type Msg = Record<'required' | 'email' | 'tooLong' | 'captcha' | 'rate' | 'server' | 'sending' | 'sent' | 'send', string>;
declare global {
  interface Window { turnstile?: { render: (el: HTMLElement, o: Record<string, unknown>) => string; reset: (id?: string) => void; getResponse: (id?: string) => string | undefined } }
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function contactForm() {
  const form = document.querySelector<HTMLFormElement>('[data-contact]');
  if (!form) return;
  const msg: Msg = JSON.parse(form.dataset.msg!);
  const status = form.querySelector<HTMLElement>('[data-status]')!;
  const submit = form.querySelector<HTMLButtonElement>('[data-submit]')!;
  const box = form.querySelector<HTMLElement>('[data-turnstile]')!;
  let widget: string | undefined;
  let loading: Promise<void> | null = null;

  const loadTurnstile = () => {
    if (loading) return loading;
    loading = new Promise<void>((resolve, reject) => {
      const s = document.createElement('script');
      s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
      s.async = true;
      s.onload = () => {
        widget = window.turnstile?.render(box, {
          sitekey: form.dataset.sitekey,
          theme: document.documentElement.dataset.theme === 'light' ? 'light' : 'dark',
          language: document.documentElement.lang,
          appearance: 'interaction-only',
        });
        resolve();
      };
      s.onerror = () => reject(new Error('turnstile'));
      document.head.append(s);
    });
    return loading;
  };
  // Only a field counts as starting: picking a role up the page moves focus to the form's heading, not into it.
  form.addEventListener('focusin', (e) => { if ((e.target as Element).matches('input, select, textarea')) loadTurnstile().catch(() => {}); });

  // "Open to": a role link selects its topic here; the link itself does the scrolling.
  const topic = form.querySelector<HTMLSelectElement>('#cf-role');
  document.querySelectorAll<HTMLAnchorElement>('[data-role]').forEach((a) => a.addEventListener('click', () => {
    if (!topic) return;
    topic.selectedIndex = Number(a.dataset.role);
    const field = topic.closest('.field')!;
    field.removeAttribute('data-picked');
    void (field as HTMLElement).offsetWidth; // restart the mark when another role is picked
    field.setAttribute('data-picked', '');
    // after the browser's own jump to #write, which would clear the focus again
    setTimeout(() => form.querySelector<HTMLElement>('.form-head')?.focus({ preventScroll: true }), 60);
  }));

  const setErr = (el: HTMLInputElement | HTMLTextAreaElement, text: string) => {
    const out = form.querySelector<HTMLElement>(`#${el.id}-err`);
    if (out) out.textContent = text;
    el.setAttribute('aria-invalid', text ? 'true' : 'false');
  };
  const check = (el: HTMLInputElement | HTMLTextAreaElement) => {
    const v = el.value.trim();
    if (el.required && !v) return msg.required;
    if (el.type === 'email' && v && !EMAIL.test(v)) return msg.email;
    if (el.name === 'message' && v.length > 2000) return msg.tooLong;
    return '';
  };
  const fields = [...form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input[required], textarea[required]')];
  fields.forEach((el) => el.addEventListener('blur', () => { if (el.value) setErr(el, check(el)); }));
  fields.forEach((el) => el.addEventListener('input', () => { if (el.getAttribute('aria-invalid') === 'true') setErr(el, check(el)); }));

  const say = (text: string, kind: 'ok' | 'err' | '' = '') => { status.textContent = text; status.dataset.kind = kind; };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    let first: HTMLElement | null = null;
    for (const el of fields) { const m = check(el); setErr(el, m); if (m && !first) first = el; }
    if (first) { first.focus(); return; }
    try { await loadTurnstile(); } catch { say(msg.captcha, 'err'); return; }
    const token = window.turnstile?.getResponse(widget);
    if (!token) { say(msg.captcha, 'err'); return; }

    submit.disabled = true;
    const spin = setTimeout(() => { submit.textContent = msg.sending; }, 200);
    say('');
    try {
      const body = new FormData(form);
      body.set('cf-turnstile-response', token);
      const res = await fetch(form.action, { method: 'POST', body, headers: { accept: 'application/json' } });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (res.ok && data.ok) {
        form.setAttribute('data-sent', '');
        say(msg.sent, 'ok');
        document.dispatchEvent(new CustomEvent('trace:pulse'));
        document.dispatchEvent(new CustomEvent('avatar:nod'));
        status.focus?.();
      } else {
        say(data.error === 'rate' ? msg.rate : data.error === 'captcha' ? msg.captcha : msg.server, 'err');
        window.turnstile?.reset(widget);
      }
    } catch {
      say(msg.server, 'err');
    } finally {
      clearTimeout(spin);
      submit.disabled = false;
      submit.textContent = msg.send;
    }
  });
}
