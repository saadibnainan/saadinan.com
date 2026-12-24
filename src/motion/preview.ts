// "More work": a card whose project has a loop plays it while the card is pointed at or holds the focus.
// Touch and reduced motion keep the still picture; the file is only fetched on the first play.
import { reduced, finePointer } from './env';

export function preview() {
  if (reduced() || !finePointer()) return;
  document.querySelectorAll<HTMLElement>('.card').forEach((card) => {
    const v = card.querySelector('video');
    if (!v) return;
    v.addEventListener('playing', () => card.setAttribute('data-playing', ''));
    const play = () => { v.play().catch(() => {}); };
    const stop = () => { v.pause(); card.removeAttribute('data-playing'); };
    card.addEventListener('pointerenter', play);
    card.addEventListener('pointerleave', stop);
    card.addEventListener('focusin', play);
    card.addEventListener('focusout', stop);
  });
}
