import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { MDXContent } from "@/components/mdx/mdx-content";
import { BackLink } from "@/components/site/back-link";
import { PageShell } from "@/components/site/page-shell";
import { Pill } from "@/components/site/pill";
import { PostList } from "@/components/site/post-list";
import { JsonLd } from "@/components/ui/json-ld";
import { getPost, getPosts } from "@/lib/content";
import { formatStamp, relatedByTags } from "@/lib/content-utils";
import { t } from "@/lib/dictionary";
import { site } from "@/lib/site";
import profile from "@/public/images/profile.png";

export const instant = false;

export function generateStaticParams() {
  return getPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      authors: [site.fullName],
      tags: post.tags,
    },
  };
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const related = relatedByTags(post, getPosts());
  const url = `${site.url}/blog/${post.slug}`;

  return (
    <PageShell variant="detail">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.description,
          datePublished: post.date,
          dateModified: post.updated ?? post.date,
          inLanguage: "id",
          url,
          mainEntityOfPage: url,
          author: { "@type": "Person", name: site.fullName, url: site.url },
        }}
      />
      <BackLink href="/blog">{t.blog.back}</BackLink>

      <article lang="id">
        <header>
          <p className="mt-14 flex flex-wrap items-center gap-3.5 font-mono text-[11px] font-medium tracking-[0.06em] uppercase">
            <time dateTime={post.date}>{formatStamp(post.date)}</time>
            <span className="text-faint">{t.blog.readingTime(post.readingTime)}</span>
            <Pill variant="tag">{post.category}</Pill>
          </p>
          <h1 className="mt-[18px] text-[36px] leading-[1.12] font-bold tracking-[-0.035em] sm:text-5xl">
            {post.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-muted sm:text-[19px]">{post.description}</p>
          <div className="mt-7 flex items-center gap-3" lang="en">
            <Image
              src={profile}
              alt=""
              width={40}
              height={40}
              className="size-10 rounded-full object-cover"
            />
            <p className="flex flex-col gap-0.5">
              <span className="text-sm font-medium">{site.fullName}</span>
              <span className="text-[13px] text-faint">{site.role}</span>
            </p>
          </div>
        </header>

        <hr className="mt-8 border-white/10" />

        <div className="prose-article mt-12 max-w-[720px]">
          <MDXContent code={post.body} />
        </div>

        {post.tags.length ? (
          <ul className="mt-10 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <li key={tag}>
                <Pill>#{tag}</Pill>
              </li>
            ))}
          </ul>
        ) : null}
      </article>

      {related.length ? (
        <section aria-labelledby="more-posts" className="mt-16 border-t border-white/10 pt-12">
          <h2 id="more-posts" className="text-[22px] font-bold tracking-[-0.02em]">
            {t.blog.more}
          </h2>
          <div className="mt-2">
            <PostList posts={related} showCategory={false} />
          </div>
        </section>
      ) : null}
    </PageShell>
  );
}
