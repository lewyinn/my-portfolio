"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import type { CalendarCell } from "@/lib/github-utils";

const CELL = 14;
const STEP = 17;
const LEFT = 32;
const TOP = 20;
const DAY_LABELS = ["", "Mon", "", "Wed", "", "Fri", ""];
const levelClass = ["bg-level-0", "bg-level-1", "bg-level-2", "bg-level-3", "bg-level-4"];

type Position = { w: number; d: number };

type ContributionGraphProps = {
  weeks: CalendarCell[][];
  months: { label: string; column: number }[];
  label: string;
};

const dateFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

export function ContributionGraph({ weeks, months, label }: ContributionGraphProps) {
  const [active, setActive] = useState<Position | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const day = active ? weeks[active.w]?.[active.d] : null;

  useEffect(() => {
    if (!active) return;
    const close = (event: globalThis.PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setActive(null);
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [active]);

  const pick = (event: PointerEvent<HTMLDivElement>) => {
    const cell = (event.target as HTMLElement).closest<HTMLElement>("[data-w]");
    if (cell) setActive({ w: Number(cell.dataset.w), d: Number(cell.dataset.d) });
  };

  const lastDay = (): Position | null => {
    for (let w = weeks.length - 1; w >= 0; w -= 1)
      for (let d = 6; d >= 0; d -= 1) if (weeks[w][d]) return { w, d };
    return null;
  };

  const move = (event: KeyboardEvent<HTMLDivElement>) => {
    const delta = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[
      event.key
    ];
    if (event.key === "Escape") return setActive(null);
    if (!delta) return;
    event.preventDefault();
    const from = active ?? lastDay();
    if (!from) return;
    for (let w = from.w + delta[0], d = from.d + delta[1]; ; w += delta[0], d += delta[1]) {
      if (w < 0 || w >= weeks.length || d < 0 || d > 6) return;
      if (weeks[w][d]) return setActive({ w, d });
    }
  };

  const below = active ? active.d < 3 : false;
  const align = !active ? "" : active.w < 5 ? "left" : active.w > weeks.length - 6 ? "right" : "center";

  return (
    <div className="mt-3 overflow-x-auto pb-1">
      <div
        ref={rootRef}
        role="group"
        aria-label={label}
        aria-roledescription="calendar"
        tabIndex={0}
        onPointerOver={pick}
        onPointerDown={pick}
        onPointerLeave={(event) => event.pointerType === "mouse" && setActive(null)}
        onFocus={() => setActive((current) => current ?? lastDay())}
        onBlur={() => setActive(null)}
        onKeyDown={move}
        className="relative w-max rounded-md outline-offset-4"
        style={{ paddingTop: TOP, paddingLeft: LEFT }}
      >
        {months.map((month) => (
          <span
            key={month.label}
            aria-hidden="true"
            style={{ left: LEFT + month.column * STEP }}
            className="absolute top-0 font-mono text-[10px] font-medium text-faint"
          >
            {month.label}
          </span>
        ))}
        <div
          aria-hidden="true"
          style={{ top: TOP }}
          className="absolute left-0 grid grid-rows-7 gap-[3px]"
        >
          {DAY_LABELS.map((text, i) => (
            <span key={i} className="h-[14px] font-mono text-[9.5px] leading-[14px] text-faint">
              {text}
            </span>
          ))}
        </div>

        <div aria-hidden="true" className="flex gap-[3px]">
          {weeks.map((week, w) => (
            <div key={w} className="grid grid-rows-7 gap-[3px]">
              {week.map((cell, d) =>
                cell ? (
                  <span
                    key={d}
                    data-w={w}
                    data-d={d}
                    className={`size-[14px] cursor-pointer rounded-[3px] ${levelClass[cell.level]} ${
                      active?.w === w && active.d === d ? "outline outline-1 outline-offset-1 outline-fg" : ""
                    }`}
                  />
                ) : (
                  <span key={d} className="size-[14px]" />
                ),
              )}
            </div>
          ))}
        </div>

        <div aria-live="polite" className="sr-only">
          {day ? tooltipText(day.count, day.date) : ""}
        </div>

        {active && day ? (
          <div
            aria-hidden="true"
            style={{
              left: LEFT + active.w * STEP + CELL / 2,
              top: TOP + active.d * STEP + (below ? CELL + 8 : -8),
            }}
            className={`pointer-events-none absolute z-10 rounded-md border border-white/15 bg-[#1a1a1a] px-2.5 py-1.5 text-xs whitespace-nowrap shadow-lg ${
              below ? "" : "-translate-y-full"
            } ${align === "center" ? "-translate-x-1/2" : align === "right" ? "-translate-x-full" : ""}`}
          >
            <span className="font-semibold text-fg">{countText(day.count)}</span>{" "}
            <span className="text-muted">on {dateFormat.format(new Date(day.date))}</span>
          </div>
        ) : null}
      </div>
    </div>
  );
}

function countText(count: number) {
  return `${count === 0 ? "No" : count} ${count === 1 ? "contribution" : "contributions"}`;
}

function tooltipText(count: number, date: string) {
  return `${countText(count)} on ${dateFormat.format(new Date(date))}`;
}
