import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { rehabPrograms } from "@/data/programs";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Rehabilitation Programs",
  description:
    "Explore structured multi-week physiotherapy pathways at Crea Physio for return-to-sport, spine comfort, post-surgical recovery, active ageing, and neurological mobility.",
};

export default function ProgramsPage() {
  return (
    <div className="bg-[#F3F8F5]/60 py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Rehabilitation Programs"
          title="Structured Multi-Week Pathways Tailored to Your Pace"
          description="Our illustrative programs organise care into clear, supportive milestones so you always know what each phase focuses on—without rigid or unrealistic recovery guarantees."
        />

        <div className="mt-12 space-y-8">
          {rehabPrograms.map((program) => (
            <article
              key={program.id}
              className="rounded-3xl border border-[#DCEAE2] bg-white p-6 shadow-xs sm:p-8"
            >
              <div className="flex flex-col justify-between gap-4 border-b border-[#EDF4F0] pb-6 lg:flex-row lg:items-center">
                <div>
                  <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
                    <span className="rounded-full bg-[#B5D9C2]/50 px-3 py-1 text-[#19354D]">
                      {program.duration}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[#178C83]">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {program.frequency}
                    </span>
                  </div>
                  <h2 className="mt-3 text-2xl font-bold text-[#19354D]">{program.title}</h2>
                  <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#526474] sm:text-base">
                    {program.summary}
                  </p>
                </div>

                <div className="flex shrink-0 flex-wrap gap-3">
                  <Link
                    href={`/services/${program.relatedServiceSlug}`}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#DCEAE2] px-4 py-2.5 text-sm font-semibold text-[#19354D] hover:bg-[#F3F8F5]"
                  >
                    Related Service
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href={`/book?service=${program.relatedServiceSlug}`}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#178C83] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#116D66]"
                  >
                    <Calendar className="h-4 w-4" aria-hidden="true" />
                    Start Assessment
                  </Link>
                </div>
              </div>

              <p className="mt-4 text-sm text-[#263746]">
                <strong className="text-[#19354D]">Who it supports:</strong> {program.targetAudience}
              </p>

              <div className="mt-6 grid gap-4 md:grid-cols-3">
                {program.phases.map((p) => (
                  <div
                    key={p.phase}
                    className="rounded-2xl border border-[#EDF4F0] bg-[#F3F8F5]/75 p-5"
                  >
                    <p className="text-xs font-bold uppercase tracking-wider text-[#178C83]">
                      {p.phase}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#263746]">{p.focus}</p>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-xs text-[#526474]">
                <span>
                  Typical Pairing:{" "}
                  <strong className="text-[#19354D]">{program.recommendedPackage}</strong> (Demo)
                </span>
                <Link href="/packages" className="font-semibold text-[#178C83] hover:underline">
                  Compare Packages →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
