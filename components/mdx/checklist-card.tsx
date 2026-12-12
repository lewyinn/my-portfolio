import { CheckIcon } from "@/components/ui/icons";

export type ChecklistItem = {
  title: string;
  desc?: string;
};

export function ChecklistCard({ items }: { items: ChecklistItem[] }) {
  if (!items?.length) return null;

  return (
    <ul className="not-prose my-6 divide-y divide-line-soft rounded-[14px] border border-line bg-surface">
      {items.map((item) => (
        <li key={item.title} className="flex items-start gap-3.5 px-5 py-4">
          <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-md bg-fg text-ink">
            <CheckIcon strokeWidth={3} className="size-3" />
          </span>
          <div className="flex flex-col gap-1">
            <p className="text-[15px] leading-snug font-semibold text-fg">{item.title}</p>
            {item.desc ? <p className="text-sm leading-relaxed text-soft">{item.desc}</p> : null}
          </div>
        </li>
      ))}
    </ul>
  );
}
