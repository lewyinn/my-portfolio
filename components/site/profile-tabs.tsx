"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type ProfileTabsProps = {
  label: string;
  tabs: { href: string; label: string }[];
};

export function ProfileTabs({ label, tabs }: ProfileTabsProps) {
  const pathname = usePathname();

  return (
    <nav aria-label={label} className="mt-14 grid grid-cols-3 border-b border-white/10">
      {tabs.map((tab) => {
        const active = pathname === tab.href;
        return (
          <Link
            key={tab.href}
            href={tab.href}
            scroll={false}
            aria-current={active ? "page" : undefined}
            className={`-mb-px flex min-h-[52px] items-center justify-center border-b-2 text-[15px] transition-colors ${
              active
                ? "border-fg font-semibold text-fg"
                : "border-transparent font-medium text-muted hover:text-fg"
            }`}
          >
            {tab.label}
          </Link>
        );
      })}
    </nav>
  );
}
