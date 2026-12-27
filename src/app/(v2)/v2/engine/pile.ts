/** A heap of kerak: crumbs fall, land on a column heightfield, roll downhill and stay put. */
export interface PileHandle { pour: (x: number | null, n: number) => void; destroy: () => void }

const COL = 4;

export function startPile(
  canvas: HTMLCanvasElement,
  o: { atlas: string; still: boolean; onCount: (n: number) => void },
): PileHandle {
  const ctx = canvas.getContext("2d")!;
  const heap = document.createElement("canvas"), hctx = heap.getContext("2d")!;
  const img = new Image();
  let W = 1, H = 1, dpr = 1, cols = new Float32Array(1), raf = 0, last = 0, poured = 0, ready = false, visible = false;
  type C = { x: number; y: number; vx: number; vy: number; a: number; va: number; s: number; k: number };
  let air: C[] = [];

  const sprite = (g: CanvasRenderingContext2D, x: number, y: number, a: number, s: number, k: number) => {
    const c = Math.cos(a) * dpr, n = Math.sin(a) * dpr;
    g.setTransform(c, n, -n, c, x * dpr, y * dpr);
    g.drawImage(img, (k % 8) * 64, (k >> 3) * 64, 64, 64, -s / 2, -s / 2, s, s);
  };
  const top = (x: number) => cols[Math.max(0, Math.min(cols.length - 1, (x / COL) | 0))];
  const settle = (x: number, s: number) => {
    let c = Math.max(1, Math.min(cols.length - 2, (x / COL) | 0));
    for (let i = 0; i < 60; i++) {
      const l = cols[c] - cols[c - 1], r = cols[c] - cols[c + 1];
      if (Math.max(l, r) < 3.4) break;
      c += l > r ? -1 : 1;
      if (c < 1 || c > cols.length - 2) { c = Math.max(1, Math.min(cols.length - 2, c)); break; }
    }
    const span = Math.max(1, Math.round(s / COL / 2.6));
    const y = H - cols[c] - s * 0.18;
    for (let i = -span; i <= span; i++) { const j = c + i; if (j >= 0 && j < cols.length) cols[j] += (s * 0.2) * (1 - Math.abs(i) / (span + 1)); }
    sprite(hctx, c * COL + Math.random() * COL, y, Math.random() * 6.28, s, (Math.random() * 64) | 0);
  };

  function build() {
    const b = canvas.getBoundingClientRect();
    W = Math.max(1, b.width); H = Math.max(1, b.height); dpr = Math.min(window.devicePixelRatio || 1, 2);
    for (const c of [canvas, heap]) { c.width = W * dpr; c.height = H * dpr; }
    cols = new Float32Array(Math.ceil(W / COL)); air = [];
    const crest = W < 760 ? 0.6 : 0.72, base = H * 0.13, hill = H * (W < 760 ? 0.27 : 0.44), wide = W < 760 ? 0.5 : 0.2;
    const goal = (x: number) => base * (0.75 + 0.25 * Math.sin(x * 0.011)) + hill * Math.exp(-(((x / W - crest) / wide) ** 2));
    for (let y = -6; y < base + hill; y += 5)
      for (let x = -6; x < W + 6; x += 9) {
        if (y > goal(x) * (0.94 + Math.random() * 0.1)) continue;
        const s = 13 + Math.random() * 14;
        sprite(hctx, x + (Math.random() - 0.5) * 9, H - y, Math.random() * 6.28, s, (Math.random() * 64) | 0);
      }
    for (let i = 0; i < cols.length; i++) cols[i] = goal(i * COL);
    paint();
  }
  const paint = () => {
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, canvas.width, canvas.height); ctx.drawImage(heap, 0, 0);
    for (const c of air) sprite(ctx, c.x, c.y, c.a, c.s, c.k);
  };
  const loop = (now: number) => {
    raf = 0;
    const dt = Math.min(0.033, (now - last) / 1000 || 0.016); last = now;
    air = air.filter((c) => {
      c.vy += 1500 * dt; c.x += c.vx * dt; c.y += c.vy * dt; c.a += c.va * dt;
      if (c.y >= H - top(c.x)) { settle(c.x, c.s); return false; }
      return true;
    });
    paint();
    if (air.length && visible) raf = requestAnimationFrame(loop);
  };
  const pour = (x: number | null, n: number) => {
    if (!ready) return;
    const full = Math.max(...cols) > H * 0.9;
    for (let i = 0; i < n && !full && air.length < 700; i++) {
      const cx = x ?? W * (W < 760 ? 0.6 : 0.72), s = 13 + Math.random() * 14;
      const px = cx + (Math.random() - 0.5) * 46;
      if (o.still) settle(px, s);
      else air.push({ x: px, y: -20 - Math.random() * 180, vx: (Math.random() - 0.5) * 90, vy: 120 + Math.random() * 160, a: Math.random() * 6, va: (Math.random() - 0.5) * 16, s, k: (Math.random() * 64) | 0 });
      poured++;
    }
    o.onCount(poured);
    if (o.still) paint();
    else if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); }
  };

  let lastW = 0, lastH = 0;
  const ro = new ResizeObserver(() => {
    const b = canvas.getBoundingClientRect();
    if (!ready || (Math.abs(b.width - lastW) < 2 && Math.abs(b.height - lastH) < 2)) return;
    lastW = b.width; lastH = b.height; build();
  });
  let greeted = false;
  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible && ready && !greeted && !o.still) { greeted = true; for (let i = 0; i < 6; i++) setTimeout(() => pour(null, 26), 250 + i * 170); }
  }, { threshold: 0.3 });
  img.onload = () => { ready = true; const b = canvas.getBoundingClientRect(); lastW = b.width; lastH = b.height; build(); ro.observe(canvas); io.observe(canvas); };
  img.src = o.atlas;
  return { pour, destroy() { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); } };
}
