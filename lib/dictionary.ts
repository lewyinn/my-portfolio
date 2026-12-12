export const t = {
  meta: {
    description:
      "Moch. Ridho Kurniawan, a software developer from Bogor building web and mobile apps with Laravel, Vue, Go and Flutter.",
  },
  common: {
    skip: "Skip to content",
    home: "Ridho, home",
    copy: "Copy",
    copied: "Copied",
  },
  profile: {
    about: "about me.",
    findMe: "find me at.",
    avatarAlt: "Portrait of Moch. Ridho Kurniawan",
  },
  github: {
    heading: "github stats.",
    contributions: (year: number) => `Contributions in ${year}`,
    streak: "Current streak",
    busiest: (date: string) => `Busiest day, ${date}`,
    repositories: "Repositories",
    graph: "GitHub contributions",
    total: (count: string, year: number) => `${count} in ${year}`,
    private: (count: string) => `${count} of them in private repos`,
    less: "Less",
    more: "More",
    days: (n: number) => `${n} ${n === 1 ? "day" : "days"}`,
    calendarLabel: (count: string, year: number) =>
      `GitHub contributions calendar, ${count} in ${year}. Use the arrow keys to read each day.`,
  },
  tabs: { label: "Sections", about: "About", projects: "Projects", blog: "Blogs" },
  about: { experience: "experience.", stack: "stack." },
  projects: {
    heading: "Projects",
    featured: "Featured",
    view: "View project",
    inDevelopment: "In development",
    wip: "Work in progress",
  },
  project: {
    back: "back to projects",
    facts: { role: "Role", type: "Type", stack: "Stack", status: "Status" },
    visit: (host: string) => `Visit ${host}`,
    challenge: "the challenge.",
    coreProblem: "Core problem",
    solution: "the solution.",
    roleStack: "role & stack.",
    contributors: "contributors.",
    next: "Next project",
  },
  blog: {
    heading: "Blogs",
    back: "back to blogs",
    readingTime: (minutes: number) => `${minutes} min read`,
    more: "more posts.",
    description: "Catatan seputar web development, performa dan bisnis digital.",
  },
  contact: {
    heading: "drop me a line.",
    body: "Write it, fold it, send it over. It lands straight in my inbox.",
    cta: "Write an email",
  },
  notFound: {
    title: "Page not found",
    body: "This page doesn't exist or has moved.",
    home: "Back to home",
  },
};
