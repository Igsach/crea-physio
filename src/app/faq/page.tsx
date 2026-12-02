import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { Calendar, MessageCircle } from "lucide-react";
import { faqs } from "@/data/community";
import { siteConfig } from "@/data/site";
import { SectionHeading } from "@/components/SectionHeading";
import { FaqAccordion } from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about Crea Physio referrals, consultation duration, ethical clinical care, demonstration pricing, and visit preparation.",
};

export default function FaqPage() {
  const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
    "Hello Crea Physio (Demo), I have a question before booking my visit."
  )}`;

  return (
    <div className="bg-[#F3F8F5]/60 py-14 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Frequently Asked Questions"
          title="Everything You Need to Know Before Your Visit"
          description="Browse by topic below, or reach out directly if you have a specific mobility or accessibility question."
          align="center"
        />

        <div className="mt-10">
          <FaqAccordion items={faqs} showCategoryFilter />
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-6 rounded-3xl bg-[#19354D] p-8 text-white sm:flex-row">
          <div>
            <h2 className="text-xl font-bold text-white">Still Have a Question?</h2>
            <p className="mt-1 text-sm text-white/80">
              Send a message via our Contact page or open a WhatsApp demonstration enquiry.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/20"
            >
              <MessageCircle className="h-4 w-4 text-[#B5D9C2]" aria-hidden="true" />
              WhatsApp
            </a>
            <Link
              href="/book"
              className="inline-flex items-center gap-2 rounded-xl bg-[#178C83] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#116D66]"
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              Book a Session
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
