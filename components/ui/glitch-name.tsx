"use client";

import { useEffect, useState } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789#%&*+=<>/\\[]{}";
const FRAME = 45;
const STEPS = 16;

const randomGlyph = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)];

function scramble(from: string, to: string, progress: number) {
  const length = Math.round(from.length + (to.length - from.length) * progress);
  let out = "";
  for (let i = 0; i < length; i += 1) {
    const settle = (i / Math.max(length, 1)) * 0.7 + 0.25;
    if (progress >= settle) out += to[i] ?? "";
    else if (to[i] === " " && progress > 0.5) out += " ";
    else out += randomGlyph();
  }
  return out;
}

export function GlitchName({ names, holds }: { names: readonly string[]; holds: readonly number[] }) {
  const [text, setText] = useState(names[0]);
  const [glitching, setGlitching] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let index = 0;
    let timer = 0;
    let step = 0;

    const tick = () => {
      const from = names[index];
      const to = names[(index + 1) % names.length];
      step += 1;
      if (step <= STEPS) {
        setText(scramble(from, to, step / STEPS));
        timer = window.setTimeout(tick, FRAME);
        return;
      }
      index = (index + 1) % names.length;
      step = 0;
      setText(to);
      setGlitching(false);
      timer = window.setTimeout(start, holds[index] ?? 3000);
    };

    const start = () => {
      setGlitching(true);
      tick();
    };

    timer = window.setTimeout(start, holds[0] ?? 3000);
    return () => window.clearTimeout(timer);
  }, [names, holds]);

  return (
    <span className="relative grid">
      <span className="invisible col-start-1 row-start-1">{names[0]}</span>
      <span
        aria-hidden="true"
        data-text={text}
        className={`col-start-1 row-start-1 ${glitching ? "glitch" : ""}`}
      >
        {text}
      </span>
    </span>
  );
}
