import type { Metadata } from "next";
import React from "react";
import { SectionHeading } from "@/components/SectionHeading";
import { EnquiryDashboardClient } from "@/components/EnquiryDashboardClient";

export const metadata: Metadata = {
  title: "Patient Enquiry Dashboard (Demo)",
  description:
    "Interactive Crea Physio patient enquiry and appointment request dashboard demonstration stored locally in your browser.",
};

export default function EnquiriesDashboardPage() {
  return (
    <div className="bg-[#F3F8F5]/60 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Interactive Portfolio Feature"
          title="Patient Enquiry Dashboard (Demo)"
          description="View, search, and update statuses for sample appointment bookings and contact enquiries. Any new booking you submit on this site appears here immediately."
        />

        <div className="mt-10">
          <EnquiryDashboardClient />
        </div>
      </div>
    </div>
  );
}
