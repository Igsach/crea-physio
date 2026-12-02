import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Calendar, CheckCircle2 } from "lucide-react";
import { facilities } from "@/data/programs";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Equipment & Facilities",
  description:
    "Tour Crea Physio's modern rehabilitation equipment, Movement Lab, clinical Pilates reformers, dual force-plate mat, parallel gait bars, and private treatment suites.",
};

export default function FacilitiesPage() {
  return (
    <div className="py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Equipment & Facilities"
          title="Calm, Clinical Spaces Equipped for Measurable Movement Progress"
          description="Every tool in our studio—from private high-low plinths to force-plate symmetry tracking—is chosen to keep rehabilitation safe, approachable, and transparent."
        />

        {/* Banner Studio Image */}
        <div className="mt-10 overflow-hidden rounded-3xl border border-[#DCEAE2] bg-[#F3F8F5] p-4">
          <Image
            src="/images/scenes/equipment-facility.svg"
            alt="Crea Physio Movement Lab with clinical reformer and parallel gait bars"
            width={960}
            height={560}
            className="h-auto w-full rounded-2xl object-cover"
          />
        </div>

        {/* Equipment Grid */}
        <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {facilities.map((item) => (
            <article
              key={item.id}
              className="flex flex-col overflow-hidden rounded-3xl border border-[#DCEAE2] bg-white shadow-xs"
            >
              <div className="bg-[#F3F8F5] p-3">
                <Image
                  src={item.image}
                  alt={item.name}
                  width={800}
                  height={560}
                  className="h-44 w-full rounded-2xl object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#178C83]">
                  {item.zone}
                </span>
                <h2 className="mt-1.5 text-xl font-bold text-[#19354D]">{item.name}</h2>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#526474]">
                  {item.description}
                </p>
                <div className="mt-4 flex items-center gap-2 rounded-xl bg-[#F3F8F5] px-3.5 py-2.5 text-xs font-semibold text-[#19354D]">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#178C83]" aria-hidden="true" />
                  <span>{item.clinicalPurpose}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-3xl bg-[#19354D] p-8 text-white sm:flex-row sm:items-center sm:p-10">
          <div>
            <h2 className="text-2xl font-bold text-white">Experience Our Movement Lab 1-on-1</h2>
            <p className="mt-2 text-sm text-white/80">
              All equipment is guided directly by your physiotherapist during scheduled visits.
            </p>
          </div>
          <Link
            href="/book"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#178C83] px-6 py-3 text-sm font-semibold text-white hover:bg-[#116D66]"
          >
            <Calendar className="h-4 w-4" aria-hidden="true" />
            Book a Consultation
          </Link>
        </div>
      </div>
    </div>
  );
}
