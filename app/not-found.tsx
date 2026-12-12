import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/site/page-shell";
import { PixelR } from "@/components/ui/pixel-r";
import { t } from "@/lib/dictionary";

export const metadata: Metadata = {
  title: t.notFound.title,
};

export default function NotFound() {
  return (
    <PageShell variant="detail">
      <div className="flex flex-col items-start gap-5">
        <PixelR size={7} gap={2} />
        <h1 className="text-[56px] leading-none font-bold tracking-[-0.04em]">404.</h1>
        <p className="text-lg text-muted">{t.notFound.body}</p>
        <Link
          href="/"
          className="inline-flex min-h-11 items-center rounded-full bg-fg px-4 text-sm font-semibold text-ink transition-opacity hover:opacity-85"
        >
          {t.notFound.home}
        </Link>
      </div>
    </PageShell>
  );
}
