import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import type { BlogPost } from "@/data/blog";

export function BlogArticle({ post }: { post: BlogPost }) {
  return (
    <article className="mx-auto max-w-3xl py-10">
      <Link
        href="/blog"
        className="mb-6 inline-flex items-center gap-2 font-mono text-xs text-[#9FB3BF] transition-colors hover:text-[#E9E8E0]"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Back to ~/blog</span>
      </Link>

      <header className="border-b border-[rgba(214,182,140,0.14)] pb-8">
        <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#9FB3BF]">
          <span className="rounded-[2px] border border-[rgba(214,182,140,0.35)] bg-[rgba(214,182,140,0.08)] px-3 py-0.5 text-[#E9E8E0]">
            {post.category}
          </span>
          <span className="inline-flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
            {post.publishedAt}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {post.readingTime}
          </span>
        </div>

        <h1 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[#E9E8E0] sm:text-4xl">
          {post.title}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#C5C9C4] sm:text-lg">
          {post.summary}
        </p>

        {post.tags.length > 0 ? (
          <div className="mt-5 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-[2px] border border-[rgba(214,182,140,0.14)] bg-[#1B242C] px-2.5 py-0.5 font-mono text-xs text-[#C5C9C4]"
              >
                #{tag}
              </span>
            ))}
          </div>
        ) : null}
      </header>

      {post.thumbnail ? (
        <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-[2px] border border-[rgba(214,182,140,0.14)]">
          <Image
            src={post.thumbnail}
            alt={post.title}
            fill
            className="object-cover"
          />
        </div>
      ) : null}

      <div className="mt-8 space-y-8">
        {post.sections.map((section) => (
          <section key={section.heading} className="space-y-4">
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold text-[#E9E8E0]">
              {section.heading}
            </h2>
            {section.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="text-base leading-relaxed text-[#C5C9C4]"
              >
                {paragraph}
              </p>
            ))}
            {section.codeBlock ? (
              <pre className="overflow-x-auto rounded-[2px] border border-[rgba(137,157,169,0.28)] bg-[#1B242C] p-4 font-mono text-xs leading-relaxed text-[#E9E8E0]">
                <code>{section.codeBlock.code}</code>
              </pre>
            ) : null}
          </section>
        ))}
      </div>
    </article>
  );
}
