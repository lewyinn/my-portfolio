import type { ReactNode } from "react";

export function Pill({ variant = "chip", children }: { variant?: "chip" | "tag"; children: ReactNode }) {
  return variant === "tag" ? (
    <span className="inline-flex items-center rounded-full border border-white/20 px-2.5 py-1 font-mono text-[10px] leading-none font-medium tracking-[0.06em] text-[#e5e5e5] uppercase">
      {children}
    </span>
  ) : (
    <span className="inline-flex items-center rounded-full border border-white/20 px-3 py-1.5 text-[13px] leading-none font-medium text-[#e5e5e5]">
      {children}
    </span>
  );
}
