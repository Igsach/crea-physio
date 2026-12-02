import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { Calendar, CheckCircle2, ArrowRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Patient Journey",
  description:
    "Walk through the four supportive phases of your Crea Physio rehabilitation journey—from online booking and initial assessment to long-term confidence.",
};

export default function PatientJourneyPage() {
  return (
    <div className="bg-[#F3F8F5]/60 py-14 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Patient Journey"
          title="Clear, Supportive Steps From Day One to Independent Movement"
          description="Visiting a clinic when you feel stiff or uncomfortable can be stressful. Here is exactly what to expect before, during, and after your sessions."
          align="center"
        />

        <div className="mt-12 space-y-6">
          {siteConfig.patientJourneySteps.map((step, index) => (
            <div
              key={step.phase}
              className="relative rounded-3xl border border-[#DCEAE2] bg-white p-6 shadow-xs sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#178C83] text-sm font-bold text-white">
                    0{index + 1}
                  </span>
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#178C83]">
                      {step.phase}
                    </span>
                    <h2 className="text-xl font-bold text-[#19354D] sm:text-2xl">{step.title}</h2>
                  </div>
                </div>
                <span className="rounded-full bg-[#F3F8F5] px-4 py-1.5 text-xs font-semibold text-[#19354D]">
                  {step.duration}
                </span>
              </div>

              <p className="mt-4 text-base leading-relaxed text-[#263746]">{step.summary}</p>

              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {step.deliverables.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 rounded-2xl bg-[#F3F8F5] p-3.5 text-xs font-medium text-[#19354D] sm:text-sm"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#178C83]" aria-hidden="true" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/book"
            className="inline-flex items-center gap-2 rounded-xl bg-[#178C83] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#116D66]"
          >
            <Calendar className="h-4 w-4" aria-hidden="true" />
            Book Your Initial Visit
          </Link>
          <Link
            href="/faq"
            className="inline-flex items-center gap-2 rounded-xl border border-[#DCEAE2] bg-white px-6 py-3.5 text-sm font-semibold text-[#19354D] hover:border-[#178C83]"
          >
            Read First-Visit FAQs
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
