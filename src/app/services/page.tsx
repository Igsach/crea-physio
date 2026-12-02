import type { Metadata } from "next";
import React from "react";
import { services } from "@/data/services";
import { SectionHeading } from "@/components/SectionHeading";
import { ServicesFilterClient } from "@/components/ServicesFilterClient";

export const metadata: Metadata = {
  title: "Physiotherapy Services",
  description:
    "Explore Crea Physio's nine specialised physiotherapy services including sports injury rehabilitation, spine care, post-surgery recovery, neurological care, and mobility therapy.",
};

export default function ServicesPage() {
  return (
    <div className="bg-[#F3F8F5]/60 py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Physiotherapy Services"
          title="Individualised Care Across Nine Rehabilitation Disciplines"
          description="Filter by clinical focus or search for your concern. Every consultation includes a thorough assessment, plain-language explanation, and ethical, realistic pacing."
        />

        <div className="mt-10">
          <ServicesFilterClient services={services} />
        </div>
      </div>
    </div>
  );
}
