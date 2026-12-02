"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Clock, ArrowRight } from "lucide-react";
import { blogPosts } from "@/data/community";
import { SectionHeading } from "@/components/SectionHeading";

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(blogPosts.map((p) => p.category)))],
    []
  );

  const filteredPosts = useMemo(
    () =>
      selectedCategory === "All"
        ? blogPosts
        : blogPosts.filter((p) => p.category === selectedCategory),
    [selectedCategory]
  );

  return (
    <div className="bg-[#F3F8F5]/60 py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Physiotherapy Blog"
          title="Health, Recovery & Movement Education"
          description="Evidence-informed articles written in plain language to help you understand pain, tendon loading, posture variety, and active ageing."
        />

        {/* Category Tabs */}
        <div className="mt-8 flex flex-wrap gap-2">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  active
                    ? "bg-[#19354D] text-white"
                    : "bg-white text-[#263746] ring-1 ring-[#DCEAE2] hover:bg-[#B5D9C2]/40"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Articles Grid */}
        <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filteredPosts.map((post) => (
            <article
              key={post.slug}
              className="group flex flex-col overflow-hidden rounded-3xl border border-[#DCEAE2] bg-white transition-all hover:-translate-y-0.5 hover:shadow-lg"
            >
              <div className="bg-[#F3F8F5] p-3">
                <Image
                  src={post.image}
                  alt={post.title}
                  width={800}
                  height={560}
                  className="h-44 w-full rounded-2xl object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between text-xs text-[#526474]">
                  <span className="font-semibold text-[#178C83]">{post.category}</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {post.readTime}
                  </span>
                </div>

                <h2 className="mt-3 text-xl font-bold leading-snug text-[#19354D] group-hover:text-[#178C83]">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h2>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#526474]">
                  {post.excerpt}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-[#EDF4F0] pt-4 text-xs">
                  <span className="font-medium text-[#263746]">{post.authorName}</span>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1 font-semibold text-[#178C83] hover:underline"
                  >
                    Read Article
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
