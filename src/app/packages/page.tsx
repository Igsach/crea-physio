import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { CheckCircle2, Info, Calendar } from "lucide-react";
import { sessionPackages, packageComparisonRows } from "@/data/packages";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Session Packages & Comparison",
  description:
    "Compare Crea Physio's Single Session, Basic Recovery, Standard Therapy, and Extended Rehabilitation packages (fictional demonstration pricing).",
};

export default function PackagesPage() {
  return (
    <div className="bg-[#F3F8F5]/60 py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Session Packages"
          title="Structured Physiotherapy Packages (Demonstration Pricing)"
          description="Whether you need a single diagnostic consultation or a 12-session post-operative pathway, compare our fictional sample packages side by side."
          align="center"
        />

        {/* Demo Pricing Notice */}
        <div className="mx-auto mt-6 flex max-w-3xl items-start gap-3 rounded-2xl border border-[#B5D9C2] bg-white px-5 py-4 text-xs leading-relaxed text-[#263746] sm:text-sm">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#178C83]" aria-hidden="true" />
          <p>
            <strong>Demonstration Pricing Only:</strong> All package rates below are fictional
            sample figures created to demonstrate Crea Physio&apos;s service structure and booking
            workflow.
          </p>
        </div>

        {/* Package Cards */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {sessionPackages.map((pkg) => (
            <div
              key={pkg.id}
              className={`flex flex-col rounded-3xl border p-6 transition-shadow hover:shadow-lg ${
                pkg.highlighted
                  ? "border-[#178C83] bg-white ring-2 ring-[#178C83]/25"
                  : "border-[#DCEAE2] bg-white"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#178C83]">
                  {pkg.sessionsCount} {pkg.sessionsCount === 1 ? "Session" : "Sessions"}
                </span>
                {pkg.badge && (
                  <span className="rounded-full bg-[#178C83] px-2.5 py-0.5 text-[11px] font-semibold text-white">
                    {pkg.badge}
                  </span>
                )}
              </div>
              <h2 className="mt-2 text-xl font-bold text-[#19354D]">{pkg.name}</h2>
              <p className="mt-1 text-xs text-[#526474]">{pkg.subtitle}</p>

              <div className="mt-5 border-y border-[#EDF4F0] py-4">
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-extrabold text-[#19354D]">${pkg.demoPrice}</span>
                  <span className="text-xs font-medium text-[#526474]">
                    (${pkg.perSessionEquivalent}/visit demo)
                  </span>
                </div>
                <p className="mt-1 text-xs font-medium text-[#178C83]">{pkg.validity}</p>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-[#526474]">
                <strong className="text-[#19354D]">Ideal for:</strong> {pkg.idealFor}
              </p>

              <ul className="mt-4 flex-1 space-y-2.5 text-sm text-[#263746]">
                {pkg.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#178C83]" aria-hidden="true" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <Link
                href={`/book?package=${pkg.id}`}
                className={`mt-6 inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
                  pkg.highlighted
                    ? "bg-[#178C83] text-white hover:bg-[#116D66]"
                    : "bg-[#19354D] text-white hover:bg-[#234868]"
                }`}
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                Choose Package
              </Link>
            </div>
          ))}
        </div>

        {/* Package Comparison Table */}
        <section className="mt-16 rounded-3xl border border-[#DCEAE2] bg-white p-6 shadow-xs sm:p-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-bold text-[#19354D]">Side-by-Side Package Comparison</h2>
              <p className="mt-1 text-sm text-[#526474]">
                Compare session allowances, Movement Lab access, and milestone reassessments.
              </p>
            </div>
            <Link href="/pricing" className="text-sm font-semibold text-[#178C83] hover:underline">
              View Individual Session Rates →
            </Link>
          </div>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b-2 border-[#DCEAE2] bg-[#F3F8F5]">
                  <th className="rounded-tl-xl px-4 py-3.5 font-bold text-[#19354D]">
                    Included Feature
                  </th>
                  {sessionPackages.map((pkg, idx) => (
                    <th
                      key={pkg.id}
                      className={`px-4 py-3.5 font-bold text-[#19354D] ${
                        idx === sessionPackages.length - 1 ? "rounded-tr-xl" : ""
                      }`}
                    >
                      {pkg.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EDF4F0]">
                {packageComparisonRows.map((row) => (
                  <tr key={row.feature} className="hover:bg-[#F3F8F5]/50">
                    <td className="px-4 py-3.5 font-semibold text-[#19354D]">{row.feature}</td>
                    {row.values.map((val, idx) => (
                      <td key={`${row.feature}-${idx}`} className="px-4 py-3.5 text-[#263746]">
                        {val}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
