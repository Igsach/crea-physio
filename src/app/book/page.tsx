import type { Metadata } from "next";
import React, { Suspense } from "react";
import { SectionHeading } from "@/components/SectionHeading";
import { BookingClient } from "@/components/BookingClient";

export const metadata: Metadata = {
  title: "Appointment Booking",
  description:
    "Schedule a demonstration physiotherapy consultation at Crea Physio by choosing your service, therapist, date, time slot, and sample package.",
};

export default function BookPage() {
  return (
    <div className="bg-[#F3F8F5]/60 py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Appointment Booking (Demo)"
          title="Book Your Physiotherapy Session"
          description="Select your preferred service, physiotherapist, date, time slot, and sample package below. Submitted enquiries save straight to our interactive demo dashboard."
        />

        <div className="mt-10">
          <Suspense
            fallback={
              <div className="rounded-3xl border border-[#DCEAE2] bg-white p-10 text-center text-sm text-[#526474]">
                Loading booking scheduler...
              </div>
            }
          >
            <BookingClient />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
