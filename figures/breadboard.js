/**
 * Breadboard: four DIP chips straddle the channel of a breadboard. The chip
 * under the pointer pulls out of its holes, legs showing, and its neighbours
 * come up after it, less the further away, staggered outwards. At rest one
 * chip sits half seated, its pin-one mark lit. The slider is how far the pull
 * reaches the neighbours, as the share of the lift each step away keeps.
 *
 * The pattern: discrete items (tweens, a stagger by distance), with a hit test
 * on the rest top of every chip and, for the chosen one, on its lifted target.
 */
const {
  Cam, fit, proj, facing, rings, prism, rrect, ringAt, poly, open, seg, unproj,
  tween, tset, tval, tdone, flatDot, mk, place, pointer, put, register, disposer, solid,
} = HL;

const BX = 224, BY = 70, BZ = 8, PITCH = 8, MID = 35, HALF = 6, BODY = 5, SEAT = BZ + 1.4, LIFT = 22, LEG = 6;
const CHIPS = [{ x0: 8, n: 4 }, { x0: 48, n: 7 }, { x0: 112, n: 8 }, { x0: 184, n: 4 }];
const REST_UP = [0, 0, 9, 0], MARK = 2, STEP = 45;
const ROWS = [11, 19, 27, 43, 51, 59];

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let keep = value;

  // Fitted with a chip fully pulled, so no pose leaves the frame.
  const C = Cam(45, 0.5, 1.5);
  fit(C, [[0, 0, 0], [BX, BY, 0], [BX, 0, 0], [0, BY, 0], [0, 0, SEAT + LIFT + BODY], [BX, 0, SEAT + LIFT + BODY]], 200, 170);
  const P = proj(C), front = facing(C);

  const g = mk("g", {}, svg);
  // The board: one rounded slab, its channel down the middle, and the rows of holes either side.
  const [br, bi] = rings(0, 0, BX, BY, 6, 1.8);
  put(solid(g), prism(P, front, br, bi, 0, BZ));
  mk("path", { d: poly(ringAt(P, rrect(6, MID - 1.6, BX - 6, MID + 1.6, 1.4, 3), BZ)), class: "nf lo" }, g);
  for (const y of ROWS) for (let x = 4; x < BX; x += PITCH) place(flatDot(g, C, 0.55, "dot off"), P(x, y, BZ));

  let act = -1;
  const chips = CHIPS.map(({ x0, n }, i) => {
    const grp = mk("g", {}, g);
    const far = mk("path", { class: "nf lo" }, grp);
    const body = solid(grp);
    const near = mk("path", { class: "nf" }, grp);
    const pin1 = flatDot(grp, C, 0.9, i === MARK ? "dot" : "dot off");
    const [ring, inner] = rings(x0 + 1, MID - HALF, x0 + n * PITCH - 1, MID + HALF, 1.6, 0.9);
    if (i === MARK) body.sil.classList.add("hi");
    return { x0, n, grp, far, body, near, pin1, ring, inner, z: tween(REST_UP[i]), last: null };
  });

  /** Legs of one side, from the body's flank out to the hole row and down LEG units, or to the board. */
  function legs(c, y, out, zb) {
    let d = "";
    for (let k = 0; k < c.n; k++) {
      const x = c.x0 + 4 + k * PITCH, foot = Math.max(BZ, zb - LEG);
      d += seg(P(x, y, zb + 1.2), P(x, y + out, zb + 1.2)) + seg(P(x, y + out, zb + 1.2), P(x, y + out, foot));
    }
    return d;
  }
  function draw(c, up) {
    if (c.last === up) return;
    c.last = up;
    const zb = SEAT + up;
    put(c.body, prism(P, front, c.ring, c.inner, zb, zb + BODY));
    c.far.setAttribute("d", legs(c, MID - HALF, -2, zb));
    c.near.setAttribute("d", legs(c, MID + HALF, 2, zb));
    place(c.pin1, P(c.x0 + 4, MID + HALF - 2.4, zb + BODY));
  }

  const B = register(stage, (_dt, now) => {
    let moving = false;
    chips.forEach((c) => { draw(c, tval(c.z, now)); if (!tdone(c.z, now)) moving = true; });
    return moving;
  });
  bag.add(B.unregister);

  // Assembly: the chips hang over the board, then seat themselves left to right the first time it is seen.
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    chips.forEach((c, i) => { c.z = tween(LIFT); c.grp.style.cssText = `opacity:0;transition:opacity 240ms ${200 + i * 260}ms`; });
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const now = performance.now();
      chips.forEach((c, i) => { c.grp.style.opacity = "1"; if (act < 0) tset(c.z, REST_UP[i], now, 420 + i * 260); });
      B.wake();
    }, { threshold: 0.6 });
    io.observe(stage);
    bag.add(() => io.disconnect());
  }

  /** The chip whose footprint holds the pointer on the plane of height z; -1 when none. */
  const over = (pt, z, only) => {
    const [x, y] = unproj(C, pt[0], pt[1], z);
    if (y < MID - HALF - 4 || y > MID + HALF + 4) return -1;
    return chips.findIndex((c, i) => (only < 0 || i === only) && x >= c.x0 - 2 && x <= c.x0 + c.n * PITCH + 2);
  };
  // Rest tops first; the chosen chip is also tested at its lifted target, so pulling it out never drops the hover.
  const hit = (pt) => {
    if (act >= 0 && over(pt, SEAT + LIFT + BODY, act) === act) return act;
    return over(pt, SEAT + BODY, -1);
  };

  function setActive(a) {
    if (a === act) return;
    const now = performance.now(), from = a >= 0 ? a : act;
    act = a;
    chips.forEach((c, i) => {
      const d = Math.abs(i - from);
      tset(c.z, a < 0 ? REST_UP[i] : LIFT * Math.pow(keep, Math.abs(i - a)), now, d * STEP);
      c.body.sil.classList.toggle("hi", i === a || (a < 0 && i === MARK));
      c.pin1.setAttribute("class", i === a || (a < 0 && i === MARK) ? "dot" : "dot off");
    });
    read.textContent = a < 0 ? "rest" : "U" + (a + 1);
    B.wake();
  }

  bag.add(pointer(stage, { move: (p) => setActive(hit(p)), leave: () => setActive(-1) }));
  bag.add(() => svg.replaceChildren());
  return { set: (v) => { keep = v; if (act >= 0) { const a = act; act = -2; setActive(a); } }, destroy: bag.dispose };
}

hairline({
  name: "breadboard",
  means: "Chips on a breadboard: the one under the pointer pulls out of its holes, and its neighbours come up after it.",
  rules: [1, 2, 5, 9],
  range: [0.1, 0.3, 0.55],
  tour: [[150, 150], [255, 205], [110, 110], null],
  mount,
});
