"use client";

import { useEffect, useRef } from "react";
import { INTRO_KEY } from "@/lib/intro";

const FONT: Record<string, string[]> = {
  r: [".....", ".....", "#.##.", "##..#", "#....", "#....", "#...."],
  i: ["..#..", ".....", ".##..", "..#..", "..#..", "..#..", ".###."],
  d: ["....#", "....#", ".####", "#...#", "#...#", "#...#", ".####"],
  h: ["#....", "#....", "#.##.", "##..#", "#...#", "#...#", "#...#"],
  o: [".....", ".....", ".###.", "#...#", "#...#", "#...#", ".###."],
};

const ASSEMBLE = 2.4;
const FADE = 0.9;
const END = 3.6;

type Particle = {
  tx: number;
  ty: number;
  sx: number;
  sy: number;
  delay: number;
  alpha: number;
  vx: number;
  vy: number;
  cursor: boolean;
};

function build(width: number, height: number, cell: number): Particle[] {
  const sub = cell / 2;
  const cols = 5 * 6 + 2;
  const ox = Math.round((width - cols * cell) / 2);
  const oy = Math.round((height - 7 * cell) / 2);
  const radius = Math.max(width, height) * 0.7;
  const out: Particle[] = [];

  const add = (tx: number, ty: number, cursor: boolean) => {
    const angle = Math.random() * Math.PI * 2;
    const r = radius * (0.6 + Math.random() * 0.6);
    out.push({
      tx,
      ty,
      sx: width / 2 + Math.cos(angle) * r,
      sy: height / 2 + Math.sin(angle) * r * 0.7,
      delay: Math.random() * 0.7,
      alpha: 0.6 + Math.random() * 0.4,
      vx: (-40 - Math.random() * 120) * (cell / 16),
      vy: (60 + Math.random() * 260) * (cell / 16),
      cursor,
    });
  };

  const block = (x: number, y: number, cursor: boolean) => {
    for (let a = 0; a < 2; a += 1) for (let b = 0; b < 2; b += 1) add(x + a * sub, y + b * sub, cursor);
  };

  [..."ridho"].forEach((ch, n) =>
    FONT[ch].forEach((row, y) =>
      [...row].forEach((cellChar, x) => {
        if (cellChar === "#") block(ox + (n * 6 + x) * cell, oy + y * cell, false);
      }),
    ),
  );
  for (let y = 5; y < 7; y += 1) block(ox + 30 * cell, oy + y * cell, true);
  return out;
}

const ease = (p: number) => 1 - Math.pow(1 - p, 3);

export function IntroLoader() {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!root || !canvas || !ctx) return;

    const html = document.documentElement;
    let seen = false;
    try {
      seen = sessionStorage.getItem(INTRO_KEY) === "1";
    } catch {}
    if (seen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.hidden = true;
      return;
    }

    const width = window.innerWidth;
    const height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cell = Math.max(8, Math.min(18, Math.floor(width / 48 / 2) * 2));
    const sub = cell / 2;
    const snap = Math.max(2, sub / 2);
    const particles = build(width, height, cell);
    const previousOverflow = html.style.overflow;
    html.style.overflow = "hidden";
    root.style.background = "transparent";

    let frame = 0;
    let start = 0;

    const cleanup = () => {
      cancelAnimationFrame(frame);
      html.style.overflow = previousOverflow;
      window.removeEventListener("keydown", finish);
      root.removeEventListener("pointerdown", finish);
    };

    function finish() {
      cleanup();
      root!.hidden = true;
      try {
        sessionStorage.setItem(INTRO_KEY, "1");
      } catch {}
    }

    const draw = (now: number) => {
      if (!start) start = now;
      const t = (now - start) / 1000;
      ctx.clearRect(0, 0, width, height);
      const cover = t < ASSEMBLE + 0.1 ? 1 : Math.max(0, 1 - (t - ASSEMBLE - 0.1) / FADE);
      ctx.globalAlpha = cover;
      ctx.fillStyle = "#000";
      ctx.fillRect(0, 0, width, height);
      ctx.fillStyle = "#fff";

      for (const p of particles) {
        let x: number;
        let y: number;
        let alpha: number;
        if (t < ASSEMBLE) {
          const q = ease(Math.min(1, Math.max(0, (t - p.delay) / 1.1)));
          x = p.sx + (p.tx - p.sx) * q;
          y = p.sy + (p.ty - p.sy) * q;
          alpha = q >= 1 ? (p.cursor ? (Math.floor(t * 2.2) % 2 ? 0 : 1) : Math.min(1, p.alpha + 0.25)) : p.alpha * Math.min(1, q * 1.4 + 0.15);
        } else {
          const d = Math.max(0, t - ASSEMBLE - p.delay * 0.3);
          x = p.tx + p.vx * d;
          y = p.ty + p.vy * d + 160 * (cell / 16) * d * d;
          alpha = Math.max(0, p.alpha * (1 - d / 1.1));
        }
        if (alpha <= 0) continue;
        ctx.globalAlpha = alpha;
        ctx.fillRect(Math.round(x / snap) * snap, Math.round(y / snap) * snap, sub - 1, sub - 1);
      }
      ctx.globalAlpha = 1;

      if (t < END) frame = requestAnimationFrame(draw);
      else finish();
    };

    window.addEventListener("keydown", finish);
    root.addEventListener("pointerdown", finish);
    frame = requestAnimationFrame(draw);

    return cleanup;
  }, []);

  return (
    <div ref={rootRef} aria-hidden="true" className="intro fixed inset-0 z-[100] bg-ink">
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
