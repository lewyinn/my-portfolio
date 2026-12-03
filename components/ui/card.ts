/**
 * Shared card surface: translucent border, subtle top-lit gradient, inner top highlight,
 * and a brighter border on hover. No glow: glow belongs to section backgrounds only.
 */
export const cardClass =
  "surface-card group relative overflow-hidden rounded-2xl transition-[border-color,translate] duration-500";

/** Diagonal sheen layered over a card, adapting to light and dark modes. */
export const sheenClass = "surface-sheen pointer-events-none absolute inset-0";
