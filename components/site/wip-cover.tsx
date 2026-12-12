import { PixelR } from "@/components/ui/pixel-r";
import { t } from "@/lib/dictionary";

export function WipCover({ large = false }: { large?: boolean }) {
  return (
    <div
      className={`flex h-full w-full flex-col items-center justify-center rounded-[10px] border border-dashed border-white/20 bg-[radial-gradient(rgb(255_255_255/0.06)_1px,transparent_1px)] bg-[length:16px_16px] ${
        large ? "gap-6" : "gap-4"
      }`}
    >
      <PixelR size={large ? 15 : 6} gap={large ? 4.4 : 2} />
      <span
        className={`font-mono font-medium tracking-[0.12em] text-muted uppercase ${
          large ? "text-xs" : "text-[10px]"
        }`}
      >
        {t.projects.wip}
      </span>
    </div>
  );
}
