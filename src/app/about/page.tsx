import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { CheckCircle2, HeartHandshake, ShieldCheck, ArrowRight, Compass } from "lucide-react";
import { siteConfig } from "@/data/site";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "About Our Centre",
  description:
    "Discover Crea Physio's calm, patient-centric philosophy, clinical standards, and sunlit rehabilitation studio (portfolio demonstration).",
};

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-[#F3F8F5] py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#B5D9C2]/45 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#178C83]">
              About Crea Physio
            </span>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#19354D] sm:text-5xl">
              A Supportive Space Designed Around Patient Comfort &amp; Progress
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#263746] sm:text-lg">
              Crea Physio was conceptualised as a modern physiotherapy and rehabilitation centre
              where evidence-informed clinical reasoning meets a serene, reassuring environment.
              We bridge the gap between acute pain relief and confident long-term movement.
            </p>
            <div className="mt-7 flex flex-wrap gap-4">
              <Link
                href="/therapists"
                className="inline-flex items-center gap-2 rounded-xl bg-[#19354D] px-5 py-3 text-sm font-semibold text-white hover:bg-[#234868]"
              >
                Meet Our Physiotherapists
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/facilities"
                className="inline-flex items-center gap-2 rounded-xl border border-[#DCEAE2] bg-white px-5 py-3 text-sm font-semibold text-[#19354D] hover:border-[#178C83]"
              >
                Explore Facilities
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-[#DCEAE2] bg-white p-3 shadow-lg">
              <Image
                src="/images/scenes/about-clinic.svg"
                alt="Crea Physio private consultation and therapy suite"
                width={800}
                height={560}
                className="h-auto w-full rounded-2xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Philosophy"
            title="Three Commitments Guiding Every Consultation"
            description="No rushed conveyor-belt therapy, no intimidating gym atmosphere, and no unrealistic promises—just steady, thoughtful rehabilitation."
          />

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: HeartHandshake,
                title: "Listening Before Treating",
                body: "Your story, daily responsibilities, sleep quality, and personal goals shape every clinical recommendation we make.",
              },
              {
                icon: Compass,
                title: "Clarity Over Jargon",
                body: "We translate complex anatomy and imaging terminology into calm, understandable insights so you feel confident moving safely.",
              },
              {
                icon: ShieldCheck,
                title: "Honest, Ethical Pacing",
                body: "We never guarantee instant cures. Instead, we track measurable functional milestones and adjust load gradually.",
              },
            ].map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  className="rounded-3xl border border-[#DCEAE2] bg-[#F3F8F5]/65 p-7"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#178C83] text-white">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-[#19354D]">{val.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#526474]">{val.body}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Studio Highlights */}
      <section className="bg-[#F3F8F5] py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <h2 className="text-3xl font-bold text-[#19354D]">
              Step-Free Accessibility &amp; Thoughtful Clinic Design
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#263746]">
              Located on a ground-level pavilion (fictional demonstration address), Crea Physio
              welcomes runners, office professionals, post-operative patients, and older adults
              alike.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-[#263746] sm:text-base">
              {[
                "Wide, step-free corridors and wheelchair-accessible private consultation suites",
                "Natural daylight and acoustic privacy for comfortable discussions",
                "Dedicated Movement Lab with clinical reformers, force-plates, and parallel rails",
                "Flexible morning, evening, and Saturday demonstration appointment hours",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#178C83]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-[#DCEAE2] bg-white p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#178C83]">
                Portfolio Demonstration Disclosure
              </p>
              <h3 className="mt-2 text-xl font-bold text-[#19354D]">
                About This Healthcare Demo
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#526474]">
                {siteConfig.demoNotice}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/book"
                  className="rounded-xl bg-[#178C83] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#116D66]"
                >
                  Try Booking Demo
                </Link>
                <Link
                  href="/contact"
                  className="rounded-xl border border-[#DCEAE2] px-5 py-2.5 text-sm font-semibold text-[#19354D] hover:bg-[#F3F8F5]"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
