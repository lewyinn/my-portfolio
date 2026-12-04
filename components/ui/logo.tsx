"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const WORD = "ridho";
const HOLD_MS = 3000;
const ERASE_MS = 90;
const EMPTY_MS = 450;
const TYPE_MS = 150;

type LogoProps = {
  href?: string;
  label: string;
  className?: string;
};

export function Logo({ href = "/", label, className = "" }: LogoProps) {
  const [length, setLength] = useState(WORD.length);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let timer: number;
    let current = WORD.length;

    const erase = () => {
      setTyping(true);
      current -= 1;
      setLength(current);
      timer = window.setTimeout(current > 0 ? erase : type, current > 0 ? ERASE_MS : EMPTY_MS);
    };
    const type = () => {
      current += 1;
      setLength(current);
      if (current < WORD.length) {
        timer = window.setTimeout(type, TYPE_MS);
      } else {
        setTyping(false);
        timer = window.setTimeout(erase, HOLD_MS);
      }
    };

    timer = window.setTimeout(erase, HOLD_MS);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <Link
      href={href}
      aria-label={label}
      className={`inline-flex min-h-11 items-center font-mono leading-none font-medium tracking-[-0.05em] ${className}`}
    >
      <span aria-hidden="true">{WORD.slice(0, length)}</span>
      <span
        aria-hidden="true"
        className={`ml-[0.18em] inline-block h-[0.9em] w-[0.45em] bg-fg ${
          typing ? "" : "animate-blink motion-reduce:animate-none"
        }`}
      />
    </Link>
  );
}
