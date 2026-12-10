import { useState } from 'react';

// Copies the address; where the Clipboard API is missing or blocked (some in-app
// browsers) it selects the visible address instead, so a long-press still works.
export default function CopyEmail({ email, label, done }: { email: string; label: string; done: string }) {
  const [copied, setCopied] = useState(false);
  const onClick = async () => {
    try {
      if (!navigator.clipboard) throw new Error('no clipboard');
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const el = document.querySelector<HTMLElement>('[data-email]');
      if (el) { const r = document.createRange(); r.selectNodeContents(el); const s = getSelection(); s?.removeAllRanges(); s?.addRange(r); }
    }
  };
  return (
    <button type="button" className="link copy" onClick={onClick} aria-live="polite">
      {copied ? done : label}
    </button>
  );
}
