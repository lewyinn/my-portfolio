import type { Dictionary } from "./dictionary";

// Structure only. Names and descriptions live in `lib/dictionary.ts`.

export type ServiceKey = keyof Dictionary["services"]["items"];

export type Service = {
  num: string;
  glyph: string;
  /** Key into `services.items` in the dictionary, and into `scenes` in ServicesPanel. */
  cmd: ServiceKey;
};

/** 3 main focus areas matching Figma 05 Services States. */
export const services: Service[] = [
  { num: "01", glyph: "</>", cmd: "web" },
  { num: "02", glyph: "[ ]", cmd: "mobile" },
  { num: "03", glyph: "✦", cmd: "solutions" },
];

export type StackKey = keyof Dictionary["stack"]["desc"];

export type StackGroup = {
  num: string;
  glyph: string;
  /** Key into `stack.desc` in the dictionary. */
  key: StackKey;
  /** Channel name, the same in every language. */
  name: string;
  tools: string[];
};

/** 4 Stack categories for the Editorial Expandable Index. */
export const stackGroups: StackGroup[] = [
  {
    num: "01",
    glyph: "</>",
    key: "frontend",
    name: "Frontend",
    tools: [
      "TypeScript",
      "Next.js",
      "Vue.js",
      "React",
      "Tailwind CSS",
      "Vite",
      "Shadcn UI",
      "Motion",
    ],
  },
  {
    num: "02",
    glyph: "{ }",
    key: "backend",
    name: "Backend",
    tools: ["Laravel", "Golang", "Node.js", "PostgreSQL", "Redis", "Python"],
  },
  {
    num: "03",
    glyph: "[ ]",
    key: "mobile",
    name: "Mobile",
    tools: ["React Native", "Flutter", "NativeWind"],
  },
  {
    num: "04",
    glyph: "~",
    key: "tools",
    name: "Tools",
    tools: ["Git & GitHub", "Docker", "Figma", "Linux", "ThingsBoard", "MQTT", "WebSocket"],
  },
];
