import type { ReactNode } from "react";
import { ContributionGraph } from "@/components/site/contribution-graph";
import { CountUp } from "@/components/ui/count-up";
import { PixelR } from "@/components/ui/pixel-r";
import { t } from "@/lib/dictionary";
import { getGitHubStats } from "@/lib/github";
import type { ContributionDay } from "@/lib/github-utils";
import { site } from "@/lib/site";

const levelClass = ["bg-level-0", "bg-level-1", "bg-level-2", "bg-level-3", "bg-level-4"];
const number = new Intl.NumberFormat("en-US");
const WEEKDAYS = ["S", "M", "T", "W", "T", "F", "S"];

function formatDay(date: string, options: Intl.DateTimeFormatOptions) {
  return new Intl.DateTimeFormat("en-US", { ...options, timeZone: "UTC" }).format(new Date(date));
}

function StatCard({ label, value, children }: { label: string; value: ReactNode; children: ReactNode }) {
  return (
    <li className="group flex min-h-[168px] flex-col rounded-xl border border-line bg-surface p-[18px] transition-colors hover:border-white/25 hover:bg-white/[0.03]">
      <span className="font-mono text-[10.5px] font-medium tracking-[0.06em] text-faint uppercase transition-colors group-hover:text-soft">
        {label}
      </span>
      <span className="mt-2.5 text-[26px] leading-none font-bold tracking-[-0.03em] sm:text-[30px]">{value}</span>
      <div aria-hidden="true" className="mt-auto pt-5">
        {children}
      </div>
    </li>
  );
}

function Bars({ values, highlight, labels }: { values: number[]; highlight: number; labels?: string[] }) {
  const max = Math.max(...values, 1);
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex h-9 items-end gap-[3px]">
        {values.map((value, i) => (
          <span
            key={i}
            style={{ height: `${Math.max(6, (value / max) * 100)}%` }}
            className={`flex-1 rounded-[2px] transition-colors ${
              i === highlight ? "bg-level-4" : value > 0 ? "bg-level-2 group-hover:bg-level-3" : "bg-level-0"
            }`}
          />
        ))}
      </div>
      {labels ? (
        <div className="flex gap-[3px] font-mono text-[9px] text-faint">
          {labels.map((label, i) => (
            <span key={i} className={`flex-1 text-center ${i === highlight ? "text-fg" : ""}`}>
              {label}
            </span>
          ))}
        </div>
      ) : null}
    </div>
  );
}

function Strip({ days, streak }: { days: ContributionDay[]; streak: number }) {
  return (
    <div className="grid grid-cols-7 gap-[3px]">
      {days.map((day, i) => (
        <span
          key={day.date}
          className={`h-4 rounded-[2px] ${levelClass[day.level]} ${
            i >= days.length - streak ? "ring-1 ring-white/40" : ""
          }`}
        />
      ))}
    </div>
  );
}

function Dots({ count }: { count: number }) {
  return (
    <div className="flex flex-wrap gap-[3px]">
      {Array.from({ length: Math.min(count, 48) }, (_, i) => (
        <span
          key={i}
          style={{ transitionDelay: `${i * 12}ms` }}
          className="size-[7px] rounded-[1.5px] bg-level-2 transition-colors group-hover:bg-level-4"
        />
      ))}
    </div>
  );
}

export async function GitHubStats() {
  const stats = await getGitHubStats();
  if (!stats) return null;

  const total = number.format(stats.total);
  const month = stats.recent.length ? Number(stats.recent[stats.recent.length - 1].date.slice(5, 7)) - 1 : 11;
  const busiestWeekday = stats.busiest ? new Date(`${stats.busiest.date}T00:00:00Z`).getUTCDay() : -1;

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
        <StatCard label={t.github.contributions(stats.year)} value={<CountUp value={stats.total} />}>
          <Bars values={stats.monthly} highlight={month} />
        </StatCard>
        <StatCard
          label={t.github.streak}
          value={<CountUp value={stats.currentStreak} suffix={stats.currentStreak === 1 ? " day" : " days"} />}
        >
          <Strip days={stats.recent} streak={stats.currentStreak} />
        </StatCard>
        {stats.busiest ? (
          <StatCard
            label={t.github.busiest(formatDay(stats.busiest.date, { month: "short", day: "numeric" }))}
            value={<CountUp value={stats.busiest.count} />}
          >
            <Bars values={stats.weekdays} highlight={busiestWeekday} labels={WEEKDAYS} />
          </StatCard>
        ) : null}
        <StatCard label={t.github.repositories} value={<CountUp value={stats.repositories} />}>
          <Dots count={stats.repositories} />
        </StatCard>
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
