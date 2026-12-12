import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BackLink } from "@/components/site/back-link";
import { PageShell } from "@/components/site/page-shell";
import { Pill } from "@/components/site/pill";
import { WipCover } from "@/components/site/wip-cover";
import { ArrowRightIcon, ArrowUpRightIcon, GitHubIcon } from "@/components/ui/icons";
import { JsonLd } from "@/components/ui/json-ld";
import { getProject, getProjects } from "@/lib/content";
import { t } from "@/lib/dictionary";
import { site } from "@/lib/site";

export const instant = false;

export function generateStaticParams() {
  return getProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
  };
}

const monoLabel = "font-mono text-[10.5px] font-medium tracking-[0.06em] text-faint uppercase";
const h2Class = "mt-16 text-2xl font-bold tracking-[-0.02em]";

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const projects = getProjects();
  const index = projects.findIndex((item) => item.slug === project.slug);
  const next = projects.length > 1 ? projects[(index + 1) % projects.length] : undefined;
  const number = (i: number) => String(i + 1).padStart(2, "0");
  const inDevelopment = project.status === "in-development";

  const facts = [
    { label: t.project.facts.role, value: project.role },
    { label: t.project.facts.type, value: project.projectType },
    { label: t.project.facts.stack, value: project.stack.slice(0, 3).join(", ") },
    { label: t.project.facts.status, value: project.statusText },
  ];

  return (
    <PageShell variant="detail">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: project.title,
          description: project.summary,
          url: `${site.url}/projects/${project.slug}`,
          author: { "@type": "Person", name: site.fullName, url: site.url },
          ...(project.live ? { sameAs: project.live } : {}),
        }}
      />
      <BackLink href="/projects">{t.project.back}</BackLink>

      <p className="mt-14 flex flex-wrap items-center gap-3 font-mono text-[11px] font-medium tracking-[0.06em] text-faint uppercase">
        <span className="text-fg">{number(index)}</span>
        <span>{project.category}</span>
        {project.featured ? (
          <span className="rounded-full bg-fg px-2 py-[3px] text-[9.5px] leading-none text-ink">
            {t.projects.featured}
          </span>
        ) : null}
        {inDevelopment ? (
          <span className="flex items-center gap-1.5 rounded-full border border-white/30 px-2 py-[3px] text-[9.5px] leading-none text-fg">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-fg" />
            {t.projects.inDevelopment}
          </span>
        ) : null}
      </p>
      <h1 className="mt-4 text-[44px] leading-[1.05] font-bold tracking-[-0.04em] sm:text-[56px]">
        {project.title}
      </h1>
      <p className="mt-3 text-lg leading-relaxed text-muted">{project.tagline}</p>

      <dl className="mt-10 grid grid-cols-2 gap-x-4 border-y border-white/10 md:grid-cols-4 md:gap-x-0 md:divide-x md:divide-white/10">
        {facts.map((fact) => (
          <div key={fact.label} className="flex flex-col gap-2 py-[18px] md:px-5 md:first:pl-0">
            <dt className={monoLabel}>{fact.label}</dt>
            <dd className="text-[15px] font-medium">{fact.value}</dd>
          </div>
        ))}
      </dl>

      {project.live ? (
        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-full bg-fg px-4 text-sm font-semibold text-ink transition-opacity hover:opacity-85"
        >
          {t.project.visit(new URL(project.live).host)}
          <ArrowUpRightIcon className="size-3.5" />
        </a>
      ) : null}

      <div className="mt-10 aspect-[940/578] overflow-hidden rounded-[14px] border border-line">
        {project.cover ? (
          <Image
            src={project.cover}
            alt={project.coverAlt ?? project.title}
            width={1880}
            height={1156}
            sizes="(min-width: 988px) 940px, 100vw"
            priority
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <WipCover large />
        )}
      </div>

      <h2 className={h2Class}>{t.project.challenge}</h2>
      <p className="mt-4 text-base leading-[1.75] text-body">{project.challenge}</p>
      <aside className="mt-6 flex flex-col gap-2 border-l-2 border-fg bg-surface px-5 py-[18px]">
        <p className="font-mono text-[10.5px] font-medium tracking-[0.06em] text-fg uppercase">
          {t.project.coreProblem}
        </p>
        <p className="text-[15px] leading-[1.7] text-[#bdbdbd]">{project.coreProblem}</p>
      </aside>

      <h2 className={h2Class}>{t.project.solution}</h2>
      <p className="mt-4 text-base leading-[1.75] text-body">{project.solution}</p>
      <ul className="mt-6 grid gap-3 md:grid-cols-3">
        {project.features.map((feature, i) => (
          <li
            key={feature.title}
            className="flex flex-col gap-2.5 rounded-[14px] border border-line bg-surface p-5"
          >
            <span className={monoLabel}>{number(i)}</span>
            <h3 className="text-base font-semibold">{feature.title}</h3>
            <p className="text-sm leading-relaxed text-soft">{feature.body}</p>
          </li>
        ))}
      </ul>

      {project.gallery ? (
        <figure className="mt-10">
          <div className="overflow-hidden rounded-[14px] border border-line">
            <Image
              src={project.gallery.src}
              alt={project.gallery.alt}
              width={1880}
              height={1156}
              sizes="(min-width: 988px) 940px, 100vw"
              className="h-auto w-full"
            />
          </div>
          <figcaption className={`${monoLabel} mt-3`}>{project.gallery.caption}</figcaption>
        </figure>
      ) : null}

      <h2 className={h2Class}>{t.project.roleStack}</h2>
      <p className="mt-4 text-base leading-[1.75] text-body">{project.layersIntro}</p>
      <dl className="mt-4">
        {project.layers.map((layer) => (
          <div
            key={layer.label}
            className="flex flex-col gap-2 border-b border-line-soft py-[18px] sm:flex-row sm:gap-6"
          >
            <dt className="w-[160px] shrink-0 pt-1 font-mono text-[11px] font-medium tracking-[0.06em] text-faint uppercase">
              {layer.label}
            </dt>
            <dd className="text-[15px] leading-[1.7] text-body">{layer.body}</dd>
          </div>
        ))}
      </dl>
      <ul className="mt-6 flex flex-wrap gap-2">
        {project.tools.map((tool) => (
          <li key={tool}>
            <Pill>{tool}</Pill>
          </li>
        ))}
      </ul>

      {project.contributors.length ? (
        <>
          <h2 className={h2Class}>{t.project.contributors}</h2>
          <ul className="mt-5 flex flex-wrap gap-2">
            {project.contributors.map((person) => (
              <li key={person.github}>
                <a
                  href={`https://github.com/${person.github}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[34px] items-center gap-2 rounded-full border border-white/28 px-[11px] text-sm font-medium transition-colors hover:border-white/60 hover:bg-white/5"
                >
                  <GitHubIcon className="size-[15px]" />
                  {person.name}
                  <span className="font-mono text-[11px] text-faint">@{person.github}</span>
                </a>
              </li>
            ))}
          </ul>
        </>
      ) : null}

      {next ? (
        <Link
          href={`/projects/${next.slug}`}
          className="group mt-20 flex items-center gap-6 rounded-[14px] border border-line bg-surface p-6 transition-colors hover:border-white/25"
        >
          <div className="flex flex-1 flex-col gap-2">
            <span className={monoLabel}>
              {t.project.next}&nbsp;&nbsp;{number(projects.indexOf(next))}
            </span>
            <span className="text-2xl font-bold tracking-[-0.02em]">{next.title}</span>
            <span className="text-sm text-soft">{next.tagline}</span>
          </div>
          <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-white/20 transition-colors group-hover:bg-fg group-hover:text-ink">
            <ArrowRightIcon className="size-[18px]" />
          </span>
        </Link>
      ) : null}
    </PageShell>
  );
}
