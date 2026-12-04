import { cacheLife } from "next/cache";
import { summarize, type ContributionDay, type ContributionData, type GitHubStats } from "./github-utils";

const QUERY = `query ($from: DateTime!, $to: DateTime!) {
  viewer {
    repositories(ownerAffiliations: OWNER) { totalCount }
    contributionsCollection(from: $from, to: $to) {
      restrictedContributionsCount
      contributionCalendar {
        totalContributions
        weeks { contributionDays { date contributionCount contributionLevel } }
      }
    }
  }
}`;

const LEVELS = ["NONE", "FIRST_QUARTILE", "SECOND_QUARTILE", "THIRD_QUARTILE", "FOURTH_QUARTILE"];

type Response = {
  data?: {
    viewer: {
      repositories: { totalCount: number };
      contributionsCollection: {
        restrictedContributionsCount: number;
        contributionCalendar: {
          totalContributions: number;
          weeks: {
            contributionDays: { date: string; contributionCount: number; contributionLevel: string }[];
          }[];
        };
      };
    };
  };
  errors?: { message: string }[];
};

async function fetchContributions(token: string, year: number): Promise<ContributionData> {
  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: { Authorization: `bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      query: QUERY,
      variables: { from: `${year}-01-01T00:00:00Z`, to: `${year}-12-31T23:59:59Z` },
    }),
  });
  if (!res.ok) throw new Error(`GitHub API responded ${res.status}`);

  const json = (await res.json()) as Response;
  if (!json.data) throw new Error(json.errors?.[0]?.message ?? "GitHub API returned no data");

  const collection = json.data.viewer.contributionsCollection;
  return {
    year,
    repositories: json.data.viewer.repositories.totalCount,
    privateContributions: collection.restrictedContributionsCount,
    totalContributions: collection.contributionCalendar.totalContributions,
    days: collection.contributionCalendar.weeks.flatMap((week) =>
      week.contributionDays.map(
        (day): ContributionDay => ({
          date: day.date,
          count: day.contributionCount,
          level: Math.max(0, LEVELS.indexOf(day.contributionLevel)) as ContributionDay["level"],
        }),
      ),
    ),
  };
}

export async function getGitHubStats(): Promise<GitHubStats | null> {
  "use cache";
  cacheLife("days");

  const token = process.env.GITHUB_TOKEN;
  if (!token) {
    console.warn("GitHub stats: GITHUB_TOKEN is not set, hiding the section.");
    return null;
  }

  try {
    const today = new Date().toISOString().slice(0, 10);
    return summarize(await fetchContributions(token, Number(today.slice(0, 4))), today);
  } catch (error) {
    console.warn("GitHub stats: request failed, hiding the section.", error);
    return null;
  }
}
