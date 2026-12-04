import { ContributionGraph } from "@/components/site/contribution-graph";
import { PixelR } from "@/components/ui/pixel-r";
import { t } from "@/lib/dictionary";
import { getGitHubStats } from "@/lib/github";
import { site } from "@/lib/site";

const levelClass = ["bg-level-0", "bg-level-1", "bg-level-2", "bg-level-3", "bg-level-4"];
const number = new Intl.NumberFormat("en-US");

function formatDay(date: string, options: Intl.DateTimeFormatOptions) {
  return new Intl.DateTimeFormat("en-US", { ...options, timeZone: "UTC" }).format(new Date(date));
}

export async function GitHubStats() {
  const stats = await getGitHubStats();
  if (!stats) return null;

  const total = number.format(stats.total);

  const kpis = [
    { value: total, label: t.github.contributions(stats.year) },
    { value: t.github.days(stats.currentStreak), label: t.github.streak },
    stats.busiest
      ? {
          value: number.format(stats.busiest.count),
          label: t.github.busiest(formatDay(stats.busiest.date, { month: "short", day: "numeric" })),
        }
      : null,
    { value: number.format(stats.repositories), label: t.github.repositories },
  ].filter((kpi) => kpi !== null);

  return (
    <section aria-labelledby="github-stats" className="mt-14">
      <div className="flex items-end gap-3.5">
        <h2 id="github-stats" className="text-[22px] font-bold tracking-[-0.02em]">
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            className="decoration-white/30 underline-offset-4 hover:underline"
          >
            {t.github.heading}
          </a>
        </h2>
        <PixelR size={5} gap={1.6} animated className="mb-1" />
      </div>

      <ul className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
        {kpis.map((kpi) => (
          <li
            key={kpi.label}
            className="flex flex-col gap-2 rounded-xl border border-line bg-surface p-[18px]"
          >
            <span className="text-[26px] leading-none font-bold tracking-[-0.03em] sm:text-[30px]">
              {kpi.value}
            </span>
            <span className="font-mono text-[10.5px] font-medium tracking-[0.06em] text-faint uppercase">
              {kpi.label}
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-8 flex justify-between font-mono text-[11px] font-medium tracking-[0.06em] text-faint uppercase">
        <span>{t.github.graph}</span>
        <span className="text-fg">{t.github.total(total, stats.year)}</span>
      </div>

      <ContributionGraph
        weeks={stats.weeks}
        months={stats.months}
        label={t.github.calendarLabel(total, stats.year)}
      />

      <div className="mt-3 flex flex-wrap justify-between gap-2 font-mono text-[10.5px] font-medium tracking-[0.06em] text-faint uppercase">
        <span>{t.github.private(number.format(stats.privateContributions))}</span>
        <span className="flex items-center gap-1">
          {t.github.less}
          {levelClass.map((level) => (
            <span key={level} className={`size-[11px] rounded-[2px] ${level}`} />
          ))}
          {t.github.more}
        </span>
      </div>
    </section>
  );
}
