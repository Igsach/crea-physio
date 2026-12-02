import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { Calendar, CheckCircle2, Info, ArrowRight } from "lucide-react";
import { recoveryStories } from "@/data/community";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Recovery Stories (Illustrative Demo Cases)",
  description:
    "Explore fictional illustrative physiotherapy case journeys showing baseline challenges, structured rehab focus, and gradual milestones at Crea Physio.",
};

export default function RecoveryStoriesPage() {
  return (
    <div className="bg-[#F3F8F5]/60 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Recovery Stories (Fictional Illustrative Cases)"
          title="How Structured Physiotherapy Progresses Week by Week"
          description="Each illustrative journey below demonstrates how assessment, gentle pacing, and progressive loading work together—without promising identical timelines or guaranteed outcomes."
        />

        <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#B5D9C2] bg-white px-5 py-4 text-xs text-[#526474] sm:text-sm">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#178C83]" aria-hidden="true" />
          <p>
            <strong>Demonstration Case Studies:</strong> All personas, timelines, and case details
            are fictional examples illustrating clinical reasoning. Individual rehabilitation
            progress depends on tissue healing, medical history, and consistency.
          </p>
        </div>

        <div className="mt-10 space-y-8">
          {recoveryStories.map((story) => (
            <article
              key={story.id}
              className="rounded-3xl border border-[#DCEAE2] bg-white p-6 shadow-xs sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EDF4F0] pb-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="rounded-full bg-[#178C83] px-3 py-1 text-xs font-semibold text-white">
                    {story.serviceName}
                  </span>
                  <span className="rounded-full bg-[#F3F8F5] px-3 py-1 text-xs font-semibold text-[#19354D]">
                    {story.timelineLabel}
                  </span>
                </div>
                <span className="text-xs font-medium text-[#526474]">
                  {story.personaName} • {story.ageRange}
                </span>
              </div>

              <h2 className="mt-4 text-2xl font-bold text-[#19354D]">{story.title}</h2>

              <div className="mt-5 grid gap-6 md:grid-cols-2">
                <div className="rounded-2xl bg-[#F3F8F5]/80 p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#178C83]">
                    Initial Challenge
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#263746]">
                    {story.initialChallenge}
                  </p>
                </div>

                <div className="rounded-2xl bg-[#F3F8F5]/80 p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#178C83]">
                    Rehabilitation Focus
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#263746]">{story.rehabFocus}</p>
                </div>
              </div>

              <div className="mt-6">
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#19354D]">
                  Progressive Milestones
                </h3>
                <ul className="mt-3 space-y-2.5 text-sm text-[#263746]">
                  {story.progressMilestones.map((m) => (
                    <li key={m} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#178C83]"
                        aria-hidden="true"
                      />
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-col justify-between gap-4 rounded-2xl border border-[#DCEAE2] bg-[#F3F8F5]/45 p-5 sm:flex-row sm:items-center">
                <div>
                  <p className="text-sm font-semibold text-[#19354D]">{story.outcomeSummary}</p>
                  <p className="mt-1 text-xs text-[#526474]">
                    Guided by{" "}
                    <Link
                      href={`/therapists/${story.therapistSlug}`}
                      className="font-semibold text-[#178C83] hover:underline"
                    >
                      {story.therapistName}
                    </Link>{" "}
                    • {story.demoNote}
                  </p>
                </div>
                <Link
                  href={`/services/${story.serviceSlug}`}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#19354D] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#178C83]"
                >
                  Explore Service
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/book"
            className="inline-flex items-center gap-2 rounded-xl bg-[#178C83] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#116D66]"
          >
            <Calendar className="h-4 w-4" aria-hidden="true" />
            Book Your Own Movement Assessment
          </Link>
        </div>
      </div>
    </div>
  );
}
