// saadinan.com Worker. Static assets serve every page; this script only answers /api/* (run_worker_first).
// POST /api/contact: honeypot, size and origin checks, rate limit, Turnstile siteverify, then two emails via Resend:
// the notification to hi@saadinan.com, and (only once that is sent) a short confirmation to the visitor.
// Nothing is stored here: the message exists only in the email that reaches hi@saadinan.com.
import { ownerMail, visitorMail, type Lang } from './mail';

interface Env {
  ASSETS: Fetcher;
  CONTACT_LIMIT: RateLimit;
  RESEND_API_KEY: string;
  TURNSTILE_SECRET: string;
  MAIL_TO: string;
  MAIL_FROM: string;
  ALLOWED_ORIGINS: string;
}

type Fail = 'method' | 'origin' | 'size' | 'invalid' | 'captcha' | 'rate' | 'server';
const MAX_BODY = 16_384;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default {
  async fetch(req: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(req.url);
    if (url.hostname === 'www.saadinan.com') { url.hostname = 'saadinan.com'; return Response.redirect(url.toString(), 301); }
    if (url.pathname === '/api/contact' || url.pathname === '/api/contact/') return contact(req, env, ctx);
    if (url.pathname.startsWith('/api/')) return new Response('Not found', { status: 404 });
    return env.ASSETS.fetch(req);
  },
} satisfies ExportedHandler<Env>;

async function send(env: Env, payload: Record<string, unknown>, key: string) {
  return fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { authorization: `Bearer ${env.RESEND_API_KEY}`, 'content-type': 'application/json', 'idempotency-key': key },
    body: JSON.stringify(payload),
  }).catch(() => null);
}

async function contact(req: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
  const wantsJson = (req.headers.get('accept') ?? '').includes('application/json');
  let lang: Lang = 'en';
  const reply = (ok: boolean, error?: Fail, status = ok ? 200 : 400) => {
    if (wantsJson) return Response.json(ok ? { ok } : { ok, error }, { status, headers: { 'cache-control': 'no-store' } });
    const path = `${lang === 'de' ? '/de' : ''}/thanks/${ok ? '' : 'error/'}`;
    return new Response(null, { status: 303, headers: { location: path, 'cache-control': 'no-store' } });
  };

  if (req.method !== 'POST') return new Response('Method not allowed', { status: 405, headers: { allow: 'POST' } });
  // Messages travel only over HTTPS (local development excepted).
  const u = new URL(req.url);
  if (u.protocol !== 'https:' && u.hostname !== 'localhost') return reply(false, 'origin', 403);

  const origin = req.headers.get('origin');
  const allowed = env.ALLOWED_ORIGINS.split(',').map((s) => s.trim());
  if (origin && !allowed.includes(origin) && origin !== new URL(req.url).origin) return reply(false, 'origin', 403);

  const len = Number(req.headers.get('content-length') ?? 0);
  if (len > MAX_BODY) return reply(false, 'size', 413);

  let form: FormData;
  try { form = await req.formData(); } catch { return reply(false, 'invalid'); }
  const get = (k: string) => String(form.get(k) ?? '').trim();
  lang = get('lang') === 'de' ? 'de' : 'en';

  // Honeypot filled: answer as if sent, send nothing.
  if (get('website')) return reply(true);

  const ip = req.headers.get('cf-connecting-ip') ?? 'unknown';
  try {
    const { success } = await env.CONTACT_LIMIT.limit({ key: ip });
    if (!success) return reply(false, 'rate', 429);
  } catch { /* the limiter is advisory; Turnstile still guards the send */ }

  const name = get('name').slice(0, 120);
  const email = get('email').slice(0, 200);
  const role = get('role').slice(0, 60);
  const message = get('message');
  if (!name || !EMAIL.test(email) || !message || message.length > 2000) return reply(false, 'invalid');

  const token = get('cf-turnstile-response');
  if (!token) return reply(false, 'captcha');
  const verify = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    body: new URLSearchParams({ secret: env.TURNSTILE_SECRET, response: token, remoteip: ip }),
  }).then((r) => r.json<{ success: boolean }>()).catch(() => ({ success: false }));
  if (!verify.success) return reply(false, 'captcha', 403);

  if (!env.RESEND_API_KEY) return reply(false, 'server', 503);
  const sub = { name, email, role, message, lang };
  const id = crypto.randomUUID();
  const owner = ownerMail(sub);
  const sent = await send(env, { from: env.MAIL_FROM, to: [env.MAIL_TO], reply_to: email, ...owner }, `owner-${id}`);
  if (!sent || !sent.ok) {
    console.error('resend failed', sent?.status, await sent?.text().catch(() => ''));
    return reply(false, 'server', 502);
  }
  // The visitor's copy: fixed text, from Inan, replies go to hi@saadinan.com. A failure here is logged, never shown.
  const address = env.MAIL_FROM.match(/<([^>]+)>/)?.[1] ?? env.MAIL_FROM;
  const visitor = visitorMail(sub);
  ctx.waitUntil(send(env, { from: `Inan <${address}>`, to: [email], reply_to: env.MAIL_TO, ...visitor }, `visitor-${id}`)
    .then(async (r) => { if (!r || !r.ok) console.error('confirmation failed', r?.status, await r?.text().catch(() => '')); }));
  return reply(true);
}
