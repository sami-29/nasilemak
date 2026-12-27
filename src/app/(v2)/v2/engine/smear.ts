/** Sambal you can spoon onto a white plate. A 2D canvas holds the thickness, WebGL2 lights it. */
export interface SmearHandle { dollop: (x?: number, y?: number, r?: number) => void; wipe: () => void; destroy: () => void }

const VS = `#version 300 es
out vec2 v;void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=vec2(p.x,1.-p.y);gl_Position=vec4(p*2.-1.,0,1);}`;
const FS = `#version 300 es
precision highp float;in vec2 v;uniform sampler2D uH;uniform sampler2D uMash;uniform vec2 uRes;out vec4 o;
float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float H(vec2 p){float s=0.;for(int i=0;i<9;i++){vec2 k=vec2(i%3-1,i/3-1);s+=texture(uH,(p+k*5.)/uRes).r;}return s/9.;}
void main(){
 vec2 p=v*uRes; float wob=(n2(p*.021)-.5)*.10+(n2(p*.055)-.5)*.045; float h=H(p),raw=h+wob;
 float oil=smoothstep(.125,.137,raw),body=smoothstep(.215,.25,raw);
 if(oil<.01){o=vec4(0);return;}
 vec2 uv=(p-uRes*vec2(uRes.x<760.?.6:.77,.5))/760.+.5; // keeps the tile's mirror lines off the puddle
 vec3 t=texture(uMash,uv).rgb; const vec3 l=vec3(.35,.5,.15);
 float c=dot(t,l),a=dot(texture(uMash,uv+vec2(.0026,0)).rgb,l),b=dot(texture(uMash,uv+vec2(0,.0026)).rgb,l);
 vec2 g=vec2(h-H(p+vec2(4,0)),h-H(p+vec2(0,4)));
 vec3 n=normalize(vec3(vec2(c-a,c-b)*7.*body+g*(1.5+16.*(1.-body)),1.));
 vec3 L=normalize(vec3(-.5,-.65,.7)); float d=max(dot(n,L),0.),q=max(dot(n,normalize(L+vec3(0,0,1))),0.);
 vec3 mash=t*vec3(1.42,1.02,.92)*(.38+.98*d)+vec3(1.,.86,.72)*pow(q,40.)*.2;
 float deep=smoothstep(.13,.215,raw);
 vec3 film=mix(vec3(.88,.40,.04),vec3(.60,.08,.008),deep)*(.75+.4*d)+vec3(1.,.93,.8)*pow(q,120.)*.8;
 float al=oil*mix(mix(.80,1.,deep),1.,body);
 o=vec4(mix(film,mash,body)*al,al);
}`;

export function startSmear(canvas: HTMLCanvasElement, mash: string, still: boolean, onFill: (f: number) => void): SmearHandle | null {
  const gl = canvas.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false });
  if (!gl) return null;
  const p = gl.createProgram()!;
  for (const [t, s] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]] as const) {
    const sh = gl.createShader(t)!; gl.shaderSource(sh, s); gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(sh) ?? "shader");
    gl.attachShader(p, sh);
  }
  gl.linkProgram(p); gl.useProgram(p);
  gl.bindVertexArray(gl.createVertexArray());
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
  const uRes = gl.getUniformLocation(p, "uRes");
  gl.uniform1i(gl.getUniformLocation(p, "uMash"), 1);
  const photo = gl.createTexture(), img = new Image(); // the shop's sambal, from their own plate photo
  gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, photo);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([84, 42, 26, 255]));
  gl.activeTexture(gl.TEXTURE0);
  img.onload = () => {
    gl.activeTexture(gl.TEXTURE1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); gl.generateMipmap(gl.TEXTURE_2D);
    for (const w of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, w, gl.MIRRORED_REPEAT);
    gl.activeTexture(gl.TEXTURE0); ask();
  };
  img.src = mash;
  const map = document.createElement("canvas"), m = map.getContext("2d", { willReadFrequently: true })!;
  let W = 1, H = 1, S = 0.5, raf = 0, amount = 0;

  const render = () => {
    raf = 0;
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, map);
    gl.viewport(0, 0, canvas.width, canvas.height); gl.uniform2f(uRes, W, H);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  const ask = () => { if (!raf) raf = requestAnimationFrame(render); };
  const blob = (x: number, y: number, r: number, k: number) => {
    const g = m.createRadialGradient(x * S, y * S, 0, x * S, y * S, r * S);
    g.addColorStop(0, `rgba(255,255,255,${k})`); g.addColorStop(0.5, `rgba(255,255,255,${k * 0.55})`); g.addColorStop(1, "rgba(255,255,255,0)");
    m.fillStyle = g; m.globalCompositeOperation = "lighter"; m.fillRect((x - r) * S, (y - r) * S, 2 * r * S, 2 * r * S);
    amount += r * r * k; onFill(Math.min(1, amount / (W * H * 0.7))); ask();
  };
  const dollop = (x = W * (0.5 + Math.random() * 0.4), y = H * (0.2 + Math.random() * 0.6), r = Math.min(150, W * 0.2)) => {
    for (let i = 0; i < 9; i++) { const a = Math.random() * 6.28, d = Math.random() * r * 0.55; blob(x + Math.cos(a) * d, y + Math.sin(a) * d * 0.8, r * (0.45 + Math.random() * 0.4), 0.3); }
  };
  const wipe = () => { m.globalCompositeOperation = "source-over"; m.fillStyle = "#000"; m.fillRect(0, 0, map.width, map.height); amount = 0; onFill(0); ask(); };
  // the first serving: a loose puddle with a few splashes, spooned on over about half a second
  const serve = () => {
    const small = W < 760, cx = W * (small ? 0.6 : 0.77), cy = H * (small ? 0.76 : 0.52), R = small ? W * 0.27 : Math.min(H * 0.27, W * 0.17);
    const drops: [number, number, number, number][] = [];
    for (let k = 0; k < 46; k++) { const a = k * 2.4, d = Math.sqrt(k / 46) * R * (0.78 + 0.34 * Math.sin(a * 1.5 + 1)); drops.push([cx + Math.cos(a) * d * 1.12, cy + Math.sin(a) * d * 0.86, R * (0.62 - 0.26 * (k / 46)), 0.13]); }
    for (const [a, d, r] of [[0.3, 1.62, 0.13], [0.75, 1.5, 0.07], [2.5, 1.58, 0.1], [3.9, 1.48, 0.15], [4.3, 1.72, 0.06], [5.5, 1.5, 0.09]]) for (let q = 0; q < 3; q++) drops.push([cx + Math.cos(a) * d * R, cy + Math.sin(a) * d * R * 0.9, R * r * 1.5, 0.5]);
    let i = 0;
    const go = () => { const stop = still ? drops.length : i + 3; for (; i < stop && i < drops.length; i++) blob(...drops[i]); if (i < drops.length) requestAnimationFrame(go); };
    go();
  };

  let started = false, lw = 0, lh = 0;
  const size = () => {
    const b = canvas.getBoundingClientRect(); if (Math.abs(b.width - lw) < 2 && Math.abs(b.height - lh) < 90 && lw) return;
    lw = W = b.width; lh = H = b.height; const d = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = W * d; canvas.height = H * d; S = 0.5; map.width = W * S; map.height = H * S; wipe();
    if (started) serve();
  };
  const ro = new ResizeObserver(size); ro.observe(canvas);
  const io = new IntersectionObserver(([e]) => { if (e.isIntersecting && !started) { started = true; serve(); } }, { threshold: 0.35 }); io.observe(canvas);

  let prev: [number, number] | null = null;
  const at = (e: PointerEvent): [number, number] => { const b = canvas.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
  const move = (e: PointerEvent) => {
    if (e.pointerType !== "mouse" && !e.isPrimary) return;
    const c = at(e);
    if (!prev) { prev = c; return; }
    const d = Math.hypot(c[0] - prev[0], c[1] - prev[1]); if (d < 5) return;
    const down = e.buttons > 0, r = down ? 58 : 27, k = Math.min(0.3, 5 / d + 0.05), N = Math.min(24, Math.ceil(d / 9));
    for (let i = 1; i <= N; i++) blob(prev[0] + ((c[0] - prev[0]) * i) / N, prev[1] + ((c[1] - prev[1]) * i) / N, r * (0.85 + Math.random() * 0.3), k);
    prev = c;
  };
  const out = () => { prev = null; };
  const down = (e: PointerEvent) => { const c = at(e); prev = c; dollop(c[0], c[1], 62); };
  canvas.addEventListener("pointermove", move); canvas.addEventListener("pointerdown", down); canvas.addEventListener("pointerleave", out);
  return { dollop, wipe, destroy() { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); canvas.removeEventListener("pointermove", move); canvas.removeEventListener("pointerdown", down); canvas.removeEventListener("pointerleave", out); } };
}
