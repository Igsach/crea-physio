import type { Metadata } from "next";
import React from "react";
import { therapists } from "@/data/therapists";
import { SectionHeading } from "@/components/SectionHeading";
import { TherapistDirectoryClient } from "@/components/TherapistDirectoryClient";

export const metadata: Metadata = {
  title: "Meet Our Physiotherapists",
  description:
    "Search and explore Crea Physio's fictional demonstration team of musculoskeletal, sports, spine, post-op, neurological, and active-ageing physiotherapists.",
};

export default function TherapistsPage() {
  return (
    <div className="bg-[#F3F8F5]/60 py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Therapist Directory (Fictional Demo Profiles)"
          title="Meet Our Physiotherapists"
          description="Browse our multidisciplinary demonstration team by name, clinical specialty, or consultation availability."
        />

        <div className="mt-10">
          <TherapistDirectoryClient therapists={therapists} />
        </div>
      </div>
    </div>
  );
}
