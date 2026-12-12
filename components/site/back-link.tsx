import Link from "next/link";
import { ArrowLeftIcon } from "@/components/ui/icons";

export function BackLink({ href, children }: { href: string; children: string }) {
  return (
    <Link
      href={href}
      className="-my-3 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-fg"
    >
      <ArrowLeftIcon className="size-[15px]" />
      {children}
    </Link>
  );
}
