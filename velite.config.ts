import rehypePrettyCode from "rehype-pretty-code";
import { defineCollection, defineConfig, s } from "velite";

const posts = defineCollection({
  name: "Post",
  pattern: "blog/**/*.mdx",
  schema: s
    .object({
      title: s.string().max(110),
      description: s.string().max(240),
      date: s.isodate(),
      updated: s.isodate().optional(),
      tags: s.array(s.string()).default([]),
      category: s.string().optional(),
      draft: s.boolean().default(false),
      path: s.path(),
      metadata: s.metadata(),
      body: s.mdx(),
    })
    .transform(({ path, metadata, category, ...data }) => ({
      ...data,
      category: category ?? data.tags[0]?.toUpperCase() ?? "ARTICLE",
      slug: path.replace(/^blog\//, ""),
      readingTime: Math.max(1, Math.round(metadata.readingTime)),
    })),
});

const projects = defineCollection({
  name: "Project",
  pattern: "projects/**/*.mdx",
  schema: s
    .object({
      title: s.string().max(80),
      tagline: s.string().max(140),
      summary: s.string().max(260),
      category: s.string(),
      order: s.number(),
      featured: s.boolean().default(false),
      status: s.enum(["published", "in-development"]).default("published"),
      role: s.string(),
      projectType: s.string(),
      stack: s.array(s.string()),
      statusText: s.string(),
      cover: s.string().optional(),
      coverAlt: s.string().optional(),
      gallery: s.object({ src: s.string(), alt: s.string(), caption: s.string() }).optional(),
      live: s.string().optional(),
      repo: s.string().optional(),
      challenge: s.string(),
      coreProblem: s.string(),
      solution: s.string(),
      features: s.array(s.object({ title: s.string(), body: s.string() })),
      layersIntro: s.string(),
      layers: s.array(s.object({ label: s.string(), body: s.string() })),
      tools: s.array(s.string()),
      contributors: s.array(s.object({ name: s.string(), github: s.string() })).default([]),
      path: s.path(),
    })
    .transform(({ path, ...data }) => ({
      ...data,
      slug: path.replace(/^projects\//, ""),
    })),
});

export default defineConfig({
  root: "content",
  output: {
    data: ".velite",
    assets: "public/static",
    base: "/static/",
    name: "[name]-[hash:6].[ext]",
    clean: true,
  },
  collections: { posts, projects },
  mdx: {
    rehypePlugins: [[rehypePrettyCode, { theme: "github-dark-dimmed", keepBackground: false }]],
  },
});
