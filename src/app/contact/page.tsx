import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { MapPin, Phone, Mail, Clock, MessageCircle, Calendar } from "lucide-react";
import { siteConfig } from "@/data/site";
import { SectionHeading } from "@/components/SectionHeading";
import { ContactFormClient } from "@/components/ContactFormClient";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Reach Crea Physio by enquiry form, WhatsApp demonstration link, phone, or visit our fictional ground-floor rehabilitation centre.",
};

export default function ContactPage() {
  const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
    "Hello Crea Physio (Demo), I would like to ask a question about your physiotherapy services."
  )}`;

  return (
    <div className="bg-[#F3F8F5]/60 py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact Crea Physio (Demo)"
          title="We Are Here to Answer Your Questions Calmly"
          description="Send a message below, connect via our WhatsApp demonstration link, or book a consultation slot directly."
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ContactFormClient />
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-[#DCEAE2] bg-white p-6 sm:p-8">
              <h2 className="text-xl font-bold text-[#19354D]">Clinic Details (Demo)</h2>
              <ul className="mt-5 space-y-4 text-sm text-[#263746]">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#178C83]" aria-hidden="true" />
                  <span>
                    <strong className="block text-[#19354D]">Address</strong>
                    {siteConfig.contact.addressLine1}
                    <br />
                    {siteConfig.contact.addressLine2}
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#178C83]" aria-hidden="true" />
                  <span>
                    <strong className="block text-[#19354D]">Phone</strong>
                    {siteConfig.contact.phone}
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#178C83]" aria-hidden="true" />
                  <span>
                    <strong className="block text-[#19354D]">Email</strong>
                    {siteConfig.contact.email}
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#178C83]" aria-hidden="true" />
                  <div>
                    <strong className="block text-[#19354D]">Opening Hours</strong>
                    <div className="mt-1 space-y-1 text-[#526474]">
                      {siteConfig.contact.hours.map((h) => (
                        <div key={h.days}>
                          <span className="font-medium text-[#19354D]">{h.days}:</span> {h.time}
                        </div>
                      ))}
                    </div>
                  </div>
                </li>
              </ul>
            </div>

            <div className="rounded-3xl bg-[#19354D] p-6 text-white sm:p-8">
              <h2 className="text-xl font-bold text-white">Quick Actions</h2>
              <p className="mt-2 text-sm text-white/80">
                Prefer instant scheduling or a pre-filled WhatsApp enquiry?
              </p>
              <div className="mt-5 space-y-3">
                <Link
                  href="/book"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#178C83] px-5 py-3 text-sm font-semibold text-white hover:bg-[#116D66]"
                >
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  Book a Session Online
                </Link>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white hover:bg-white/20"
                >
                  <MessageCircle className="h-4 w-4 text-[#B5D9C2]" aria-hidden="true" />
                  WhatsApp Enquiry (Demo)
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
