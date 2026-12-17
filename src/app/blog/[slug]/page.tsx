import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/MotionPrimitives";
import { BlogArticle } from "@/components/BlogArticle";
import { publishedBlogPosts } from "@/data/blog";

export function generateStaticParams() {
  return publishedBlogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = publishedBlogPosts.find((p) => p.slug === slug);
  if (!post) return { title: "Article Not Found" };
  return {
    title: post.title,
    description: post.summary,
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = publishedBlogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <PageShell>
      <BlogArticle post={post} />
    </PageShell>
  );
}
