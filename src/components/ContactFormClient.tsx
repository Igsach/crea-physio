"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Send, LayoutDashboard } from "lucide-react";
import { services } from "@/data/services";
import { saveDemoEnquiry, type DemoEnquiry } from "@/lib/enquiries";

export function ContactFormClient() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState(services[0].title);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState<DemoEnquiry | null>(null);

  const validate = () => {
    const next: Record<string, string> = {};
    if (!name.trim() || name.trim().length < 2) {
      next.name = "Please enter your name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (phone.replace(/\D/g, "").length < 7) {
      next.phone = "Please enter a valid phone number.";
    }
    if (!message.trim() || message.trim().length < 8) {
      next.message = "Please enter a brief enquiry message (at least 8 characters).";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const saved = saveDemoEnquiry({
      type: "General Enquiry",
      patientName: name.trim(),
      patientEmail: email.trim(),
      patientPhone: phone.trim(),
      serviceTitle: topic,
      therapistName: "Clinic Coordinator (Demo)",
      preferredDate: new Date().toISOString().split("T")[0],
      preferredTime: "Callback Requested",
      packageName: "Enquiry Only",
      notes: message.trim(),
    });

    setSubmitted(saved);
  };

  if (submitted) {
    return (
      <div className="rounded-3xl border border-[#B5D9C2] bg-white p-8 shadow-sm">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F3F8F5] text-[#178C83]">
          <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
        </div>
        <h2 className="mt-4 text-2xl font-bold text-[#19354D]">
          Demo Enquiry Sent ({submitted.referenceCode})
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#526474]">
          Thank you, {submitted.patientName}. Your message has been logged in our local{" "}
          <strong>Patient Enquiry Dashboard Demo</strong> for portfolio preview.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/enquiries"
            className="inline-flex items-center gap-2 rounded-xl bg-[#19354D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#234868]"
          >
            <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
            View Enquiry Dashboard
          </Link>
          <button
            type="button"
            onClick={() => {
              setSubmitted(null);
              setMessage("");
            }}
            className="rounded-xl border border-[#DCEAE2] px-5 py-2.5 text-sm font-semibold text-[#19354D] hover:bg-[#F3F8F5]"
          >
            Send Another Message
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5 rounded-3xl border border-[#DCEAE2] bg-white p-6 shadow-xs sm:p-8"
    >
      <h2 className="text-2xl font-bold text-[#19354D]">Send a Clinic Enquiry (Demo)</h2>
      <p className="text-sm text-[#526474]">
        Ask about accessibility, which service fits best, or demonstration packages.
      </p>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="contact-name" className="block text-sm font-semibold text-[#19354D]">
            Your Name <span className="text-[#178C83]">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Alex Morgan"
            className="mt-1.5 w-full rounded-xl border border-[#DCEAE2] px-4 py-3 text-sm text-[#19354D] focus:border-[#178C83] focus:outline-none"
          />
          {errors.name && <p className="mt-1 text-xs text-red-700">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-sm font-semibold text-[#19354D]">
            Email <span className="text-[#178C83]">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="alex@example.com"
            className="mt-1.5 w-full rounded-xl border border-[#DCEAE2] px-4 py-3 text-sm text-[#19354D] focus:border-[#178C83] focus:outline-none"
          />
          {errors.email && <p className="mt-1 text-xs text-red-700">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="contact-phone" className="block text-sm font-semibold text-[#19354D]">
            Phone / WhatsApp <span className="text-[#178C83]">*</span>
          </label>
          <input
            id="contact-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+1 (555) 234-5678"
            className="mt-1.5 w-full rounded-xl border border-[#DCEAE2] px-4 py-3 text-sm text-[#19354D] focus:border-[#178C83] focus:outline-none"
          />
          {errors.phone && <p className="mt-1 text-xs text-red-700">{errors.phone}</p>}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="contact-topic" className="block text-sm font-semibold text-[#19354D]">
            Enquiry Topic
          </label>
          <select
            id="contact-topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-[#DCEAE2] bg-[#F3F8F5] px-4 py-3 text-sm text-[#19354D] focus:border-[#178C83] focus:bg-white focus:outline-none"
          >
            {services.map((s) => (
              <option key={s.slug} value={s.title}>
                {s.title}
              </option>
            ))}
            <option value="Packages & Demonstration Pricing">Packages &amp; Demonstration Pricing</option>
            <option value="Clinic Accessibility & Parking">Clinic Accessibility &amp; Parking</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="contact-message" className="block text-sm font-semibold text-[#19354D]">
            Message <span className="text-[#178C83]">*</span>
          </label>
          <textarea
            id="contact-message"
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="How can our physiotherapy team assist you?"
            className="mt-1.5 w-full rounded-xl border border-[#DCEAE2] px-4 py-3 text-sm text-[#19354D] focus:border-[#178C83] focus:outline-none"
          />
          {errors.message && <p className="mt-1 text-xs text-red-700">{errors.message}</p>}
        </div>
      </div>

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#178C83] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#116D66]"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        Submit Demo Enquiry
      </button>
    </form>
  );
}
