import type { ReactNode } from "react";

export function Callout({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <aside className="not-prose my-6 flex flex-col gap-2 border-l-2 border-fg bg-surface px-5 py-[18px]">
      {title ? (
        <p className="font-mono text-[10.5px] font-medium tracking-[0.06em] text-fg uppercase">
          {title}
        </p>
      ) : null}
      <div className="text-[15px] leading-[1.7] text-[#bdbdbd] [&>p]:m-0">{children}</div>
    </aside>
  );
}
