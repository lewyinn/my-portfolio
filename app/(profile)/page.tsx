import type { Metadata } from "next";
import { Pill } from "@/components/site/pill";
import { experience, stack } from "@/lib/about";
import { t } from "@/lib/dictionary";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const labelClass =
  "w-full shrink-0 font-mono text-[11px] font-medium tracking-[0.06em] text-faint uppercase sm:w-[160px]";

export default function AboutTab() {
  return (
    <>
      <section aria-labelledby="experience">
        <h2 id="experience" className="text-[17px] font-semibold">
          {t.about.experience}
        </h2>
        <ol className="mt-2">
          {experience.map((item) => (
            <li
              key={item.role}
              className="flex flex-col gap-2 border-b border-line-soft py-[18px] sm:flex-row sm:gap-6"
            >
              <p className={`${labelClass} sm:pt-1`}>{item.period}</p>
              <div className="flex flex-col gap-[5px]">
                <p className="flex flex-wrap items-baseline gap-x-2.5">
                  <span className="text-base font-medium">{item.role}</span>
                  <span className="text-sm text-muted">{item.org}</span>
                </p>
                <p className="text-sm leading-relaxed text-soft">{item.summary}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="stack" className="mt-12">
        <h2 id="stack" className="text-[17px] font-semibold">
          {t.about.stack}
        </h2>
        <dl className="mt-4 flex flex-col gap-3.5">
          {stack.map((group) => (
            <div key={group.label} className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-6">
              <dt className={labelClass}>{group.label}</dt>
              <dd className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <Pill key={item}>{item}</Pill>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
