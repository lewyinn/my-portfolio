"use client";

import { useEffect, useRef, type ReactNode } from "react";

const CELL = 4;
const SEED = 4;
const QUIET_PAD = 36;

type Point = [number, number];

const NOSE: Point = [1110, 70];
const WING_TIP: Point = [690, 235];
const FOLD: Point = [835, 288];
const KEEL: Point = [862, 338];
const TAIL: Point = [812, 430];

function hash(x: number, y: number, s: number) {
  let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(s, 982451653);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

function valueNoise(x: number, y: number, s: number) {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  let u = x - xi;
  let v = y - yi;
  u = u * u * (3 - 2 * u);
  v = v * v * (3 - 2 * v);
  const a = hash(xi, yi, s);
  const b = hash(xi + 1, yi, s);
  const c = hash(xi, yi + 1, s);
  const d = hash(xi + 1, yi + 1, s);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

function fbm(x: number, y: number, s: number) {
  return valueNoise(x, y, s) * 0.5 + valueNoise(x * 2, y * 2, s + 1) * 0.3 + valueNoise(x * 4, y * 4, s + 2) * 0.2;
}

function side(p: Point, a: Point, b: Point) {
  return (p[0] - b[0]) * (a[1] - b[1]) - (a[0] - b[0]) * (p[1] - b[1]);
}

function inTriangle(p: Point, a: Point, b: Point, c: Point) {
  const d1 = side(p, a, b);
  const d2 = side(p, b, c);
  const d3 = side(p, c, a);
  return !((d1 < 0 || d2 < 0 || d3 < 0) && (d1 > 0 || d2 > 0 || d3 > 0));
}

const TRAIL: [number, number, number][] = Array.from({ length: 61 }, (_, i) => {
  const t = i / 60;
  const u = 1 - t;
  return [u * u * -1100 + 2 * u * t * 380 + t * t * 790, u * u * 450 + 2 * u * t * 560 + t * t * 305, t];
});

function nearestTrail(x: number, y: number) {
  let best = Infinity;
  let at = 0;
  for (const [px, py, t] of TRAIL) {
    const d = (x - px) ** 2 + (y - py) ** 2;
    if (d < best) {
      best = d;
      at = t;
    }
  }
  return [best, at] as const;
}

function density(x: number, y: number, time: number, best: number, at: number) {
  const width = 4 + at * 26;
  const nearTrail = best < width * width * 6;
  const nearPlane = x > 540 && x < 1160 && y > 30 && y < 480;
  if (!nearTrail && !nearPlane) return 0.025;

  const bob = Math.sin(time * 1.6) * 8;
  const n = fbm((x + time * 45) / 60, y / 60, SEED);
  let d = 0;

  if (nearPlane) {
    const p: Point = [x - Math.sin(time * 0.8) * 5, y - bob];
    if (inTriangle(p, NOSE, WING_TIP, FOLD)) d = 0.95;
    else if (inTriangle(p, NOSE, FOLD, KEEL)) d = 0.35;
    else if (inTriangle(p, NOSE, KEEL, TAIL)) d = 0.7;
    if (d > 0) d *= 0.15 + 0.85 * Math.min(1, Math.max(0, (x - 700) / 240 + (n - 0.5) * 0.9));
    if (x < 900) d = Math.max(d, Math.max(0, 1 - Math.hypot(x - 760, (y - 300 - bob) * 1.4) / 210) * Math.max(0, n - 0.45) * 1.7);
  }

  if (nearTrail) {
    const trail =
      Math.exp(-best / (width * width)) * (0.16 + 0.64 * at * at) * (0.4 + n) * (0.55 + 0.45 * Math.cos(at * 50 - time * 5));
    d = Math.max(d, trail);
  }

  return Math.min(1, d + 0.025);
}

export function PixelPlane({ children, className = "" }: { children: ReactNode; className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const content = contentRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !content || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let cols = 0;
    let rows = 0;
    let cells = new Float32Array(0);
    let quiet = { left: 0, top: 0, right: 0, bottom: 0 };
    let frame = 0;
    let last = 0;
    let time = 0;
    let visible = true;

    const setup = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const wide = width >= 768;
      const scale = wide ? Math.min(height / 520, width / 1200) : width / 720;
      const offsetX = wide ? Math.max((width - 1200 * scale) / 2, width - 1200 * scale - 48) : -480 * scale;
      const offsetY = wide ? (height - 520 * scale) / 2 : height - 520 * scale;

      const box = canvas.getBoundingClientRect();
      const text = (content.querySelector("[data-quiet]") ?? content).getBoundingClientRect();
      quiet = {
        left: text.left - box.left - QUIET_PAD,
        top: text.top - box.top - QUIET_PAD,
        right: text.right - box.left + QUIET_PAD,
        bottom: text.bottom - box.top + QUIET_PAD,
      };

      cols = Math.ceil(width / CELL);
      rows = Math.ceil(height / CELL);
      cells = new Float32Array(cols * rows * 4);
      for (let j = 0; j < rows; j += 1) {
        for (let i = 0; i < cols; i += 1) {
          const x = (i * CELL + CELL / 2 - offsetX) / scale;
          const y = (j * CELL + CELL / 2 - offsetY) / scale;
          const [best, at] = nearestTrail(x, y);
          const k = (j * cols + i) * 4;
          cells[k] = x;
          cells[k + 1] = y;
          cells[k + 2] = best;
          cells[k + 3] = at;
        }
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "#fff";
      const tick = Math.floor(time * 6);
      for (let j = 0; j < rows; j += 1) {
        const sy = j * CELL;
        for (let i = 0; i < cols; i += 1) {
          const sx = i * CELL;
          const k = (j * cols + i) * 4;
          let d = density(cells[k], cells[k + 1], time, cells[k + 2], cells[k + 3]);
          if (sx > quiet.left && sx < quiet.right && sy > quiet.top && sy < quiet.bottom) d *= 0.05;
          if (d < 0.02 || 0.75 * hash(i, j, SEED) + 0.25 * hash(i, j, SEED + tick) > d * 1.1) continue;
          ctx.globalAlpha = Math.min(1, 0.22 + d * 0.78 * (0.55 + hash(j, i, SEED + 9) * 0.45));
          ctx.fillRect(sx, sy, CELL - 1, CELL - 1);
        }
      }
      ctx.globalAlpha = 1;
    };

    const loop = (now: number) => {
      if (!visible) return;
      frame = requestAnimationFrame(loop);
      if (last && now - last < 50) return;
      time += last ? (now - last) / 1000 : 0;
      last = now;
      draw();
    };

    const start = () => {
      cancelAnimationFrame(frame);
      last = 0;
      if (reduced) draw();
      else frame = requestAnimationFrame(loop);
    };

    setup();
    start();

    const resize = new ResizeObserver(() => {
      setup();
      draw();
    });
    resize.observe(canvas);
    resize.observe(content);

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else cancelAnimationFrame(frame);
    });
    observer.observe(canvas);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      observer.disconnect();
    };
  }, []);

  return (
    <div className={`relative ${className}`}>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 block h-full w-full [mask-image:linear-gradient(to_bottom,transparent,black_14%,black_86%,transparent)]"
      />
      <div ref={contentRef} className="relative">
        {children}
      </div>
    </div>
  );
}
