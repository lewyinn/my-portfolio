"use client";

import { useEffect, useRef } from "react";

const PX = 4;
const STAR_PX = 3;

const PLANE = [
  "......##.......",
  "......###......",
  "##....####.....",
  "###############",
  "##....####.....",
  "......###......",
  "......##.......",
];
const PLANE_W = PLANE[0].length * 3;
const PLANE_H = PLANE.length * 3;

type Point = { x: number; y: number; a: number };

type Meteor = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  head: Point[];
  tail: Point[];
  wait: number;
};

type Plane = { x: number; y: number; vx: number; phase: number };

type Particle = { x: number; y: number; vx: number; vy: number; life: number; max: number; size: number };

type Star = { x: number; y: number; a: number; phase: number; speed: number };

const snap = (value: number, size = PX) => Math.round(value / size) * size;
const rand = (min: number, max: number) => min + Math.random() * (max - min);
const gaussian = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;

function createMeteor(width: number, height: number, initial: boolean): Meteor {
  const angle = rand(0.38, 0.6);
  const speed = rand(140, 260);
  const length = rand(260, 480);
  const ux = Math.cos(angle);
  const uy = Math.sin(angle);
  const radius = rand(14, 26);

  const head = Array.from({ length: Math.round(rand(40, 70)) }, () => ({
    x: gaussian() * radius * 1.4,
    y: gaussian() * radius * 0.85,
    a: rand(0.4, 0.95),
  }));

  const tail: Point[] = [];
  for (let d = radius * 0.8; d < length; d += rand(5, 10)) {
    const fade = 1 - d / length;
    const spread = 2 + fade * radius * 0.35;
    const jitter = gaussian() * spread;
    tail.push({ x: -ux * d - uy * jitter, y: -uy * d + ux * jitter, a: 0.06 + fade * 0.6 });
  }

  const fromTop = Math.random() < width / (width + height * 2);
  return {
    x: fromTop ? rand(-width * 0.3, width) : -radius * 2,
    y: fromTop ? -radius * 2 : rand(-height * 0.2, height * 0.6),
    vx: ux * speed,
    vy: uy * speed,
    radius,
    head,
    tail,
    wait: initial ? rand(0, 1.5) : rand(0.2, 1.4),
  };
}

function createPlane(height: number): Plane {
  return {
    x: -PLANE_W - rand(0, 80),
    y: rand(height * 0.15, height * 0.7),
    vx: rand(70, 110),
    phase: rand(0, Math.PI * 2),
  };
}

function explode(particles: Particle[], x: number, y: number) {
  for (let i = 0; i < 90; i += 1) {
    const angle = rand(0, Math.PI * 2);
    const speed = rand(30, 260) * (Math.random() < 0.25 ? 0.4 : 1);
    const max = rand(0.6, 1.6);
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 30,
      life: max,
      max,
      size: Math.random() < 0.3 ? 6 : PX,
    });
  }
}

export function PixelMeteors({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let stars: Star[] = [];
    let meteors: Meteor[] = [];
    let planes: Plane[] = [];
    let particles: Particle[] = [];
    let flashes: { x: number; y: number; life: number }[] = [];
    let nextPlane = 0;
    let frame = 0;
    let last = 0;
    let visible = true;

    const setup = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      stars = Array.from({ length: Math.round((width * height) / 4500) }, () => ({
        x: snap(rand(0, width), STAR_PX),
        y: snap(rand(0, height), STAR_PX),
        a: rand(0.05, 0.4),
        phase: rand(0, Math.PI * 2),
        speed: rand(0.4, 1.6),
      }));
      meteors = Array.from({ length: Math.max(6, Math.min(16, Math.round(width / 110))) }, () =>
        createMeteor(width, height, true),
      );
      planes = reduced ? [{ ...createPlane(height), x: width * 0.3 }] : [];
      particles = [];
      flashes = [];
      nextPlane = rand(1, 3);
    };

    const pixel = (x: number, y: number, alpha: number, size = PX) => {
      ctx.fillStyle = `rgba(255,255,255,${alpha})`;
      ctx.fillRect(snap(x, size), snap(y, size), size, size);
    };

    const drawPlane = (plane: Plane, time: number) => {
      const bob = Math.sin(time / 600 + plane.phase) * 2;
      PLANE.forEach((row, r) =>
        [...row].forEach((cell, c) => {
          if (cell === "#") pixel(plane.x + c * 3, plane.y + bob + r * 3, 0.9, 3);
        }),
      );
      if (Math.sin(time / 180 + plane.phase) > 0.4) {
        pixel(plane.x + 18, plane.y + bob - 3, 1, 3);
        pixel(plane.x + 18, plane.y + bob + PLANE_H, 1, 3);
      }
    };

    const draw = (time: number) => {
      const dt = last ? Math.min((time - last) / 1000, 0.05) : 0;
      last = time;
      ctx.clearRect(0, 0, width, height);

      for (const star of stars) {
        const twinkle = reduced ? 1 : 0.55 + 0.45 * Math.sin((time / 1000) * star.speed + star.phase);
        pixel(star.x, star.y, star.a * twinkle, STAR_PX);
      }

      nextPlane -= dt;
      if (nextPlane <= 0 && planes.length < 2) {
        planes.push(createPlane(height));
        nextPlane = rand(4, 9);
      }
      planes = planes.filter((plane) => {
        plane.x += plane.vx * dt;
        drawPlane(plane, time);
        return plane.x < width + 20;
      });

      meteors.forEach((meteor, i) => {
        if (meteor.wait > 0 && !reduced) {
          meteor.wait -= dt;
          return;
        }
        meteor.x += meteor.vx * dt;
        meteor.y += meteor.vy * dt;

        for (const p of meteor.tail) pixel(meteor.x + p.x, meteor.y + p.y, p.a);
        for (const p of meteor.head) pixel(meteor.x + p.x, meteor.y + p.y, p.a * (reduced ? 1 : rand(0.7, 1)));

        const hit = planes.findIndex(
          (plane) =>
            meteor.x > plane.x - meteor.radius * 0.5 &&
            meteor.x < plane.x + PLANE_W + meteor.radius * 0.5 &&
            meteor.y > plane.y - meteor.radius * 0.5 &&
            meteor.y < plane.y + PLANE_H + meteor.radius * 0.5,
        );
        if (hit !== -1 && !reduced) {
          const plane = planes[hit];
          explode(particles, plane.x + PLANE_W / 2, plane.y + PLANE_H / 2);
          flashes.push({ x: plane.x + PLANE_W / 2, y: plane.y + PLANE_H / 2, life: 0.35 });
          planes.splice(hit, 1);
          meteors[i] = createMeteor(width, height, false);
          return;
        }

        const end = meteor.tail[meteor.tail.length - 1] ?? { x: 0, y: 0 };
        if (meteor.x + end.x > width + 20 || meteor.y + end.y > height + 20) {
          meteors[i] = createMeteor(width, height, false);
        }
      });

      flashes = flashes.filter((flash) => {
        flash.life -= dt;
        const progress = 1 - flash.life / 0.35;
        const r = 10 + progress * 50;
        for (let k = 0; k < 28; k += 1) {
          const angle = (k / 28) * Math.PI * 2;
          pixel(flash.x + Math.cos(angle) * r, flash.y + Math.sin(angle) * r, (1 - progress) * 0.9);
        }
        return flash.life > 0;
      });

      particles = particles.filter((p) => {
        p.life -= dt;
        p.vy += 120 * dt;
        p.vx *= 1 - 0.8 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        pixel(p.x, p.y, Math.max(0, p.life / p.max), p.size);
        return p.life > 0;
      });

      if (!reduced && visible) frame = requestAnimationFrame(draw);
    };

    const start = () => {
      cancelAnimationFrame(frame);
      last = 0;
      frame = requestAnimationFrame(draw);
    };

    setup();
    start();

    const resize = new ResizeObserver(() => {
      setup();
      if (reduced) start();
    });
    resize.observe(canvas);

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !reduced) start();
    });
    observer.observe(canvas);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      observer.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className={`block h-full w-full ${className}`} />;
}
