"use client";

import React from "react";
import Link from "next/link";
import { Calendar, MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/site";

export function StickyMobileBooking() {
  const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
    "Hello Crea Physio (Demo), I would like to ask about booking a physiotherapy session."
  )}`;

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[#DCEAE2] bg-white/95 px-4 py-3 shadow-[0_-8px_24px_rgba(25,53,77,0.08)] backdrop-blur-md md:hidden"
      role="region"
      aria-label="Quick booking actions"
    >
      <div className="mx-auto flex max-w-md items-center gap-2.5">
        <Link
          href="/book"
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#178C83] px-4 py-3 text-sm font-semibold text-white shadow-sm active:bg-[#116D66]"
        >
          <Calendar className="h-4 w-4" aria-hidden="true" />
          Book a Session
        </Link>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp Enquiry"
          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#19354D]/20 bg-[#F3F8F5] px-4 py-3 text-sm font-semibold text-[#19354D]"
        >
          <MessageCircle className="h-4 w-4 text-[#178C83]" aria-hidden="true" />
          WhatsApp
        </a>
      </div>
    </div>
  );
}
