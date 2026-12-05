import { PixelPlane } from "@/components/site/pixel-plane";
import { MailIcon } from "@/components/ui/icons";
import { t } from "@/lib/dictionary";
import { site } from "@/lib/site";

export function ContactSection() {
  return (
    <section aria-labelledby="contact" className="relative left-1/2 mt-24 w-screen -translate-x-1/2">
      <PixelPlane>
        <div className="mx-auto flex h-[520px] max-w-[988px] items-start px-6 pt-12 md:h-[460px] md:items-center md:pt-0">
          <div data-quiet className="flex flex-col items-start gap-4">
            <h2 id="contact" className="text-[34px] leading-none font-bold tracking-[-0.035em] md:text-[40px]">
              {t.contact.heading}
            </h2>
            <p className="max-w-[360px] text-[15px] leading-relaxed text-soft">{t.contact.body}</p>
            <a
              href={`mailto:${site.email}`}
              className="mt-2 inline-flex min-h-11 items-center gap-2 rounded-full bg-fg px-5 text-sm font-semibold text-ink transition-opacity hover:opacity-85"
            >
              <MailIcon className="size-4" />
              {t.contact.cta}
            </a>
          </div>
        </div>
      </PixelPlane>
    </section>
  );
}
