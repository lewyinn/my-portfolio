import Link from "next/link";
import { Pill } from "@/components/site/pill";
import { ArrowUpRightIcon } from "@/components/ui/icons";
import type { Post } from "@/lib/content";
import { formatStamp } from "@/lib/content-utils";

type PostListProps = {
  posts: Pick<Post, "slug" | "title" | "description" | "date" | "category">[];
  showCategory?: boolean;
};

export function PostList({ posts, showCategory = true }: PostListProps) {
  return (
    <ul>
      {posts.map((post) => (
        <li key={post.slug} className="border-b border-line-soft">
          <Link
            href={`/blog/${post.slug}`}
            lang="id"
            className="group flex flex-col gap-2 py-[22px] sm:flex-row sm:gap-6"
          >
            <time
              dateTime={post.date}
              className="w-[160px] shrink-0 pt-1 font-mono text-[11px] font-medium tracking-[0.06em] text-faint uppercase"
            >
              {formatStamp(post.date)}
            </time>
            <div className="flex flex-1 flex-col gap-2">
              <h3 className="text-lg font-medium tracking-[-0.01em] decoration-white/30 underline-offset-4 group-hover:underline">
                {post.title}
              </h3>
              <p className="text-sm leading-relaxed text-soft">{post.description}</p>
            </div>
            <div className="flex shrink-0 items-start gap-3.5 sm:pt-0.5">
              {showCategory ? <Pill variant="tag">{post.category}</Pill> : null}
              <ArrowUpRightIcon className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
