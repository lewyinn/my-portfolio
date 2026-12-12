import type { ReactNode } from "react";
import { PixelMeteors } from "@/components/site/pixel-meteors";
import { Logo } from "@/components/ui/logo";
import { t } from "@/lib/dictionary";
import { site } from "@/lib/site";

type PageShellProps = {
  variant: "profile" | "detail";
  children: ReactNode;
};

export function PageShell({ variant, children }: PageShellProps) {
  const profile = variant === "profile";

  return (
    <div className="relative flex flex-1 flex-col overflow-x-clip">
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 [mask-image:linear-gradient(to_bottom,black_65%,transparent)] ${
          profile ? "h-[260px]" : "h-[200px] opacity-55"
        }`}
      >
        <PixelMeteors />
      </div>
      <div className="relative mx-auto flex w-full max-w-[988px] flex-1 flex-col px-6">
        <header className="pt-[30px]">
          <Logo label={t.common.home} className="text-[21px]" />
        </header>
        <main id="main" className={`flex-1 ${profile ? "pt-[118px]" : "pt-[166px]"}`}>
          {children}
        </main>
        <footer className="mt-24 mb-12 flex flex-wrap justify-between gap-2 border-t border-line-soft pt-[22px] font-mono text-[10.5px] font-medium tracking-[0.06em] text-faint uppercase">
          <p>
            © {site.copyrightYear} {site.fullName}
          </p>
          <p>{site.location}</p>
        </footer>
      </div>
    </div>
  );
}
