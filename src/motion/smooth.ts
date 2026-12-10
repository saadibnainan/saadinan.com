// Lenis smooth scrolling for wheel and trackpad on desktop only; off under reduced motion and on touch.
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { reduced, finePointer } from './env';

export function smooth() {
  if (reduced() || !finePointer()) return;
  const nav = document.querySelector<HTMLElement>('.nav')?.offsetHeight ?? 72;
  const lenis = new Lenis({ lerp: 0.12, anchors: { offset: -(nav + 16) }, autoRaf: true });
  // Native in-page focus targets still work: Lenis only eases the wheel.
  return lenis;
}
