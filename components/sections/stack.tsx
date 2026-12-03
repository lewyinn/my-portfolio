"use client";

import { useState } from "react";
import { TechBrandIcon } from "@/components/ui/icons";
import type { StackGroup, StackKey } from "@/lib/data";
import type { Dictionary } from "@/lib/dictionary";

/** Semantic Night Mint channel tones per stack category. */
const tones: Record<
  StackKey,
  {
    text: string;
    badge: string;
    rail: string;
    tileHover: string;
    accentLine: string;
  }
> = {
  frontend: {
    text: "text-deco-blue",
    badge: "border-deco-blue/25 bg-deco-blue/10 text-deco-blue",
    rail: "md:border-deco-blue/25",
    tileHover: "hover:border-deco-blue/40 hover:bg-deco-blue/[0.04]",
    accentLine: "bg-deco-blue",
  },
  backend: {
    text: "text-accent",
    badge: "border-accent/25 bg-accent/10 text-accent",
    rail: "md:border-accent/25",
    tileHover: "hover:border-accent/40 hover:bg-accent/[0.04]",
    accentLine: "bg-accent",
  },
  mobile: {
    text: "text-deco-teal",
    badge: "border-deco-teal/25 bg-deco-teal/10 text-deco-teal",
    rail: "md:border-deco-teal/25",
    tileHover: "hover:border-deco-teal/40 hover:bg-deco-teal/[0.04]",
    accentLine: "bg-deco-teal",
  },
  tools: {
    text: "text-deco-yellow",
    badge: "border-deco-yellow/25 bg-deco-yellow/10 text-deco-yellow",
    rail: "md:border-deco-yellow/25",
    tileHover: "hover:border-deco-yellow/40 hover:bg-deco-yellow/[0.04]",
    accentLine: "bg-deco-yellow",
  },
};

type StackProps = {
  t: Dictionary["stack"];
  groups: (StackGroup & { desc: string })[];
};

export function Stack({ t, groups }: StackProps) {
  const [openMap, setOpenMap] = useState<Record<StackKey, boolean>>({
    frontend: true,
    backend: false,
    mobile: false,
    tools: false,
  });

  const totalTools = groups.reduce((sum, group) => sum + group.tools.length, 0);
  const allOpen = groups.every((group) => openMap[group.key]);

  function handleToggleAll() {
    const nextState = !allOpen;
    setOpenMap({
      frontend: nextState,
      backend: nextState,
      mobile: nextState,
      tools: nextState,
    });
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Index meta bar + accessible Expand/Collapse All trigger */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-[11px] tracking-[0.22em] text-muted uppercase">
          {String(groups.length).padStart(2, "0")} {t.categoriesUnit} ·{" "}
          {String(totalTools).padStart(2, "0")} {t.techUnit}
        </p>

        <button
          type="button"
          aria-expanded={allOpen}
          onClick={handleToggleAll}
          className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-fg/12 bg-surface-deep/75 px-4 font-mono text-[11px] tracking-[0.16em] text-fg uppercase transition-colors hover:border-accent/45 hover:text-accent"
        >
          <span>{allOpen ? t.collapseAll : t.expandAll}</span>
          <span aria-hidden="true" className="text-muted">
            {allOpen ? "−" : "+"}
          </span>
        </button>
      </div>

      {/* Native <details> Editorial Expandable Index (find-in-page friendly, non-exclusive) */}
      <div
        aria-label={t.indexLabel}
        className="stack-index divide-y divide-fg/10 border-y border-fg/10"
      >
        {groups.map((group) => {
          const isOpen = openMap[group.key];
          const tone = tones[group.key];
          const previewTools = group.tools.slice(0, 4);
          const remainingCount = Math.max(0, group.tools.length - previewTools.length);

          return (
            <details
              key={group.key}
              open={isOpen}
              onToggle={(event) => {
                const nextOpen = event.currentTarget.open;
                setOpenMap((prev) =>
                  prev[group.key] === nextOpen ? prev : { ...prev, [group.key]: nextOpen },
                );
              }}
              className="group/row transition-colors duration-300 open:bg-fg/[0.018]"
            >
              <summary className="flex cursor-pointer items-center justify-between gap-4 px-2 py-5 transition-colors duration-200 select-none hover:bg-fg/[0.025] md:px-4 md:py-7">
                {/* Left + Center: disclosure chevron paired directly next to index number & category */}
                <span className="flex min-w-0 items-center gap-3.5 sm:gap-5 md:gap-7">
                  <span className="flex shrink-0 items-center gap-2.5 sm:gap-3">
                    <svg
                      viewBox="0 0 16 16"
                      fill="none"
                      aria-hidden="true"
                      className={`stack-index-chevron size-4 shrink-0 ${
                        isOpen ? tone.text : "text-muted group-hover/row:text-fg"
                      }`}
                    >
                      <path
                        d="M6 3.5 10.5 8 6 12.5"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span
                      className={`font-display text-4xl leading-none tabular-nums transition-colors duration-200 md:text-5xl ${
                        isOpen ? tone.text : "text-muted/80 group-hover/row:text-fg"
                      }`}
                    >
                      {group.num}
                    </span>
                  </span>

                  <span className="flex min-w-0 flex-col gap-1">
                    <span className="flex flex-wrap items-baseline gap-2.5">
                      <span className="font-display text-3xl leading-[0.92] text-fg uppercase sm:text-4xl md:text-[46px]">
                        {group.name}
                      </span>
                      <span className={`font-mono text-xs md:text-sm ${tone.text}`}>
                        {group.glyph}
                      </span>
                    </span>
                    <span className="text-sm leading-relaxed text-muted">{group.desc}</span>
                  </span>
                </span>

                {/* Right: compact icon preview when collapsed (desktop) + count pill */}
                <span className="flex shrink-0 items-center gap-3.5">
                  {!isOpen ? (
                    <span
                      aria-hidden="true"
                      className="hidden items-center gap-1.5 lg:flex"
                    >
                      {previewTools.map((tool) => (
                        <span
                          key={tool}
                          className="flex size-7 items-center justify-center rounded-lg border border-fg/10 bg-surface"
                        >
                          <TechBrandIcon name={tool} className="size-4" />
                        </span>
                      ))}
                      {remainingCount > 0 ? (
                        <span className="font-mono text-[10px] tracking-[0.12em] text-muted">
                          +{remainingCount}
                        </span>
                      ) : null}
                    </span>
                  ) : null}

                  <span
                    className={`rounded-full border px-2.5 py-1 font-mono text-[10px] font-semibold tracking-[0.14em] uppercase ${tone.badge}`}
                  >
                    {group.tools.length} {t.toolsUnit}
                  </span>
                </span>
              </summary>

              {/* Disclosed editorial tool grid */}
              <div className="px-2 pt-1 pb-6 md:pr-4 md:pb-9 md:pl-[76px]">
                <div className={`md:border-l md:pl-6 ${tone.rail}`}>
                  <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4 md:gap-3">
                    {group.tools.map((tool) => (
                      <li
                        key={tool}
                        className={`surface-card group/tile relative overflow-hidden rounded-2xl p-4 transition-colors duration-200 ${tone.tileHover}`}
                      >
                        <span
                          aria-hidden="true"
                          className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] opacity-0 transition-opacity duration-200 group-hover/tile:opacity-100 ${tone.accentLine}`}
                        />
                        <div className="flex items-center gap-3">
                          <span className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-fg/10 bg-surface-deep">
                            <TechBrandIcon name={tool} className="size-5" />
                          </span>
                          <span className="truncate font-sans text-[15px] font-medium text-fg">
                            {tool}
                          </span>
                        </div>
                        {t.toolRoles[tool] ? (
                          <p className="mt-3 text-xs leading-relaxed text-muted">
                            {t.toolRoles[tool]}
                          </p>
                        ) : null}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </details>
          );
        })}
      </div>
    </div>
  );
}
