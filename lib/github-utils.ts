export type ContributionDay = {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
};

export type ContributionData = {
  year: number;
  repositories: number;
  privateContributions: number;
  totalContributions: number;
  days: ContributionDay[];
};

export type CalendarCell = ContributionDay | null;

export type GitHubStats = {
  year: number;
  total: number;
  privateContributions: number;
  repositories: number;
  currentStreak: number;
  busiest: ContributionDay | null;
  weeks: CalendarCell[][];
  months: { label: string; column: number }[];
  monthly: number[];
  weekdays: number[];
  recent: ContributionDay[];
};

export function monthlyTotals(days: readonly ContributionDay[]) {
  const totals = Array<number>(12).fill(0);
  for (const day of days) totals[Number(day.date.slice(5, 7)) - 1] += day.count;
  return totals;
}

export function weekdayTotals(days: readonly ContributionDay[]) {
  const totals = Array<number>(7).fill(0);
  for (const day of days) totals[new Date(`${day.date}T00:00:00Z`).getUTCDay()] += day.count;
  return totals;
}

export function recentDays(days: readonly ContributionDay[], today: string, count: number) {
  return days
    .filter((day) => day.date <= today)
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(-count);
}

export function currentStreak(days: readonly ContributionDay[], today: string): number {
  const sorted = days.filter((day) => day.date <= today).sort((a, b) => a.date.localeCompare(b.date));
  let i = sorted.length - 1;
  if (i >= 0 && sorted[i].date === today && sorted[i].count === 0) i -= 1;
  let streak = 0;
  for (; i >= 0 && sorted[i].count > 0; i -= 1) streak += 1;
  return streak;
}

export function busiestDay(days: readonly ContributionDay[]): ContributionDay | null {
  return days.reduce<ContributionDay | null>(
    (best, day) => (day.count > 0 && (!best || day.count > best.count) ? day : best),
    null,
  );
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function buildCalendar(year: number, days: readonly ContributionDay[]) {
  const byDate = new Map(days.map((day) => [day.date, day]));
  const start = new Date(Date.UTC(year, 0, 1));
  const offset = start.getUTCDay();
  const weeks: CalendarCell[][] = [];
  const months: { label: string; column: number }[] = [];

  for (let d = new Date(start); d.getUTCFullYear() === year; d.setUTCDate(d.getUTCDate() + 1)) {
    const index = Math.round((d.getTime() - start.getTime()) / 86_400_000) + offset;
    const column = Math.floor(index / 7);
    weeks[column] ??= Array<CalendarCell>(7).fill(null);
    weeks[column][index % 7] = byDate.get(d.toISOString().slice(0, 10)) ?? null;
    if (d.getUTCDate() === 1) months.push({ label: MONTHS[d.getUTCMonth()], column });
  }

  return { weeks, months };
}

export function summarize(data: ContributionData, today: string): GitHubStats {
  const { weeks, months } = buildCalendar(data.year, data.days);
  return {
    year: data.year,
    total: data.totalContributions,
    privateContributions: data.privateContributions,
    repositories: data.repositories,
    currentStreak: currentStreak(data.days, today),
    busiest: busiestDay(data.days),
    weeks,
    months,
    monthly: monthlyTotals(data.days),
    weekdays: weekdayTotals(data.days),
    recent: recentDays(data.days, today, 14),
  };
}
