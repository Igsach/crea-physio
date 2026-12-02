"use client";

import React, { useState } from "react";
import { MessageCircle, X, Send } from "lucide-react";
import { siteConfig } from "@/data/site";
import { services } from "@/data/services";

export function WhatsAppWidget() {
  const [open, setOpen] = useState(false);
  const [topic, setTopic] = useState(services[0].title);
  const [message, setMessage] = useState(
    "Hi Crea Physio team, I would like to enquire about availability for an initial consultation."
  );

  const encodedMessage = encodeURIComponent(
    `Hello Crea Physio (Demo Enquiry)\nTopic: ${topic}\nMessage: ${message}`
  );
  const whatsappHref = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodedMessage}`;

  return (
    <div className="fixed bottom-6 right-6 z-40 hidden md:block">
      {open && (
        <div
          className="mb-3 w-80 overflow-hidden rounded-2xl border border-[#DCEAE2] bg-white shadow-2xl"
          role="dialog"
          aria-label="WhatsApp Demo Enquiry Composer"
        >
          <div className="flex items-center justify-between bg-[#19354D] px-4 py-3 text-white">
            <div>
              <p className="text-sm font-semibold">WhatsApp Enquiry (Demo)</p>
              <p className="text-xs text-[#B5D9C2]">Friendly clinic coordination</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close WhatsApp widget"
              className="rounded-lg p-1 text-white/80 hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="space-y-3 p-4">
            <div>
              <label
                htmlFor="wa-topic"
                className="block text-xs font-semibold uppercase tracking-wider text-[#526474]"
              >
                Consultation Topic
              </label>
              <select
                id="wa-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#DCEAE2] bg-[#F3F8F5] px-3 py-2 text-sm text-[#19354D] focus:border-[#178C83] focus:outline-none"
              >
                {services.map((s) => (
                  <option key={s.slug} value={s.title}>
                    {s.title}
                  </option>
                ))}
                <option value="Packages & Pricing">Packages &amp; Pricing</option>
                <option value="General Clinic Enquiry">General Clinic Enquiry</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="wa-message"
                className="block text-xs font-semibold uppercase tracking-wider text-[#526474]"
              >
                Your Message
              </label>
              <textarea
                id="wa-message"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#DCEAE2] bg-white px-3 py-2 text-sm text-[#263746] focus:border-[#178C83] focus:outline-none"
              />
            </div>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#178C83] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#116D66]"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              Open WhatsApp Chat (Demo)
            </a>
            <p className="text-[11px] leading-snug text-[#526474]">
              Opens a demonstration WhatsApp link with your pre-filled enquiry.
            </p>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Open WhatsApp quick enquiry"
        className="inline-flex items-center gap-2 rounded-full bg-[#178C83] px-5 py-3.5 text-sm font-semibold text-white shadow-lg transition-all hover:bg-[#116D66] hover:shadow-xl"
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
        WhatsApp Enquiry
      </button>
    </div>
  );
}
