/**
 * Hero renderer: a sambal surface with "nasi lemak shop." laid on top in rice grains,
 * and kerak crumbs settling on the letters. Sambal, rice and kerak are all sampled
 * from the shop's own photos; the shaders only move and light them.
 * Grains are simulated on the CPU and drawn as instanced quads in WebGL2.
 */
export interface Pusher { x: number; y: number; r: number }
export interface HeroHandle { pour: (n: number) => void; wake: () => void; destroy: () => void }

const STRIDE = 7; // x, y, angle, length, seed, kind, lift

const BG_FS = `#version 300 es
precision highp float;
uniform vec2 uRes; uniform float uT; uniform vec3 uPtr; uniform sampler2D uMash; out vec4 o;
float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float slow(vec2 p){if(uRes.x<uRes.y)p=p*1.9+vec2(.35,.2); vec2 q=vec2(n2(p*1.1+uT*.05),n2(p*1.1+7.3-uT*.04));
 return n2(p*1.5+q*2.4+uT*.03)*.62+n2(p*3.1-q*1.7)*.38;}
vec2 bend(vec2 p){return p*1.15+.10*vec2(n2(p*1.7+uT*.04),n2(p*1.7+5.-uT*.035));}
void main(){
 vec2 p=gl_FragCoord.xy/uRes.y; float e=.004;
 vec2 d=p-uPtr.xy; float w=exp(-dot(d,d)*30.)*uPtr.z; p-=d*w*.35;
 float s=slow(p),sx=slow(p+vec2(e,0)),sy=slow(p+vec2(0,e));
 vec2 uv=bend(p); vec3 t=texture(uMash,uv).rgb; const vec3 l=vec3(.35,.5,.15);
 float c=dot(t,l),a=dot(texture(uMash,uv+vec2(.0022,0)).rgb,l),b=dot(texture(uMash,uv+vec2(0,.0022)).rgb,l);
 float oil=1.-smoothstep(.20,.25,s+(c-.22)*.35);
 vec2 g=vec2(s-sx,s-sy)*20.; vec3 n=normalize(vec3(vec2(c-a,c-b)*7.*(1.-oil*.9)+g,1.));
 vec3 L=normalize(vec3(-.45,.7,.75)); float dif=max(dot(n,L),0.);
 vec3 mash=t*vec3(1.62,1.18,1.)*(.35+.95*dif);
 vec3 film=mix(vec3(.74,.21,.015),vec3(.47,.055,.008),smoothstep(.27,.15,s))*(.55+.6*dif)+t*.12;
 vec3 col=mix(mash,film,oil);
 float sp=pow(max(dot(n,normalize(L+vec3(0,0,1.))),0.),mix(38.,150.,oil));
 col+=vec3(1.,.84,.68)*sp*mix(.16,.75,oil);
 o=vec4(col,1.);
}`;
const FULL_VS = `#version 300 es
out vec2 v;void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=p;gl_Position=vec4(p*2.-1.,0,1);}`;
const BLIT_FS = `#version 300 es
precision mediump float;in vec2 v;uniform sampler2D t;out vec4 o;void main(){o=texture(t,v);}`;

const G_VS = `#version 300 es
layout(location=0) in vec4 a; layout(location=1) in vec3 b;
uniform vec2 uView; uniform float uShadow;
out vec2 q; flat out vec3 s; flat out vec2 rot;
void main(){
 vec2 c=vec2(float(gl_VertexID&1),float(gl_VertexID>>1))*2.-1.;
 float kerak=b.y; float len=a.w; vec2 half_=kerak>.5?vec2(len*.5):vec2(len*.5,len*.21);
 half_+=uShadow*2.5+1.;
 q=c*half_/ (len*.5);
 float cs=cos(a.z),sn=sin(a.z); vec2 p=mat2(cs,sn,-sn,cs)*(c*half_);
 p+=a.xy; p+=uShadow*vec2(2.2,4.2)*(1.+b.z*7.);
 s=vec3(b.x,kerak,len); rot=vec2(cs,sn);
 gl_Position=vec4(p/uView*vec2(2.,-2.)+vec2(-1.,1.),0,1);
}`;
const G_FS = `#version 300 es
precision highp float;
in vec2 q; flat in vec3 s; flat in vec2 rot; uniform float uShadow; uniform sampler2D uAtlas; uniform sampler2D uRice; out vec4 o;
void main(){
 if(s.y>.5){
  vec2 uv=q*.5+.5; if(any(lessThan(uv,vec2(0.)))||any(greaterThan(uv,vec2(1.)))) discard;
  float k=floor(s.x*63.99); vec4 t=texture(uAtlas,(vec2(mod(k,8.),floor(k/8.))+clamp(uv,.02,.98))/8.);
  if(uShadow>.5){o=vec4(.10,.0,.0,t.a*.42);return;} o=t; return;
 }
 // grain: a slightly bent, tapered ellipsoid; long axis on x, unit = half length
 float w=.31*(1.+.16*q.x*(s.x-.5)); vec2 e=vec2(q.x/.97,(q.y+(q.x*q.x-.3)*.09*(fract(s.x*5.)-.5))/w);
 float r=pow(pow(abs(e.x),2.5)+pow(abs(e.y),2.5),.4); float px=2.2/s.z/w;
 if(uShadow>.5){o=vec4(.13,.01,.0,smoothstep(1.45,.6,r)*.5);return;}
 float al=1.-smoothstep(1.-px,1.+px*.5,r); if(al<.01) discard;
 float z=sqrt(max(0.,1.-min(1.,r*r))); vec3 n=vec3(e.x*.55,e.y,z+.12);
 n.xy=mat2(rot.x,rot.y,-rot.y,rot.x)*n.xy;
 float df=max(dot(normalize(n),normalize(vec3(-.42,-.66,.8))),0.);
 vec2 uv=vec2(e.x*.46+.5,(floor(s.x*7.99)+clamp(e.y*.44+.5,.04,.96))/8.);
 vec3 c=texture(uRice,uv).rgb*mix(.74,1.17,smoothstep(.0,.72,df))+.2*pow(df,30.);
 o=vec4(c,al);
}`;

function program(gl: WebGL2RenderingContext, vs: string, fs: string) {
  const p = gl.createProgram()!;
  for (const [t, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]] as const) {
    const s = gl.createShader(t)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? "shader");
    gl.attachShader(p, s);
  }
  gl.linkProgram(p);
  return p;
}

interface Line { text: string; x: number; y: number; size: number }

function setLines(ctx: CanvasRenderingContext2D, font: string, W: number, H: number): Line[] {
  const width = (t: string, s: number) => { ctx.font = `${s}px ${font}`; return ctx.measureText(t).width; };
  const unit = width("lemak", 100) / 100; // line steps leave a strip of sambal between the words
  if (W < 760) {
    const s = Math.min((W - 28) / unit, H * 0.24);
    const top = 78 + s * 0.74;
    return ["nasi", "lemak", "shop."].map((text, i) => ({ text, x: 12, y: top + i * s * 0.85, size: s }));
  }
  const pad = Math.max(24, W * 0.028);
  const s = Math.min((W * 0.86) / unit, (H - 262) / 1.58, H * 0.425);
  const y0 = Math.max(H * 0.03, 22) + s * 0.76;
  const s2 = s * 0.56;
  return [
    { text: "nasi", x: pad, y: y0, size: s },
    { text: "lemak", x: pad, y: y0 + s * 0.83, size: s },
    { text: "shop.", x: W - pad - width("shop.", s2), y: Math.min(y0 + s * 0.83 + s2 * 0.95, H - s2 * 0.25), size: s2 },
  ];
}

export function startHero(
  canvas: HTMLCanvasElement,
  o: { font: string; atlas: string; mash: string; rice: string; still: boolean; pushers: () => Pusher[] },
): HeroHandle | null {
  const gl = canvas.getContext("webgl2", { alpha: false, antialias: false, powerPreference: "high-performance" });
  if (!gl) return null;
  const pBg = program(gl, FULL_VS, BG_FS), pBlit = program(gl, FULL_VS, BLIT_FS), pG = program(gl, G_VS, G_FS);
  const U = (p: WebGLProgram, n: string) => gl.getUniformLocation(p, n);
  const uRes = U(pBg, "uRes"), uT = U(pBg, "uT"), uPtr = U(pBg, "uPtr");
  const uView = U(pG, "uView"), uShadow = U(pG, "uShadow");
  const empty = gl.createVertexArray();
  const vao = gl.createVertexArray(), vbo = gl.createBuffer();
  gl.bindVertexArray(vao);
  gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, STRIDE * 4, 0); gl.vertexAttribDivisor(0, 1);
  gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, STRIDE * 4, 16); gl.vertexAttribDivisor(1, 1);

  /** A photo texture, with a flat stand-in colour until the file arrives. */
  const photo = (src: string, flat: number[], mips: boolean) => {
    const t = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(flat));
    const img = new Image();
    img.onload = () => {
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      if (mips) gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mips ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
      for (const w of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, w, gl.MIRRORED_REPEAT);
      dirty = true;
    };
    img.src = src;
    return t;
  };
  const tex = photo(o.atlas, [200, 90, 20, 0], true), mash = photo(o.mash, [84, 42, 26, 255], true), rice = photo(o.rice, [226, 218, 200, 255], false);
  gl.useProgram(pG); gl.uniform1i(U(pG, "uRice"), 1);

  const bgTex = gl.createTexture(), fbo = gl.createFramebuffer();
  let bw = 1, bh = 1, W = 1, H = 1, dpr = 1, quality = 1, slow = 0;

  // simulation state
  const MAX_EXTRA = 1200;
  let n = 0, cap = 0;
  let X = new Float32Array(0), Y = X, VX = X, VY = X, A = X, VA = X, HX = X, HY = X, HA = X, LEN = X, SEED = X, KIND = X, DELAY = X, buf = X;
  let tops: number[] = [];
  let clock = 0, dirty = true;
  const ptr = { x: -999, y: -999, vx: 0, vy: 0, on: 0 };

  function build(first: boolean) {
    const box = canvas.getBoundingClientRect();
    W = Math.max(1, Math.round(box.width)); H = Math.max(1, Math.round(box.height));
    alloc();
    const c = document.createElement("canvas"); c.width = W; c.height = H;
    layout(c, first);
  }

  /** Size the drawing buffers. `quality` drops on machines that can't keep up. */
  function alloc() {
    dpr = Math.min(window.devicePixelRatio || 1, quality < 1 ? 1 : 2);
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    const k = Math.min(1, 1500 / W) * quality;
    bw = Math.round(W * k); bh = Math.round(H * k);
    gl!.bindTexture(gl!.TEXTURE_2D, bgTex);
    gl!.texImage2D(gl!.TEXTURE_2D, 0, gl!.RGBA, bw, bh, 0, gl!.RGBA, gl!.UNSIGNED_BYTE, null);
    gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_MIN_FILTER, gl!.LINEAR);
    gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_WRAP_S, gl!.CLAMP_TO_EDGE);
    gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_WRAP_T, gl!.CLAMP_TO_EDGE);
    gl!.bindFramebuffer(gl!.FRAMEBUFFER, fbo);
    gl!.framebufferTexture2D(gl!.FRAMEBUFFER, gl!.COLOR_ATTACHMENT0, gl!.TEXTURE_2D, bgTex, 0);

    dirty = true;
  }

  function layout(c: HTMLCanvasElement, first: boolean) {
    const ctx = c.getContext("2d", { willReadFrequently: true })!;
    const lines = setLines(ctx, o.font, W, H);
    for (const l of lines) { ctx.font = `${l.size}px ${o.font}`; ctx.fillText(l.text, l.x, l.y); }
    const px = ctx.getImageData(0, 0, W, H).data;
    const inside = (x: number, y: number) => x >= 0 && y >= 0 && x < W && y < H && px[((y | 0) * W + (x | 0)) * 4 + 3] > 120;

    const G: number[][] = [], K: number[][] = [];
    tops = [];
    for (const l of lines) {
      const L = Math.min(19, Math.max(8, l.size * 0.05));
      const step = L * 0.335;
      ctx.font = `${l.size}px ${o.font}`;
      const x1 = l.x + ctx.measureText(l.text).width;
      for (let y = l.y - l.size; y < l.y + l.size * 0.3; y += step)
        for (let x = l.x; x < x1; x += step) {
          const gx = x + (Math.random() - 0.5) * step, gy = y + (Math.random() - 0.5) * step;
          if (!inside(gx, gy)) continue;
          const len = L * (0.82 + Math.random() * 0.36);
          let ang = 0, ok = false;
          for (let t = 0; t < 7 && !ok; t++) {
            ang = Math.random() * Math.PI;
            const dx = Math.cos(ang) * len * 0.42, dy = Math.sin(ang) * len * 0.42;
            ok = inside(gx + dx, gy + dy) && inside(gx - dx, gy - dy);
          }
          if (!ok) continue;
          G.push([gx, gy, ang, len]);
          let d = 0; const lim = l.size * 0.2;
          while (d < lim && inside(gx, gy - d)) d += 3;
          if (Math.random() < Math.exp(-d / (l.size * 0.042)) * 0.75) { K.push([gx, gy - 2, Math.random() * 6.28, L * (0.75 + Math.random() * 0.75)]); tops.push(gx, gy, L); }
        }
    }
    for (let i = G.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [G[i], G[j]] = [G[j], G[i]]; }
    n = G.length + K.length; cap = n + MAX_EXTRA;
    const f = () => new Float32Array(cap);
    X = f(); Y = f(); VX = f(); VY = f(); A = f(); VA = f(); HX = f(); HY = f(); HA = f(); LEN = f(); SEED = f(); KIND = f(); DELAY = f();
    buf = new Float32Array(cap * STRIDE);
    [...G, ...K].forEach((g, i) => {
      const k2 = i >= G.length ? 1 : 0;
      HX[i] = g[0]; HY[i] = g[1]; HA[i] = g[2]; LEN[i] = g[3]; SEED[i] = Math.random(); KIND[i] = k2;
      if (first && !o.still) {
        X[i] = g[0] + (Math.random() - 0.5) * 90; Y[i] = -30 - Math.random() * H * 0.35; VY[i] = 500 + Math.random() * 500;
        A[i] = Math.random() * 6.28; VA[i] = (Math.random() - 0.5) * 14;
        DELAY[i] = k2 ? 1.25 + Math.random() * 0.9 : (1 - g[1] / H) * 0.42 + (g[0] / W) * 0.4 + Math.random() * 0.22;
      } else { X[i] = g[0]; Y[i] = g[1]; A[i] = g[2]; }
    });
    gl!.bindBuffer(gl!.ARRAY_BUFFER, vbo);
    gl!.bufferData(gl!.ARRAY_BUFFER, buf.byteLength, gl!.DYNAMIC_DRAW);
    dirty = true;
  }

  function step(dt: number, push: Pusher[]) {
    const R = Math.min(120, W * 0.12), pv = Math.min(1, Math.hypot(ptr.vx, ptr.vy) / 900);
    for (let i = 0; i < n; i++) {
      if (DELAY[i] > 0) { DELAY[i] -= dt; continue; }
      const heavy = KIND[i] ? 0.8 : 1;
      let ax = (HX[i] - X[i]) * 58, ay = (HY[i] - Y[i]) * 58;
      if (ptr.on) {
        const dx = X[i] - ptr.x, dy = Y[i] - ptr.y, d2 = dx * dx + dy * dy;
        if (d2 < R * R) {
          const d = Math.sqrt(d2) + 0.01, q = 1 - d / R, f = q * q * (3200 + 9000 * pv) * heavy;
          ax += (dx / d) * f + ptr.vx * q * 5; ay += (dy / d) * f + ptr.vy * q * 5;
          VA[i] += (SEED[i] - 0.5) * q * 130 * dt * (0.2 + pv * 4);
        }
      }
      for (const b of push) {
        const dx = X[i] - b.x, dy = Y[i] - b.y, d2 = dx * dx + dy * dy;
        if (d2 < b.r * b.r) { const d = Math.sqrt(d2) + 0.01, f = (1 - d / b.r) * 16000; ax += (dx / d) * f; ay += (dy / d) * f; }
      }
      const damp = Math.exp(-10.5 * dt);
      VX[i] = (VX[i] + ax * dt) * damp; VY[i] = (VY[i] + ay * dt) * damp;
      X[i] += VX[i] * dt; Y[i] += VY[i] * dt;
      VA[i] = (VA[i] + (HA[i] - A[i]) * 34 * dt) * Math.exp(-7 * dt); A[i] += VA[i] * dt;
    }
  }

  function draw(t: number) {
    let m = 0;
    for (let i = 0; i < n; i++) {
      if (DELAY[i] > 0) continue;
      const j = m++ * STRIDE;
      buf[j] = X[i]; buf[j + 1] = Y[i]; buf[j + 2] = A[i]; buf[j + 3] = LEN[i]; buf[j + 4] = SEED[i]; buf[j + 5] = KIND[i];
      buf[j + 6] = Math.min(1, (Math.abs(HX[i] - X[i]) + Math.abs(HY[i] - Y[i])) / 160);
    }
    const g = gl!;
    g.disable(g.BLEND); g.bindVertexArray(empty);
    g.bindFramebuffer(g.FRAMEBUFFER, fbo); g.viewport(0, 0, bw, bh); g.useProgram(pBg);
    g.bindTexture(g.TEXTURE_2D, mash); g.uniform2f(uRes, bw, bh); g.uniform1f(uT, t); g.uniform3f(uPtr, ptr.x / H, 1 - ptr.y / H, ptr.on);
    g.drawArrays(g.TRIANGLES, 0, 3);
    g.bindFramebuffer(g.FRAMEBUFFER, null); g.viewport(0, 0, canvas.width, canvas.height);
    g.useProgram(pBlit); g.bindTexture(g.TEXTURE_2D, bgTex); g.drawArrays(g.TRIANGLES, 0, 3);
    g.enable(g.BLEND); g.blendFuncSeparate(g.SRC_ALPHA, g.ONE_MINUS_SRC_ALPHA, g.ONE, g.ONE);
    g.useProgram(pG); g.bindVertexArray(vao);
    g.activeTexture(g.TEXTURE1); g.bindTexture(g.TEXTURE_2D, rice); g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, tex);
    g.bindBuffer(g.ARRAY_BUFFER, vbo); g.bufferSubData(g.ARRAY_BUFFER, 0, buf, 0, m * STRIDE);
    g.uniform2f(uView, W, H);
    g.uniform1f(uShadow, 1); g.drawArraysInstanced(g.TRIANGLE_STRIP, 0, 4, m);
    g.uniform1f(uShadow, 0); g.drawArraysInstanced(g.TRIANGLE_STRIP, 0, 4, m);
  }

  let raf = 0, last = 0, visible = true;
  const loop = (now: number) => {
    raf = 0;
    const real = now - last, dt = Math.min(0.033, real / 1000 || 0.016); last = now; clock += dt;
    slow = Math.max(0, slow + (real > 26 && real < 400 ? 1 : -0.6));
    if (slow > 40 && quality > 0.3) { quality *= 0.6; slow = 0; alloc(); }
    const p = o.pushers();
    step(dt * 0.5, p); step(dt * 0.5, p);
    ptr.vx *= 0.86; ptr.vy *= 0.86;
    if (dirty || !o.still || ptr.on) draw(o.still ? 0 : clock);
    dirty = false;
    if (visible && !document.hidden) raf = requestAnimationFrame(loop);
  };
  const wake = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); } };

  const host = canvas.parentElement!;
  let lt = 0;
  const move = (e: PointerEvent) => {
    if (o.still) return;
    const b = canvas.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top, now = performance.now();
    if (ptr.on && now - lt < 120) { const d = Math.max(8, now - lt) / 1000; ptr.vx = ptr.vx * 0.5 + ((x - ptr.x) / d) * 0.5; ptr.vy = ptr.vy * 0.5 + ((y - ptr.y) / d) * 0.5; }
    ptr.x = x; ptr.y = y; ptr.on = 1; lt = now;
  };
  const leave = () => { ptr.on = 0; };
  host.addEventListener("pointermove", move); host.addEventListener("pointerdown", move);
  host.addEventListener("pointerleave", leave); host.addEventListener("pointercancel", leave);
  const up = (e: PointerEvent) => { if (e.pointerType !== "mouse") leave(); };
  host.addEventListener("pointerup", up);

  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) wake(); });
  io.observe(canvas);
  document.addEventListener("visibilitychange", wake);
  let rt = 0, lastW = 0, lastH = 0;
  const ro = new ResizeObserver(() => {
    const b = canvas.getBoundingClientRect();
    if (Math.abs(b.width - lastW) < 2 && Math.abs(b.height - lastH) < 2) return;
    const first = lastW === 0; lastW = b.width; lastH = b.height;
    clearTimeout(rt);
    if (first) { build(true); wake(); } else rt = window.setTimeout(() => { build(false); wake(); }, 160);
  });
  ro.observe(canvas);

  return {
    wake,
    pour(count) {
      for (let c = 0; c < count && n < cap && tops.length; c++) {
        const i = n++, t = ((Math.random() * tops.length) / 3 | 0) * 3, L = tops[t + 2];
        HX[i] = tops[t] + (Math.random() - 0.5) * L; HY[i] = tops[t + 1] - Math.random() * L * 0.9 + L * 0.3; HA[i] = Math.random() * 6.28;
        LEN[i] = L * (0.75 + Math.random() * 0.75); SEED[i] = Math.random(); KIND[i] = 1;
        X[i] = HX[i] + (Math.random() - 0.5) * 70; Y[i] = o.still ? HY[i] : -20 - Math.random() * 120; VY[i] = 500; VX[i] = 0;
        A[i] = HA[i]; VA[i] = (Math.random() - 0.5) * 20; DELAY[i] = o.still ? 0 : Math.random() * 0.7;
      }
      dirty = true; wake();
    },
    destroy() {
      cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); clearTimeout(rt);
      document.removeEventListener("visibilitychange", wake);
      host.removeEventListener("pointermove", move); host.removeEventListener("pointerdown", move);
      host.removeEventListener("pointerleave", leave); host.removeEventListener("pointercancel", leave); host.removeEventListener("pointerup", up);
    },
  };
}
