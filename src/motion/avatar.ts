// The avatar looks toward the pointer. The portrait is one flat picture, so a small WebGL shader bends it:
// the head shifts and the parts nearest the viewer (nose, glasses, cap brim) shift further, which reads as a
// turn; the bend fades out through the neck, so there is no seam. A glint slides across the sunglasses.
// Touch: the head follows the scroll. Reduced motion, no WebGL or no JS: the plain picture stays.
import { reduced, finePointer } from './env';
import { spring } from './spring';

const VERT = 'attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}';
// Coordinates inside main() are the portrait's own: 1000 wide, 1296 high.
const FRAG = `precision mediump float;varying vec2 v;uniform sampler2D t;uniform vec2 look;uniform float glint;
float lens(vec2 p,vec2 c,vec2 r){return 1.-smoothstep(.72,1.,length((p-c)/r));}
void main(){
  vec2 S=vec2(1000.,1296.),p=v*S;
  float head=(1.-smoothstep(1.,1.7,length((p-vec2(455.,200.))/vec2(210.,200.))))*(1.-smoothstep(300.,450.,p.y));
  float near=exp(-dot((p-vec2(365.,225.))/vec2(130.,120.),(p-vec2(365.,225.))/vec2(130.,120.)));
  vec2 q=p-head*vec2(look.x*(11.+21.*near),look.y*(7.+11.*near));
  vec4 c=texture2D(t,q/S);
  float m=max(lens(q,vec2(336.,215.),vec2(27.,31.)),lens(q,vec2(421.,213.),vec2(33.,33.)));
  float d=dot(q-vec2(380.,214.),vec2(.88,.47))-glint*70.;
  float g=m*(exp(-d*d/110.)*.5+exp(-(d-24.)*(d-24.)/22.)*.28);
  gl_FragColor=vec4(c.rgb+vec3(1.,.95,.9)*g*c.a,c.a);
}`;

// Gestures, as places to look one after the other: a nod when a message is sent, a slow shake on the 404 page.
const NOD = [[0, 1], [0, -0.7], [0, 0.9], [0, -0.4], [0, 0]];
const SHAKE = [[-1, 0.3], [1, 0.3], [-0.9, 0.3], [0.7, 0.3], [0, 0]];

export function avatar() {
  if (!reduced()) document.querySelectorAll<HTMLElement>('[data-avatar]').forEach(bring);
}

function bring(stand: HTMLElement) {
  const img = stand.querySelector<HTMLImageElement>('img');
  if (!img) return;

  const start = () => {
    const canvas = document.createElement('canvas');
    canvas.className = 'avatar-live';
    canvas.setAttribute('aria-hidden', 'true');
    const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false });
    if (!gl) return;
    const shader = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, shader(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.bindAttribLocation(prog, 0, 'a');
    gl.vertexAttribPointer(gl.getAttribLocation(prog, 'a'), 2, gl.FLOAT, false, 0, 0);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    for (const [k, val] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, val);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    const uLook = gl.getUniformLocation(prog, 'look'), uGlint = gl.getUniformLocation(prog, 'glint');

    let x = 0, y = 0, g = -1.6, queued = 0;
    const paint = () => {
      queued = 0;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uLook, x, y);
      gl.uniform1f(uGlint, g);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const queue = () => { if (!queued) queued = requestAnimationFrame(paint); };
    const size = () => {
      const w = Math.min(1278, Math.round(stand.clientWidth * Math.min(2, devicePixelRatio || 1)));
      if (w > 0 && w !== canvas.width) { canvas.width = w; canvas.height = Math.round((w * img.naturalHeight) / img.naturalWidth); paint(); }
    };
    size();
    stand.append(canvas);
    stand.setAttribute('data-live', '');
    canvas.addEventListener('webglcontextlost', () => { stand.removeAttribute('data-live'); canvas.remove(); });
    new ResizeObserver(size).observe(stand);

    const soft = { stiffness: 70, damping: 15 };
    const sx = spring((v) => { x = v; queue(); }, soft);
    const sy = spring((v) => { y = v; queue(); }, soft);
    const sg = spring((v) => { g = v; queue(); }, { stiffness: 26, damping: 9 });
    const clamp = (n: number) => Math.max(-1, Math.min(1, n));
    const look = (nx: number, ny: number) => { sx.to(nx); sy.to(ny); sg.to(nx * 0.9); };
    sg.set(-1.6);
    setTimeout(() => sg.to(0.4), 700); // one glint as he arrives

    let busy = false;
    const gesture = (steps: number[][], beat: number) => {
      busy = true;
      steps.forEach(([nx, ny], i) => setTimeout(() => { look(nx, ny); if (i === steps.length - 1) busy = false; }, i * beat));
    };
    if (stand.dataset.avatar === 'lost') setTimeout(() => gesture(SHAKE, 420), 900);
    document.addEventListener('avatar:nod', () => gesture(NOD, 210));

    let seen = true;
    new IntersectionObserver(([e]) => { seen = e.isIntersecting; }).observe(stand);
    if (finePointer()) {
      addEventListener('pointermove', (e) => {
        if (!seen || busy) return;
        const r = stand.getBoundingClientRect(); // the face sits at 38% / 17% of the portrait
        look(clamp((e.clientX - r.left - r.width * 0.38) / (innerWidth * 0.4)), clamp((e.clientY - r.top - r.height * 0.17) / (innerHeight * 0.6)));
      }, { passive: true });
      document.documentElement.addEventListener('pointerleave', () => look(0, 0));
    } else {
      addEventListener('scroll', () => {
        if (!seen || busy) return;
        const k = clamp((scrollY / innerHeight) * 2.4);
        look(k, k * 0.8);
      }, { passive: true });
    }
  };
  // a portrait further down waits until it is close
  if (img.complete && img.naturalWidth) start(); else img.addEventListener('load', start, { once: true });
}
