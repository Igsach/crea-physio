import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, CheckCircle2, Clock } from "lucide-react";
import { blogPosts } from "@/data/community";

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return { title: "Article Not Found" };
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <article className="py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#178C83] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Physiotherapy Blog
        </Link>

        <header className="mt-6">
          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
            <span className="rounded-full bg-[#F3F8F5] px-3 py-1 text-[#178C83]">
              {post.category}
            </span>
            <span className="inline-flex items-center gap-1 text-[#526474]">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {post.readTime}
            </span>
            <span className="text-[#526474]">{post.publishedDate}</span>
          </div>

          <h1 className="mt-4 text-3xl font-extrabold leading-tight text-[#19354D] sm:text-4xl">
            {post.title}
          </h1>

          <p className="mt-4 text-base text-[#526474]">
            By <strong className="text-[#19354D]">{post.authorName}</strong> — {post.authorRole}{" "}
            (Demo Profile)
          </p>
        </header>

        <div className="mt-8 overflow-hidden rounded-3xl border border-[#DCEAE2] bg-[#F3F8F5] p-3">
          <Image
            src={post.image}
            alt={post.title}
            width={800}
            height={560}
            className="h-72 w-full rounded-2xl object-cover sm:h-88"
          />
        </div>

        <div className="mt-8 space-y-8">
          <p className="text-lg font-medium leading-relaxed text-[#19354D]">{post.excerpt}</p>

          {post.sections.map((section) => (
            <section key={section.heading} className="space-y-3">
              <h2 className="text-2xl font-bold text-[#19354D]">{section.heading}</h2>
              {section.paragraphs.map((para, idx) => (
                <p key={idx} className="text-base leading-relaxed text-[#263746]">
                  {para}
                </p>
              ))}
            </section>
          ))}

          <section className="rounded-3xl border border-[#B5D9C2] bg-[#F3F8F5] p-6 sm:p-8">
            <h2 className="text-xl font-bold text-[#19354D]">Key Clinical Takeaways</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#263746] sm:text-base">
              {post.keyTakeaways.map((t) => (
                <li key={t} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#178C83]"
                    aria-hidden="true"
                  />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-[#526474]">
              Educational information only—not a substitute for an individualised medical or
              physiotherapy assessment.
            </p>
          </section>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-[#19354D] p-7 text-white">
          <div>
            <h2 className="text-xl font-bold text-white">Have Questions About Your Movement?</h2>
            <p className="mt-1 text-sm text-white/80">
              Schedule a 1-on-1 demonstration consultation with our physiotherapy team.
            </p>
          </div>
          <Link
            href="/book"
            className="inline-flex items-center gap-2 rounded-xl bg-[#178C83] px-5 py-3 text-sm font-semibold text-white hover:bg-[#116D66]"
          >
            <Calendar className="h-4 w-4" aria-hidden="true" />
            Book a Session
          </Link>
        </div>
      </div>
    </article>
  );
}
