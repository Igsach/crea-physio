import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { Info, Calendar, ShieldCheck } from "lucide-react";
import { individualPricingItems, sessionPackages } from "@/data/packages";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Pricing (Demonstration Rates)",
  description:
    "Transparent fictional demonstration pricing for Crea Physio initial assessments, follow-up physiotherapy sessions, and multi-visit packages.",
};

export default function PricingPage() {
  return (
    <div className="py-14 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Transparent Care Fees (Demonstration Pricing)"
          title="Sample Session & Package Rates"
          description="Clear, upfront demonstration pricing with no hidden equipment surcharges during therapist-guided visits."
        />

        <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#B5D9C2] bg-[#F3F8F5] p-5 text-sm text-[#263746]">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#178C83]" aria-hidden="true" />
          <div>
            <p className="font-semibold text-[#19354D]">Fictional Demonstration Pricing Notice</p>
            <p className="mt-1 text-xs leading-relaxed text-[#526474] sm:text-sm">
              All currency figures displayed on Crea Physio are fictional sample fees for portfolio
              demonstration only. No online payment is collected on this site.
            </p>
          </div>
        </div>

        {/* Individual Sessions Table */}
        <section className="mt-10 rounded-3xl border border-[#DCEAE2] bg-white p-6 shadow-xs sm:p-8">
          <h2 className="text-2xl font-bold text-[#19354D]">Individual Consultation Rates (Demo)</h2>
          <div className="mt-6 divide-y divide-[#EDF4F0]">
            {individualPricingItems.map((item) => (
              <div
                key={item.service}
                className="flex flex-col justify-between gap-2 py-4 sm:flex-row sm:items-center"
              >
                <div>
                  <h3 className="text-base font-bold text-[#19354D]">{item.service}</h3>
                  <p className="mt-0.5 text-sm text-[#526474]">{item.notes}</p>
                </div>
                <span className="shrink-0 rounded-full bg-[#F3F8F5] px-4 py-1.5 text-sm font-bold text-[#178C83]">
                  {item.demoPrice}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Package Summary */}
        <section className="mt-10 rounded-3xl border border-[#DCEAE2] bg-[#F3F8F5] p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-2xl font-bold text-[#19354D]">Multi-Session Packages (Demo)</h2>
              <p className="mt-1 text-sm text-[#526474]">
                Reduce per-session demonstration rates when booking structured recovery blocks.
              </p>
            </div>
            <Link href="/packages" className="text-sm font-semibold text-[#178C83] hover:underline">
              Full Package Comparison →
            </Link>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {sessionPackages.map((pkg) => (
              <div
                key={pkg.id}
                className="flex items-center justify-between rounded-2xl border border-[#DCEAE2] bg-white p-5"
              >
                <div>
                  <h3 className="font-bold text-[#19354D]">{pkg.name}</h3>
                  <p className="text-xs text-[#526474]">
                    {pkg.sessionsCount} {pkg.sessionsCount === 1 ? "session" : "sessions"} •{" "}
                    {pkg.validity}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xl font-extrabold text-[#19354D]">${pkg.demoPrice}</p>
                  <p className="text-xs text-[#178C83]">${pkg.perSessionEquivalent}/session</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Receipts & CTA */}
        <div className="mt-10 flex flex-col justify-between gap-6 rounded-3xl bg-[#19354D] p-8 text-white sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-1 h-6 w-6 shrink-0 text-[#B5D9C2]" aria-hidden="true" />
            <div>
              <h2 className="text-xl font-bold text-white">Itemised Receipts &amp; Flexible Rescheduling</h2>
              <p className="mt-1 text-sm text-white/80">
                In a live clinic setting, itemised physiotherapy receipts support eligible private
                health claims. Book a demonstration slot below.
              </p>
            </div>
          </div>
          <Link
            href="/book"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#178C83] px-6 py-3 text-sm font-semibold text-white hover:bg-[#116D66]"
          >
            <Calendar className="h-4 w-4" aria-hidden="true" />
            Book a Session
          </Link>
        </div>
      </div>
    </div>
  );
}
