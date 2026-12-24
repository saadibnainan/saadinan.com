// Email templates for the contact form: the notification to Inan and the confirmation to the visitor.
// Table layout with inline styles, because mail clients ignore most CSS. Colours are the brand kit's
// (ink #141312, paper #F0EEE9, brick #B73821); the email is light so it reads the same in every client.
// The confirmation never repeats the visitor's message or any link they typed: anyone can enter any address
// in the form, so the mail a stranger could trigger carries only fixed text and a plain first name.

export type Lang = 'en' | 'de';
export interface Submission { name: string; email: string; role: string; message: string; lang: Lang }
export interface Mail { subject: string; html: string; text: string }

const C = { ink: '#141312', paper: '#F0EEE9', card: '#FFFFFF', muted: '#6B6862', rule: '#E4E1DA', brick: '#B73821' };
const FONT = "'IBM Plex Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";
const LOGO = 'https://media.saadinan.com/mail/mark-192.png';
const SITE = 'https://saadinan.com';

export const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

// A greeting name only if it looks like a name: no links, no markup, at most 40 characters.
export function greetName(name: string): string {
  const n = name.replace(/\s+/g, ' ').trim();
  if (!n || n.length > 40 || /[<>@/\\]|www\.|\.\w{2,}\b|https?:/i.test(n)) return '';
  return n;
}

function shell(lang: Lang, preheader: string, body: string, footer: string) {
  return `<!DOCTYPE html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light"><meta name="supported-color-schemes" content="light"><title>saadinan.com</title>
<style>@media (max-width:480px){.card{padding:28px 22px 24px 22px !important}}</style></head>
<body style="margin:0;padding:0;background:${C.paper};-webkit-text-size-adjust:100%;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${esc(preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${C.paper};">
<tr><td align="center" style="padding:40px 16px;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;">
    <tr><td style="padding:0 4px 20px 4px;">
      <a href="${SITE}" style="text-decoration:none;color:${C.ink};font-family:${FONT};font-size:20px;font-weight:700;letter-spacing:-0.02em;">
        <img src="${LOGO}" width="32" height="32" alt="" style="vertical-align:middle;border:0;border-radius:6px;margin-right:10px;">inan</a>
    </td></tr>
    <tr><td class="card" style="background:${C.card};border-radius:12px;border-top:4px solid ${C.brick};padding:36px 36px 32px 36px;font-family:${FONT};color:${C.ink};font-size:16px;line-height:1.55;">
      ${body}
    </td></tr>
    <tr><td style="padding:20px 4px 0 4px;font-family:${FONT};font-size:13px;line-height:1.5;color:${C.muted};">${footer}</td></tr>
  </table>
</td></tr></table></body></html>`;
}

const btn = (href: string, label: string) =>
  `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:28px 0 0 0;"><tr>
  <td style="background:${C.brick};border-radius:8px;"><a href="${href}" style="display:inline-block;padding:13px 22px;font-family:${FONT};font-size:15px;font-weight:600;color:#FFFFFF;text-decoration:none;">${label}</a></td>
  </tr></table>`;

const row = (label: string, value: string) =>
  `<tr><td style="padding:10px 0;border-bottom:1px solid ${C.rule};font-size:14px;color:${C.muted};width:110px;vertical-align:top;">${label}</td>
  <td style="padding:10px 0;border-bottom:1px solid ${C.rule};font-size:15px;color:${C.ink};vertical-align:top;word-break:break-all;">${value}</td></tr>`;

// To Inan. Reply goes straight to the visitor (reply_to is set by the Worker).
export function ownerMail(s: Submission): Mail {
  const topic = s.role || 'Message';
  const subject = `New message: ${topic}, from ${s.name}`.replace(/[\r\n]+/g, ' ').slice(0, 150);
  const replyHref = `mailto:${encodeURIComponent(s.email)}?subject=${encodeURIComponent(`Re: ${topic}`)}`;
  const body = `
    <h1 style="margin:0 0 6px 0;font-size:22px;line-height:1.3;font-weight:700;letter-spacing:-0.01em;">New message from the website</h1>
    <p style="margin:0 0 24px 0;color:${C.muted};font-size:15px;">Sent with the contact form on saadinan.com${s.lang === 'de' ? ', in German' : ''}.</p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="font-family:${FONT};">
      ${row('Name', esc(s.name))}
      ${row('Email', `<a href="mailto:${esc(s.email)}" style="color:${C.brick};text-decoration:underline;">${esc(s.email)}</a>`)}
      ${row('Topic', esc(topic))}
    </table>
    <div style="margin:24px 0 0 0;padding:20px 22px;background:${C.paper};border-radius:8px;font-size:15px;line-height:1.6;white-space:pre-wrap;word-break:break-word;">${esc(s.message)}</div>
    ${btn(replyHref, `Reply to ${esc(s.name.split(' ')[0] || s.name)}`)}`;
  const footer = `Replying to this email also reaches ${esc(s.email)}. Nothing from the form is stored anywhere else.`;
  const text = `New message from the website\n\nName: ${s.name}\nEmail: ${s.email}\nTopic: ${topic}\nLanguage: ${s.lang}\n\n${s.message}\n\n--\nReplying to this email reaches ${s.email}.`;
  return { subject, html: shell('en', `${s.name}: ${s.message.slice(0, 90)}`, body, footer), text };
}

const COPY = {
  en: {
    subject: 'Thanks for your message',
    pre: 'Your message reached me. I will reply from hi@saadinan.com.',
    hi: (n: string) => (n ? `Hi ${n},` : 'Hi,'),
    p1: 'thank you for getting in touch through my website. Your message has reached me, and I will reply personally from hi@saadinan.com as soon as I can.',
    p2: 'If you want to add something in the meantime, simply reply to this email.',
    sign: 'Best regards,',
    cta: 'Visit saadinan.com',
    foot: 'You are receiving this email because this address was entered in the contact form on saadinan.com. If that was not you, you can ignore it; nothing else will follow.',
    imp: 'Legal notice',
    impHref: `${SITE}/impressum/`,
    privacy: 'Privacy',
    privacyHref: `${SITE}/privacy/`,
  },
  de: {
    subject: 'Danke für Ihre Nachricht',
    pre: 'Ihre Nachricht ist angekommen. Ich antworte von hi@saadinan.com.',
    hi: (n: string) => (n ? `Hallo ${n},` : 'Guten Tag,'),
    p1: 'vielen Dank für Ihre Nachricht über meine Website. Sie ist bei mir angekommen, und ich antworte Ihnen persönlich von hi@saadinan.com, so bald ich kann.',
    p2: 'Wenn Sie in der Zwischenzeit etwas ergänzen möchten, antworten Sie einfach auf diese E-Mail.',
    sign: 'Viele Grüße',
    cta: 'saadinan.com besuchen',
    foot: 'Sie erhalten diese E-Mail, weil diese Adresse im Kontaktformular auf saadinan.com eingegeben wurde. Falls Sie das nicht waren, können Sie sie ignorieren; es folgt nichts weiter.',
    imp: 'Impressum',
    impHref: `${SITE}/de/impressum/`,
    privacy: 'Datenschutz',
    privacyHref: `${SITE}/de/datenschutz/`,
  },
} as const;

// To the visitor, in the language of the page they wrote from.
export function visitorMail(s: Submission): Mail {
  const t = COPY[s.lang];
  const n = greetName(s.name);
  const site = s.lang === 'de' ? `${SITE}/de/` : `${SITE}/`;
  const link = `color:${C.muted};text-decoration:underline;`;
  const body = `
    <p style="margin:0 0 16px 0;font-size:16px;">${esc(t.hi(n))}</p>
    <p style="margin:0 0 16px 0;">${t.p1}</p>
    <p style="margin:0 0 24px 0;">${t.p2}</p>
    <p style="margin:0;">${t.sign}<br><strong style="font-weight:600;">Inan</strong><br>
      <span style="color:${C.muted};font-size:14px;">Mohammad Saad Ibna Inan</span></p>
    ${btn(site, t.cta)}`;
  const footer = `${t.foot}<br><br><a href="${t.impHref}" style="${link}">${t.imp}</a>&nbsp;&nbsp;&nbsp;<a href="${t.privacyHref}" style="${link}">${t.privacy}</a>`;
  const text = `${t.hi(n)}\n\n${t.p1}\n\n${t.p2}\n\n${t.sign}\nInan\nMohammad Saad Ibna Inan\n${site}\n\n--\n${t.foot}\n${t.imp}: ${t.impHref}\n${t.privacy}: ${t.privacyHref}`;
  return { subject: t.subject, html: shell(s.lang, t.pre, body, footer), text };
}
