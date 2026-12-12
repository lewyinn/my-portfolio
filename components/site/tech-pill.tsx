import { techIcons } from "@/lib/tech-icons";

const outlines: Record<string, { color: string; d: string }> = {
  ThingsBoard: {
    color: "#5B8FD6",
    d: "M7 5h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM10 9h4a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1zM9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3",
  },
  WebSocket: {
    color: "#E5E5E5",
    d: "M4 8h13l-3-3M20 16H7l3 3",
  },
};

function OutlineIcon({ name }: { name: string }) {
  const icon = outlines[name] ?? outlines.ThingsBoard;
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke={icon.color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="size-3.5 shrink-0"
    >
      <path d={icon.d} />
    </svg>
  );
}

export function TechPill({ name }: { name: string }) {
  const icon = techIcons[name];
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.02] py-1.5 pr-3 pl-2.5 text-[13px] leading-none font-medium text-[#e5e5e5] transition-colors hover:border-white/40 hover:bg-white/[0.06]">
      {icon ? (
        <svg viewBox="0 0 24 24" fill={icon.color} aria-hidden="true" className="size-3.5 shrink-0">
          <path d={icon.path} />
        </svg>
      ) : (
        <OutlineIcon name={name} />
      )}
      {name}
    </span>
  );
}
