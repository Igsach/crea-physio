"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Quote, Calendar, Info } from "lucide-react";
import { testimonials } from "@/data/community";
import { SectionHeading } from "@/components/SectionHeading";

export default function TestimonialsPage() {
  const [selectedTag, setSelectedTag] = useState("All");

  const tags = useMemo(
    () => ["All", ...Array.from(new Set(testimonials.map((t) => t.serviceTag)))],
    []
  );

  const filtered = useMemo(
    () =>
      selectedTag === "All"
        ? testimonials
        : testimonials.filter((t) => t.serviceTag === selectedTag),
    [selectedTag]
  );

  return (
    <div className="bg-[#F3F8F5]/60 py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Patient Testimonials (Fictional Demo Content)"
          title="Reflections on Supportive, Calm Rehabilitation"
          description="Sample patient testimonials illustrating how Crea Physio communicates clearly, paces exercise sensibly, and supports everyday movement confidence."
        />

        <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#B5D9C2] bg-white px-5 py-3.5 text-xs text-[#526474] sm:text-sm">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#178C83]" aria-hidden="true" />
          <p>
            All testimonials below are fictional demonstration quotes created for this portfolio
            website and do not represent guaranteed medical outcomes.
          </p>
        </div>

        {/* Filter Chips */}
        <div className="mt-8 flex flex-wrap gap-2">
          {tags.map((tag) => {
            const active = selectedTag === tag;
            return (
              <button
                key={tag}
                type="button"
                onClick={() => setSelectedTag(tag)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  active
                    ? "bg-[#19354D] text-white"
                    : "bg-white text-[#263746] ring-1 ring-[#DCEAE2] hover:bg-[#B5D9C2]/40"
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>

        {/* Grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="flex flex-col rounded-3xl border border-[#DCEAE2] bg-white p-7 shadow-xs"
            >
              <div className="flex items-center justify-between">
                <Quote className="h-7 w-7 text-[#B5D9C2]" aria-hidden="true" />
                <span className="rounded-full bg-[#F3F8F5] px-3 py-1 text-[11px] font-semibold text-[#178C83]">
                  {item.demoLabel}
                </span>
              </div>

              <p className="mt-4 flex-1 text-base leading-relaxed text-[#263746]">
                &ldquo;{item.quote}&rdquo;
              </p>

              <div className="mt-6 border-t border-[#EDF4F0] pt-4">
                <p className="font-bold text-[#19354D]">{item.patientName}</p>
                <p className="text-xs font-semibold text-[#178C83]">
                  {item.serviceTag} • With {item.therapistName}
                </p>
                <p className="mt-1 text-xs text-[#526474]">{item.context}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/recovery-stories"
            className="rounded-xl bg-[#19354D] px-6 py-3 text-sm font-semibold text-white hover:bg-[#234868]"
          >
            Read Detailed Recovery Stories
          </Link>
          <Link
            href="/book"
            className="inline-flex items-center gap-2 rounded-xl bg-[#178C83] px-6 py-3 text-sm font-semibold text-white hover:bg-[#116D66]"
          >
            <Calendar className="h-4 w-4" aria-hidden="true" />
            Book a Consultation
          </Link>
        </div>
      </div>
    </div>
  );
}
