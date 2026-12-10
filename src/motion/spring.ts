// A critically-tuned spring (motion-web's "physics over easing"): second-order, a touch of overshoot,
// settles on its own. Drives a single number; the caller writes it to a transform.
export function spring(onUpdate: (v: number) => void, { stiffness = 260, damping = 24, mass = 1 } = {}) {
  let x = 0, v = 0, target = 0, raf = 0, last = 0;
  const step = (t: number) => {
    const dt = Math.min(0.032, (t - (last || t)) / 1000 || 1 / 60);
    last = t;
    const a = (-stiffness * (x - target) - damping * v) / mass;
    v += a * dt;
    x += v * dt;
    onUpdate(x);
    if (Math.abs(v) > 0.01 || Math.abs(x - target) > 0.01) raf = requestAnimationFrame(step);
    else { x = target; v = 0; onUpdate(x); raf = 0; last = 0; }
  };
  return {
    set(value: number) { cancelAnimationFrame(raf); raf = 0; last = 0; x = target = value; v = 0; onUpdate(x); },
    to(value: number) { target = value; if (!raf) raf = requestAnimationFrame(step); },
  };
}
