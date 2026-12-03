"use client";

import { useEffect } from "react";

const STORAGE_KEY = "color-scheme";

type Scheme = "light" | "dark";

function readStoredScheme(): Scheme | null {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}

function getSystemScheme(): Scheme {
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function applyMetaScheme(scheme: Scheme | null) {
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) {
    meta.setAttribute("content", scheme ?? "light dark");
  }
}

type ThemeToggleProps = {
  switchToLight: string;
  switchToDark: string;
};

/**
 * Two-state color-scheme toggle backed by `<meta name="color-scheme">`.
 * Both icon/label branches live in the DOM and switch purely via CSS so SSR and
 * initial paint never flicker or mismatch hydration.
 */
export function ThemeToggle({ switchToLight, switchToDark }: ThemeToggleProps) {
  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY && event.key !== null) return;
      const next =
        event.newValue === "light" || event.newValue === "dark" ? event.newValue : null;
      applyMetaScheme(next);
    };

    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const toggle = () => {
    const meta = document.querySelector('meta[name="color-scheme"]');
    const metaContent = meta?.getAttribute("content");
    const stored =
      metaContent === "light" || metaContent === "dark" ? metaContent : readStoredScheme();
    const system = getSystemScheme();
    const rendered: Scheme = stored ?? system;
    const target: Scheme = rendered === "dark" ? "light" : "dark";

    if (target === system) {
      try {
        window.localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Ignore storage restrictions; still apply to current page.
      }
      applyMetaScheme(null);
    } else {
      try {
        window.localStorage.setItem(STORAGE_KEY, target);
      } catch {
        // Ignore storage restrictions; still apply to current page.
      }
      applyMetaScheme(target);
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      className="flex size-11 cursor-pointer touch-manipulation items-center justify-center rounded-full border border-line bg-surface-deep/60 text-fg transition-[border-color,background-color,color,scale] duration-300 hover:border-accent/50 hover:text-accent active:scale-95"
    >
      {/* Shown while dark mode is rendered → clicking switches to light */}
      <span className="theme-when-dark items-center justify-center">
        <span className="sr-only">{switchToLight}</span>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="size-[18px]"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
        </svg>
      </span>

      {/* Shown while light mode is rendered → clicking switches to dark */}
      <span className="theme-when-light items-center justify-center">
        <span className="sr-only">{switchToDark}</span>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="size-[18px]"
        >
          <path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79Z" />
        </svg>
      </span>
    </button>
  );
}
