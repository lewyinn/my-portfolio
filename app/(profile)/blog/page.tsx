import type { Metadata } from "next";
import { PostList } from "@/components/site/post-list";
import { getPosts } from "@/lib/content";
import { t } from "@/lib/dictionary";

export const metadata: Metadata = {
  title: t.blog.heading,
  description: t.blog.description,
  alternates: { canonical: "/blog" },
};

export default function BlogTab() {
  return (
    <section aria-labelledby="blogs">
      <h2 id="blogs" className="sr-only">
        {t.blog.heading}
      </h2>
      <PostList posts={getPosts()} />
    </section>
  );
}
