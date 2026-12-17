/** Glowing suns drawn on two fixed canvases: the background field and the burst effects above the page. */

type RayKind = "grain" | "mixed" | "spark" | "none";
type Motion = "drift" | "loop" | "wave" | "bob";

interface Sun {
  x: number; y: number; vx: number; vy: number;
  r: number; depth: number; color: string;
  motion: Motion; phase: number; speed: number; amp: number; t: number;
  angle: number; spin: number; alpha: number; born: number;
  body: HTMLCanvasElement; rays: HTMLCanvasElement | null;
  /** last drawn screen position, used for hit testing */
  sx: number; sy: number;
}

interface Particle { x: number; y: number; vx: number; vy: number; life: number; size: number; color: string }
interface Burst { x: number; y: number; r: number; age: number; color: string }

const COLORS = ["#fff1c4", "#ffd814", "#ffb300", "#ff9a1f", "#ff7a00"];
const MARGIN = 80;
/** Clicks on these never pop a sun; the dark blocks hide the suns entirely. */
const BLOCKED = "a, button, img, figure, input, textarea, header, footer, .pgallery__stage, .philosophy, .cta";
const TEXT = "main h1, main h2, main h3, main p, main dl, main .btn";

const rand = (a: number, b: number) => a + Math.random() * (b - a);
const pick = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)]!;

function sprite(size: number, dpr: number, draw: (c: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = Math.ceil(size * dpr);
  const c = canvas.getContext("2d")!;
  c.scale(dpr, dpr);
  c.translate(size / 2, size / 2);
  draw(c);
  return canvas;
}

function makeBody(r: number, color: string, dpr: number) {
  return sprite(r * 6, dpr, (c) => {
    const glow = c.createRadialGradient(0, 0, 0, 0, 0, r * 3);
    glow.addColorStop(0, `${color}cc`);
    glow.addColorStop(0.35, `${color}55`);
    glow.addColorStop(1, `${color}00`);
    c.fillStyle = glow;
    c.fillRect(-r * 3, -r * 3, r * 6, r * 6);
    const core = c.createRadialGradient(0, 0, 0, 0, 0, r);
    core.addColorStop(0, "#fffbe8");
    core.addColorStop(0.55, color);
    core.addColorStop(1, "#ff8a00");
    c.fillStyle = core;
    c.beginPath();
    c.arc(0, 0, r, 0, Math.PI * 2);
    c.fill();
  });
}

function makeRays(kind: RayKind, r: number, dpr: number) {
  if (kind === "none") return null;
  return sprite(r * 7, dpr, (c) => {
    c.strokeStyle = c.fillStyle = "#ff9a00";
    c.lineCap = "round";
    c.lineWidth = Math.max(1, r * 0.13);
    const count = kind === "spark" ? 8 : kind === "grain" ? 14 : 12;
    for (let i = 0; i < count; i++) {
      c.save();
      c.rotate((i / count) * Math.PI * 2);
      if (kind === "grain") {
        // seed-shaped rays, as on the Kazakh sun
        c.beginPath();
        c.ellipse(r * 1.75, 0, r * 0.38, r * 0.15, 0, 0, Math.PI * 2);
        c.fill();
      } else if (kind === "spark") {
        const len = r * (i % 2 ? 2.2 : 3.3);
        c.beginPath();
        c.moveTo(r * 1.15, -r * 0.09);
        c.lineTo(len, 0);
        c.lineTo(r * 1.15, r * 0.09);
        c.fill();
      } else {
        c.beginPath();
        c.moveTo(r * 1.3, 0);
        if (i % 2) {
          for (let x = 0; x <= r; x += r / 10) c.lineTo(r * 1.3 + x, Math.sin((x / r) * Math.PI * 3) * r * 0.14);
        } else c.lineTo(r * 2.2, 0);
        c.stroke();
      }
      c.restore();
    }
  });
}

export function startSuns(back: HTMLCanvasElement, front: HTMLCanvasElement) {
  const bg = back.getContext("2d");
  const fx = front.getContext("2d");
  if (!bg || !fx || typeof window.matchMedia !== "function") return () => {};

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  let width = 0, height = 0, frame = 0, last = 0;
  let suns: Sun[] = [];
  let particles: Particle[] = [];
  let bursts: Burst[] = [];
  let textRects: DOMRect[] = [];
  let hovered: Sun | null = null;
  const timers = new Set<number>();

  const createSun = (born: number): Sun => {
    const r = rand(5, 30);
    const color = pick(COLORS);
    const dir = rand(0, Math.PI * 2);
    const v = rand(4, 18);
    return {
      x: rand(0, width), y: rand(0, height), vx: Math.cos(dir) * v, vy: Math.sin(dir) * v,
      r, depth: rand(0.04, 0.22), color,
      motion: pick<Motion>(["drift", "loop", "wave", "bob"]), phase: rand(0, 7), speed: rand(0.25, 0.9) * pick([-1, 1]),
      amp: rand(14, 55), t: rand(0, 50),
      angle: rand(0, 7), spin: rand(0.08, 0.4) * pick([-1, 1]), alpha: born ? 0 : 1, born,
      body: makeBody(r, color, dpr), rays: makeRays(pick<RayKind>(["grain", "mixed", "spark", "none"]), r, dpr),
      sx: -999, sy: -999,
    };
  };

  const measureText = () => {
    textRects = [...document.querySelectorAll(TEXT)]
      .map((el) => el.getBoundingClientRect())
      .filter((r) => r.bottom > -100 && r.top < height + 100);
  };

  const wrap = (v: number, size: number) => ((((v + MARGIN) % size) + size) % size) - MARGIN;

  const place = (s: Sun) => {
    const a = s.phase + s.t * s.speed;
    let x = s.x, y = s.y;
    if (s.motion === "loop") { x += Math.cos(a) * s.amp; y += Math.sin(a) * s.amp; }
    else if (s.motion === "wave") y += Math.sin(a * 2) * s.amp * 0.6;
    else if (s.motion === "bob") y += Math.sin(a) * s.amp * 1.6;
    else x += Math.sin(a * 0.5) * s.amp * 0.3;
    s.sx = wrap(x, width + MARGIN * 2);
    s.sy = wrap(y - window.scrollY * (reduce ? 0 : s.depth), height + MARGIN * 2);
  };

  const drawSprite = (c: CanvasRenderingContext2D, img: HTMLCanvasElement) => {
    const size = img.width / dpr;
    c.drawImage(img, -size / 2, -size / 2, size, size);
  };

  const drawSuns = (dt: number) => {
    bg.clearRect(0, 0, width, height);
    for (const s of suns) {
      const slow = s === hovered ? 0.12 : 1;
      s.t += dt * slow;
      s.x += s.vx * dt * slow;
      s.y += s.vy * dt * slow;
      s.angle += s.spin * dt * slow;
      place(s);
      const nearText = textRects.some((r) => s.sx > r.left - s.r * 2 && s.sx < r.right + s.r * 2 && s.sy > r.top - s.r * 2 && s.sy < r.bottom + s.r * 2);
      const goal = nearText ? 0.16 : 0.9;
      s.alpha += (goal - s.alpha) * (reduce ? 1 : 0.06);
      bg.save();
      bg.globalAlpha = s.alpha;
      bg.translate(s.sx, s.sy);
      drawSprite(bg, s.body);
      if (s.rays) { bg.rotate(s.angle); drawSprite(bg, s.rays); }
      bg.restore();
    }
  };

  const star = (x: number, y: number, len: number, alpha: number) => {
    fx.save();
    fx.globalAlpha = alpha;
    fx.fillStyle = "#ffd814";
    fx.translate(x, y);
    fx.beginPath();
    for (let i = 0; i < 8; i++) {
      const radius = i % 2 ? len * 0.12 : len;
      const a = (i / 8) * Math.PI * 2;
      fx.lineTo(Math.cos(a) * radius, Math.sin(a) * radius);
    }
    fx.fill();
    fx.restore();
  };

  const drawBursts = (dt: number) => {
    fx.clearRect(0, 0, width, height);
    bursts = bursts.filter((b) => (b.age += dt) < 0.7);
    for (const b of bursts) {
      const k = b.age / 0.7;
      const flash = fx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r * 4);
      flash.addColorStop(0, `rgba(255,250,220,${Math.max(0, 1 - k * 2.5)})`);
      flash.addColorStop(1, "rgba(255,200,40,0)");
      fx.fillStyle = flash;
      fx.fillRect(b.x - b.r * 4, b.y - b.r * 4, b.r * 8, b.r * 8);
      star(b.x, b.y, b.r * (2 + k * 3), 1 - k);
      fx.strokeStyle = b.color;
      fx.globalAlpha = 1 - k;
      fx.lineWidth = 2;
      fx.beginPath();
      fx.arc(b.x, b.y, b.r + k * 80, 0, Math.PI * 2);
      fx.stroke();
      fx.globalAlpha = 1;
    }
    particles = particles.filter((p) => (p.life -= dt) > 0);
    for (const p of particles) {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 90 * dt;
      fx.globalAlpha = Math.min(1, p.life * 1.6);
      fx.fillStyle = p.color;
      fx.beginPath();
      fx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      fx.fill();
    }
    fx.globalAlpha = 1;
  };

  const loop = (now: number) => {
    frame = requestAnimationFrame(loop);
    const dt = Math.min((now - (last || now)) / 1000, 0.05);
    last = now;
    drawSuns(dt);
    drawBursts(dt);
  };

  const redraw = () => { measureText(); if (reduce) drawSuns(0); };

  const resize = () => {
    width = window.innerWidth;
    height = window.innerHeight;
    for (const c of [back, front]) { c.width = width * dpr; c.height = height * dpr; }
    bg.setTransform(dpr, 0, 0, dpr, 0, 0);
    fx.setTransform(dpr, 0, 0, dpr, 0, 0);
    // about 46 suns on a desktop screen, fewer on phones
    const count = Math.round(Math.min(46, Math.max(18, (width * height) / 26000)));
    suns = Array.from({ length: count }, () => createSun(0));
    redraw();
  };

  const hit = (e: MouseEvent) => {
    if (e.target instanceof Element && e.target.closest(BLOCKED)) return null;
    return suns.find((s) => Math.hypot(e.clientX - s.sx, e.clientY - s.sy) <= Math.max(s.r * 1.4, 14)) ?? null;
  };

  const onMove = (e: PointerEvent) => {
    hovered = e.pointerType === "mouse" ? hit(e) : null;
    document.documentElement.style.cursor = hovered ? "pointer" : "";
  };

  const onClick = (e: MouseEvent) => {
    const s = hit(e);
    if (!s) return;
    suns = suns.filter((other) => other !== s);
    hovered = null;
    document.documentElement.style.cursor = "";
    if (!reduce) {
      bursts.push({ x: s.sx, y: s.sy, r: s.r, age: 0, color: s.color });
      for (let i = 0; i < 28; i++) {
        const a = rand(0, Math.PI * 2), v = rand(60, 260);
        particles.push({ x: s.sx, y: s.sy, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: rand(0.5, 1.2), size: rand(1, 3), color: pick(COLORS) });
      }
    } else drawSuns(0);
    const timer = window.setTimeout(() => {
      timers.delete(timer);
      suns.push(createSun(1));
      if (reduce) drawSuns(0);
    }, rand(2000, 3000));
    timers.add(timer);
  };

  resize();
  // text positions change with layout and reveal animations
  const measureTimer = window.setInterval(measureText, 600);
  window.addEventListener("resize", resize);
  window.addEventListener("scroll", redraw, { passive: true });
  window.addEventListener("pointermove", onMove);
  window.addEventListener("click", onClick);
  if (!reduce) frame = requestAnimationFrame(loop);

  return () => {
    cancelAnimationFrame(frame);
    clearInterval(measureTimer);
    timers.forEach(clearTimeout);
    window.removeEventListener("resize", resize);
    window.removeEventListener("scroll", redraw);
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("click", onClick);
    document.documentElement.style.cursor = "";
  };
}
