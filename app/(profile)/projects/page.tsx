import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Pill } from "@/components/site/pill";
import { WipCover } from "@/components/site/wip-cover";
import { ArrowUpRightIcon } from "@/components/ui/icons";
import { getProjects } from "@/lib/content";
import { t } from "@/lib/dictionary";

export const metadata: Metadata = {
  title: t.projects.heading,
  alternates: { canonical: "/projects" },
};

export default function ProjectsTab() {
  const projects = getProjects();

  return (
    <section aria-labelledby="projects">
      <h2 id="projects" className="sr-only">
        {t.projects.heading}
      </h2>
      <ul className="flex flex-col gap-3">
        {projects.map((project, i) => (
          <li key={project.slug}>
            <Link
              href={`/projects/${project.slug}`}
              className="group flex flex-col gap-6 rounded-[14px] border border-line bg-surface p-4 transition-colors hover:border-white/25 md:flex-row"
            >
              <div className="aspect-[300/184] w-full shrink-0 overflow-hidden rounded-[10px] md:w-[300px]">
                {project.cover ? (
                  <Image
                    src={project.cover}
                    alt={project.coverAlt ?? project.title}
                    width={600}
                    height={368}
                    sizes="(min-width: 768px) 300px, 100vw"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                ) : (
                  <WipCover />
                )}
              </div>
              <div className="flex flex-1 flex-col gap-2.5 md:pt-1">
                <p className="flex flex-wrap items-center gap-3 font-mono text-[11px] font-medium tracking-[0.06em] text-faint uppercase">
                  <span className="text-fg">{String(i + 1).padStart(2, "0")}</span>
                  <span>{project.category}</span>
                  {project.featured ? (
                    <span className="rounded-full bg-fg px-2 py-[3px] text-[9.5px] leading-none text-ink">
                      {t.projects.featured}
                    </span>
                  ) : null}
                </p>
                <h3 className="text-[22px] font-semibold tracking-[-0.02em]">{project.title}</h3>
                <p className="text-sm leading-relaxed text-soft">{project.summary}</p>
                <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-4">
                  <ul className="flex flex-wrap gap-1.5">
                    {project.stack.map((item) => (
                      <li key={item}>
                        <Pill variant="tag">{item}</Pill>
                      </li>
                    ))}
                  </ul>
                  {project.status === "in-development" ? (
                    <span className="flex items-center gap-1.5 font-mono text-[10.5px] font-medium tracking-[0.06em] uppercase">
                      <span aria-hidden="true" className="size-1.5 rounded-full bg-fg" />
                      {t.projects.inDevelopment}
                    </span>
                  ) : (
                    <span className="flex items-center gap-1.5 text-sm font-medium">
                      {t.projects.view}
                      <ArrowUpRightIcon className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  )}
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
