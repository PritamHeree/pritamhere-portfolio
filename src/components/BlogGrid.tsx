"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, BookOpen, Calendar, Clock } from "lucide-react";
import {
  blogCategories,
  publishedBlogPosts,
  type BlogCategory,
} from "@/data/blog";
import { profile } from "@/data/profile";
import { Tilt3D } from "@/components/Tilt3D";

export function BlogGrid() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | BlogCategory>(
    "All"
  );

  if (publishedBlogPosts.length === 0) {
    return (
      <Tilt3D maxTilt={4}>
        <div className="editorial-surface overflow-hidden">
          <div className="grid lg:grid-cols-12">
            <div className="relative aspect-[16/10] border-b border-[rgba(173,179,189,0.16)] bg-[#08080B] lg:col-span-4 lg:aspect-auto lg:border-r lg:border-b-0">
              <Image
                src="/images/art/research-rag-v2.jpg"
                alt="Frosted-crystal archival tablets converging into a luminous glass lens representing technical notes in progress"
                fill
                sizes="(max-width: 1024px) 92vw, 380px"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08080B]/90 via-transparent to-transparent"
              />
              <span className="absolute bottom-3 left-4 font-mono text-[10px] tracking-[0.2em] text-[#B9233D] uppercase">
                TECHNICAL ARCHIVE
              </span>
            </div>

            <div className="grid gap-8 p-7 sm:p-10 lg:col-span-8 lg:items-center">
              <div>
                <div className="inline-flex items-center gap-2 font-mono text-xs text-[#999096]">
                  <BookOpen className="h-4 w-4 text-[#B9233D]" aria-hidden="true" />
                  <span>WRITING &amp; RESEARCH NOTES</span>
                </div>
                <h2 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-semibold text-[#F0ECEB]">
                  Engineering Notes in Progress
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#ADB3BD]">
                  Long-form essays covering Explainable AI, NLP experiments, and
                  full-stack engineering architecture are drafted privately and
                  published once thoroughly verified. Working code notebooks and
                  implementations live directly in my public repositories.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={profile.socials[0].href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-[2px] bg-[#B9233D] px-5 py-2.5 font-mono text-xs font-semibold text-[#F0ECEB] uppercase transition-colors hover:bg-[#F0ECEB] hover:text-[#08080B]"
                >
                  <span>GitHub Repositories</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-[2px] border border-[rgba(173,179,189,0.28)] px-5 py-2.5 font-mono text-xs text-[#F0ECEB] uppercase transition-colors hover:border-[#B9233D] hover:text-[#B9233D]"
                >
                  <span>Discuss Research</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Tilt3D>
    );
  }

  const visiblePosts =
    selectedCategory === "All"
      ? publishedBlogPosts
      : publishedBlogPosts.filter((p) => p.category === selectedCategory);

  return (
    <div className="space-y-10">
      <div className="border-y border-[rgba(173,179,189,0.14)] py-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[#999096]">
          <span>
            <span className="text-[#D04A57]">$</span> ls ~/blog/published
          </span>
          <span className="text-[#ADB3BD]">
            {visiblePosts.length} published article
            {visiblePosts.length === 1 ? "" : "s"}
          </span>
        </div>

        <div
          role="tablist"
          aria-label="Filter blog categories"
          className="flex flex-wrap gap-2"
        >
          {(["All", ...blogCategories] as const).map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`border px-2.5 py-1 font-mono text-xs transition-colors ${
                  active
                    ? "border-[#B9233D] bg-[#28131B] text-[#B9233D]"
                    : "border-[rgba(173,179,189,0.16)] bg-[#151116] text-[#ADB3BD] hover:border-[#999096] hover:text-[#F0ECEB]"
                }`}
              >
                {active ? `> ${cat}` : cat}
              </button>
            );
          })}
        </div>
      </div>

      <div className="divide-y divide-[rgba(173,179,189,0.14)] border-b border-[rgba(173,179,189,0.14)]">
        {visiblePosts.map((post) => (
          <article key={post.slug} className="grid gap-6 py-8 md:grid-cols-12">
            {post.thumbnail ? (
              <div className="relative aspect-[16/10] overflow-hidden border border-[rgba(173,179,189,0.14)] md:col-span-4">
                <Image
                  src={post.thumbnail}
                  alt={post.title}
                  fill
                  className="object-cover"
                />
              </div>
            ) : null}

            <div className={post.thumbnail ? "md:col-span-8" : "md:col-span-12"}>
              <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-[#999096]">
                <span className="text-[#B9233D]">{post.category}</span>
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3 w-3" aria-hidden="true" />
                  {post.publishedAt}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3 w-3" aria-hidden="true" />
                  {post.readingTime}
                </span>
              </div>

              <h2 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-semibold text-[#F0ECEB]">
                <Link
                  href={`/blog/${post.slug}`}
                  className="transition-colors hover:text-[#B9233D]"
                >
                  {post.title}
                </Link>
              </h2>

              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#ADB3BD]">
                {post.summary}
              </p>

              <Link
                href={`/blog/${post.slug}`}
                className="mt-4 inline-flex items-center gap-2 font-mono text-xs font-medium text-[#B9233D] hover:text-[#F0ECEB]"
              >
                <span>Read Article</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
